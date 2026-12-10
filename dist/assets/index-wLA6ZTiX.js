(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var dd={exports:{}},ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sv;function ZM(){if(sv)return ml;sv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return ml.Fragment=e,ml.jsx=i,ml.jsxs=i,ml}var rv;function KM(){return rv||(rv=1,dd.exports=ZM()),dd.exports}var j=KM(),pd={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ov;function QM(){if(ov)return ae;ov=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=M&&N[M]||N["@@iterator"],typeof N=="function"?N:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,g={};function U(N,W,vt){this.props=N,this.context=W,this.refs=g,this.updater=vt||T}U.prototype.isReactComponent={},U.prototype.setState=function(N,W){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,W,"setState")},U.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function L(){}L.prototype=U.prototype;function D(N,W,vt){this.props=N,this.context=W,this.refs=g,this.updater=vt||T}var H=D.prototype=new L;H.constructor=D,y(H,U.prototype),H.isPureReactComponent=!0;var z=Array.isArray;function P(){}var F={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function C(N,W,vt){var ht=vt.ref;return{$$typeof:o,type:N,key:W,ref:ht!==void 0?ht:null,props:vt}}function I(N,W){return C(N.type,W,N.props)}function it(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function st(N){var W={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(vt){return W[vt]})}var pt=/\/+/g;function ct(N,W){return typeof N=="object"&&N!==null&&N.key!=null?st(""+N.key):W.toString(36)}function X(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(P,P):(N.status="pending",N.then(function(W){N.status==="pending"&&(N.status="fulfilled",N.value=W)},function(W){N.status==="pending"&&(N.status="rejected",N.reason=W)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function rt(N,W,vt,ht,Tt){var Nt=typeof N;(Nt==="undefined"||Nt==="boolean")&&(N=null);var Ht=!1;if(N===null)Ht=!0;else switch(Nt){case"bigint":case"string":case"number":Ht=!0;break;case"object":switch(N.$$typeof){case o:case e:Ht=!0;break;case v:return Ht=N._init,rt(Ht(N._payload),W,vt,ht,Tt)}}if(Ht)return Tt=Tt(N),Ht=ht===""?"."+ct(N,0):ht,z(Tt)?(vt="",Ht!=null&&(vt=Ht.replace(pt,"$&/")+"/"),rt(Tt,W,vt,"",function(ge){return ge})):Tt!=null&&(it(Tt)&&(Tt=I(Tt,vt+(Tt.key==null||N&&N.key===Tt.key?"":(""+Tt.key).replace(pt,"$&/")+"/")+Ht)),W.push(Tt)),1;Ht=0;var Ct=ht===""?".":ht+":";if(z(N))for(var bt=0;bt<N.length;bt++)ht=N[bt],Nt=Ct+ct(ht,bt),Ht+=rt(ht,W,vt,Nt,Tt);else if(bt=E(N),typeof bt=="function")for(N=bt.call(N),bt=0;!(ht=N.next()).done;)ht=ht.value,Nt=Ct+ct(ht,bt++),Ht+=rt(ht,W,vt,Nt,Tt);else if(Nt==="object"){if(typeof N.then=="function")return rt(X(N),W,vt,ht,Tt);throw W=String(N),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Ht}function Q(N,W,vt){if(N==null)return N;var ht=[],Tt=0;return rt(N,ht,"","",function(Nt){return W.call(vt,Nt,Tt++)}),ht}function yt(N){if(N._status===-1){var W=N._result,vt=W();vt.then(function(ht){(N._status===0||N._status===-1)&&(N._status=1,N._result=ht,vt.status===void 0&&(vt.status="fulfilled",vt.value=ht))},function(ht){(N._status===0||N._status===-1)&&(N._status=2,N._result=ht,vt.status===void 0&&(vt.status="rejected",vt.reason=ht))}),N._status===-1&&(N._status=0,N._result=vt)}if(N._status===1)return N._result.default;throw N._result}var St=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Vt(N){var W=F.T,vt={};vt.types=W!==null?W.types:null,F.T=vt;try{var ht=N(),Tt=F.S;Tt!==null&&Tt(vt,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(P,St)}catch(Nt){St(Nt)}finally{W!==null&&vt.types!==null&&(W.types=vt.types),F.T=W}}function te(N){var W=F.T;if(W!==null){var vt=W.types;vt===null?W.types=[N]:vt.indexOf(N)===-1&&vt.push(N)}else Vt(te.bind(null,N))}var de={map:Q,forEach:function(N,W,vt){Q(N,function(){W.apply(this,arguments)},vt)},count:function(N){var W=0;return Q(N,function(){W++}),W},toArray:function(N){return Q(N,function(W){return W})||[]},only:function(N){if(!it(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ae.Activity=m,ae.Children=de,ae.Component=U,ae.Fragment=i,ae.Profiler=l,ae.PureComponent=D,ae.StrictMode=s,ae.Suspense=p,ae.ViewTransition=S,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ae.__COMPILER_RUNTIME={__proto__:null,c:function(N){return F.H.useMemoCache(N)}},ae.addTransitionType=te,ae.cache=function(N){return function(){return N.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(N,W,vt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var ht=y({},N.props),Tt=N.key;if(W!=null)for(Nt in W.key!==void 0&&(Tt=""+W.key),W)!R.call(W,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&W.ref===void 0||(ht[Nt]=W[Nt]);var Nt=arguments.length-2;if(Nt===1)ht.children=vt;else if(1<Nt){for(var Ht=Array(Nt),Ct=0;Ct<Nt;Ct++)Ht[Ct]=arguments[Ct+2];ht.children=Ht}return C(N.type,Tt,ht)},ae.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:f,_context:N},N},ae.createElement=function(N,W,vt){var ht,Tt={},Nt=null;if(W!=null)for(ht in W.key!==void 0&&(Nt=""+W.key),W)R.call(W,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(Tt[ht]=W[ht]);var Ht=arguments.length-2;if(Ht===1)Tt.children=vt;else if(1<Ht){for(var Ct=Array(Ht),bt=0;bt<Ht;bt++)Ct[bt]=arguments[bt+2];Tt.children=Ct}if(N&&N.defaultProps)for(ht in Ht=N.defaultProps,Ht)Tt[ht]===void 0&&(Tt[ht]=Ht[ht]);return C(N,Nt,Tt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(N){return{$$typeof:d,render:N}},ae.isValidElement=it,ae.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:yt}},ae.memo=function(N,W){return{$$typeof:x,type:N,compare:W===void 0?null:W}},ae.startTransition=Vt,ae.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ae.use=function(N){return F.H.use(N)},ae.useActionState=function(N,W,vt){return F.H.useActionState(N,W,vt)},ae.useCallback=function(N,W){return F.H.useCallback(N,W)},ae.useContext=function(N){return F.H.useContext(N)},ae.useDebugValue=function(){},ae.useDeferredValue=function(N,W){return F.H.useDeferredValue(N,W)},ae.useEffect=function(N,W){return F.H.useEffect(N,W)},ae.useEffectEvent=function(N){return F.H.useEffectEvent(N)},ae.useId=function(){return F.H.useId()},ae.useImperativeHandle=function(N,W,vt){return F.H.useImperativeHandle(N,W,vt)},ae.useInsertionEffect=function(N,W){return F.H.useInsertionEffect(N,W)},ae.useLayoutEffect=function(N,W){return F.H.useLayoutEffect(N,W)},ae.useMemo=function(N,W){return F.H.useMemo(N,W)},ae.useOptimistic=function(N,W){return F.H.useOptimistic(N,W)},ae.useReducer=function(N,W,vt){return F.H.useReducer(N,W,vt)},ae.useRef=function(N){return F.H.useRef(N)},ae.useState=function(N){return F.H.useState(N)},ae.useSyncExternalStore=function(N,W,vt){return F.H.useSyncExternalStore(N,W,vt)},ae.useTransition=function(){return F.H.useTransition()},ae.version="19.3.1",ae}var lv;function Fp(){return lv||(lv=1,pd.exports=QM()),pd.exports}var fe=Fp(),md={exports:{}},gl={},gd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uv;function JM(){return uv||(uv=1,(function(o){function e(X,rt){var Q=X.length;X.push(rt);t:for(;0<Q;){var yt=Q-1>>>1,St=X[yt];if(0<l(St,rt))X[yt]=rt,X[Q]=St,Q=yt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var rt=X[0],Q=X.pop();if(Q!==rt){X[0]=Q;t:for(var yt=0,St=X.length,Vt=St>>>1;yt<Vt;){var te=2*(yt+1)-1,de=X[te],N=te+1,W=X[N];if(0>l(de,Q))N<St&&0>l(W,de)?(X[yt]=W,X[N]=Q,yt=N):(X[yt]=de,X[te]=Q,yt=te);else if(N<St&&0>l(W,Q))X[yt]=W,X[N]=Q,yt=N;else break t}}return rt}function l(X,rt){var Q=X.sortIndex-rt.sortIndex;return Q!==0?Q:X.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],x=[],v=1,m=null,S=3,M=!1,E=!1,T=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(X){for(var rt=i(x);rt!==null;){if(rt.callback===null)s(x);else if(rt.startTime<=X)s(x),rt.sortIndex=rt.expirationTime,e(p,rt);else break;rt=i(x)}}function H(X){if(T=!1,D(X),!E)if(i(p)!==null)E=!0,z||(z=!0,it());else{var rt=i(x);rt!==null&&ct(H,rt.startTime-X)}}var z=!1,P=-1,F=5,R=-1;function C(){return y?!0:!(o.unstable_now()-R<F)}function I(){if(y=!1,z){var X=o.unstable_now();R=X;var rt=!0;try{t:{E=!1,T&&(T=!1,U(P),P=-1),M=!0;var Q=S;try{e:{for(D(X),m=i(p);m!==null&&!(m.expirationTime>X&&C());){var yt=m.callback;if(typeof yt=="function"){m.callback=null,S=m.priorityLevel;var St=yt(m.expirationTime<=X);if(X=o.unstable_now(),typeof St=="function"){m.callback=St,D(X),rt=!0;break e}m===i(p)&&s(p),D(X)}else s(p);m=i(p)}if(m!==null)rt=!0;else{var Vt=i(x);Vt!==null&&ct(H,Vt.startTime-X),rt=!1}}break t}finally{m=null,S=Q,M=!1}rt=void 0}}finally{rt?it():z=!1}}}var it;if(typeof L=="function")it=function(){L(I)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,pt=st.port2;st.port1.onmessage=I,it=function(){pt.postMessage(null)}}else it=function(){g(I,0)};function ct(X,rt){P=g(function(){X(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(X){switch(S){case 1:case 2:case 3:var rt=3;break;default:rt=S}var Q=S;S=rt;try{return X()}finally{S=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(X,rt){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Q=S;S=X;try{return rt()}finally{S=Q}},o.unstable_scheduleCallback=function(X,rt,Q){var yt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?yt+Q:yt):Q=yt,X){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,X={id:v++,callback:rt,priorityLevel:X,startTime:Q,expirationTime:St,sortIndex:-1},Q>yt?(X.sortIndex=Q,e(x,X),i(p)===null&&X===i(x)&&(T?(U(P),P=-1):T=!0,ct(H,Q-yt))):(X.sortIndex=St,e(p,X),E||M||(E=!0,z||(z=!0,it()))),X},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(X){var rt=S;return function(){var Q=S;S=rt;try{return X.apply(this,arguments)}finally{S=Q}}}})(_d)),_d}var cv;function $M(){return cv||(cv=1,gd.exports=JM()),gd.exports}var vd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function tE(){if(fv)return Ln;fv=1;var o=Fp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(v){return{$$typeof:f,_reason:v}},Ln.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},Ln.flushSync=function(v){var m=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=S,s.d.f()}},Ln.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Ln.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Ln.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=x(S,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:T}):S==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ln.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=x(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Ln.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=x(S,m.crossOrigin);s.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ln.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=x(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Ln.requestFormReset=function(v){s.d.r(v)},Ln.unstable_batchedUpdates=function(v,m){return v(m)},Ln.useFormState=function(v,m,S){return p.H.useFormState(v,m,S)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var hv;function eE(){if(hv)return vd.exports;hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=tE(),vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function nE(){if(dv)return gl;dv=1;var o=$M(),e=Fp(),i=eE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function x(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,r=c;break}if(b===r){_=!0,r=u,a=c;break}b=b.sibling}if(!_){for(b=c.child;b;){if(b===a){_=!0,a=c,r=u;break}if(b===r){_=!0,r=c,a=u;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=S(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var g=null,U=null;function L(t,n,a){return t===a?!0:t===n?(g=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(g=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,F=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),de=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),vt=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case st:return"Profiler";case it:return"StrictMode";case rt:return"Suspense";case Q:return"SuspenseList";case Vt:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ct:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Ht=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},V=[],tn=-1;function ne(t){return{current:t}}function Zt(t){0>tn||(t.current=V[tn],V[tn]=null,tn--)}function wt(t,n){tn++,V[tn]=t.current,t.current=n}var pe=ne(null),Yt=ne(null),O=ne(null),A=ne(null);function nt(t,n){switch(wt(O,n),wt(Yt,t),wt(pe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?p_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=p_(n),t=m_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Zt(pe),wt(pe,t)}function ut(){Zt(pe),Zt(Yt),Zt(O)}function _t(t){var n=t.memoizedState;n!==null&&(Vr._currentValue=n.memoizedState,wt(A,t)),n=pe.current;var a=m_(n,t.type);n!==a&&(wt(Yt,t),wt(pe,a))}function ft(t){Yt.current===t&&(Zt(pe),Zt(Yt)),A.current===t&&(Zt(A),Vr._currentValue=ge)}var At,Rt;function Lt(t){if(At===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);At=n&&n[1]||"",Rt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+At+t+Rt}var xe=!1;function Et(t,n){if(!t||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var Y=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){Y=Ot}gt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Y=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&Y&&typeof Ot.stack=="string")return[Ot.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],b=c[1];if(_&&b){var B=_.split(`
`),Z=b.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Z.length&&!Z[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===Z.length)for(r=B.length-1,u=Z.length-1;1<=r&&0<=u&&B[r]!==Z[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==Z[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==Z[u]){var at=`
`+B[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=u);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Lt(a):""}function jt(t,n){switch(t.tag){case 26:case 27:case 5:return Lt(t.type);case 16:return Lt("Lazy");case 13:return t.child!==n&&n!==null?Lt("Suspense Fallback"):Lt("Suspense");case 19:return Lt("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return Lt("Activity");case 30:return Lt("ViewTransition");default:return""}}function Qt(t){try{var n="",a=null;do n+=jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ee=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,_e=o.unstable_cancelCallback,oe=o.unstable_shouldYield,Ie=o.unstable_requestPaint,k=o.unstable_now,Bt=o.unstable_getCurrentPriorityLevel,dt=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,It=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,se=o.unstable_IdlePriority,Ke=o.log,xn=o.unstable_setDisableYieldValue,Ae=null,We=null;function yn(t){if(typeof Ke=="function"&&xn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Ae,t)}catch{}}var Pn=Math.clz32?Math.clz32:bo,wl=Math.log,ea=Math.LN2;function bo(t){return t>>>=0,t===0?32:31-(wl(t)/ea|0)|0}var vs=256,xs=262144,na=4194304;function Fi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ia(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?u=Fi(r):(_&=b,_!==0?u=Fi(_):a||(a=b&~t,a!==0&&(u=Fi(a))))):(b=r&~c,b!==0?u=Fi(b):_!==0?u=Fi(_):a||(a=r&~t,a!==0&&(u=Fi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function To(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Pn(a),u=1<<r;n|=t[r],a&=~u}return n}function Hc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dl(){var t=na;return na<<=1,(na&62914560)===0&&(na=4194304),t}function Ao(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ys(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gc(t,n,a,r,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,Z=t.hiddenUpdates;for(a=_&~a;0<a;){var at=31-Pn(a),gt=1<<at;b[at]=0,B[at]=-1;var Y=Z[at];if(Y!==null)for(Z[at]=null,at=0;at<Y.length;at++){var tt=Y[at];tt!==null&&(tt.lane&=-536870913)}a&=~gt}r!==0&&Nl(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function Nl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Pn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function w(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Pn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=bt.p;return t!==0?t:(t=window.event,t===void 0?32:J_(t.type))}function Mt(t,n){var a=bt.p;try{return bt.p=t,n()}finally{bt.p=a}}var Ut=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ut,Pt="__reactProps$"+Ut,Jt="__reactContainer$"+Ut,ie="__reactEvents$"+Ut,Kt="__reactListeners$"+Ut,Ce="__reactHandles$"+Ut,we="__reactResources$"+Ut,Xe="__reactMarker$"+Ut,Ve="__reactLoad$"+Ut;function ye(t){delete t[Dt],delete t[Pt],delete t[Kt],delete t[Ce]}function qt(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[Jt]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=U_(t);t!==null;){if(a=t[Dt])return a;t=U_(t)}return n}t=a,a=t.parentNode}return null}function Qe(t){if(t=t[Dt]||t[Jt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Sn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Xe]=!0}function zn(t){t[Ve]=void 0}var Ua=new Set,ke={};function ln(t,n){pn(t,n),pn(t+"Capture",n)}function pn(t,n){for(ke[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var An=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},sr={};function aa(t){return ee.call(sr,t)?!0:ee.call(Cn,t)?!1:An.test(t)?sr[t]=!0:(Cn[t]=!0,!1)}var Ne=!1;function tm(){var t=Ne;return Ne=!1,t}function Ul(t,n,a){if(aa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ll(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function em(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function my(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vc(t){if(!t._valueTracker){var n=em(t)?"checked":"value";t._valueTracker=my(t,n,""+t[n])}}function nm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=em(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var gy=/[\n"\\]/g;function pi(t){return t.replace(gy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function kc(t,n,a,r,u,c,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?jc(t,ii(t.value)):jc(t,ii(n)):a!=null?jc(t,ii(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ii(b):t.removeAttribute("name")}function im(t,n,a,r,u,c,_,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Vc(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Vc(t)}function jc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function rr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function am(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function sm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ht(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Vc(t)}function or(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var _y=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||_y.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function om(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(rm(t,u,r),Ne=!0)}else for(var c in n)n.hasOwnProperty(c)&&rm(t,c,n[c])}function Xc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(t){return xy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Hi(){}var Yc=null;function qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var lr=null,ur=null;function lm(t){var n=Qe(t);if(n&&(t=n.stateNode)){var a=t[Pt]||null;t:switch(t=n.stateNode,n.type){case"input":if(kc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Pt]||null;if(!u)throw Error(s(90));kc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&nm(r)}break t;case"textarea":am(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&rr(t,!!a.multiple,n,!1)}}}var Wc=!1;function um(t,n,a){if(Wc)return t(n,a);Wc=!0;try{var r=t(n);return r}finally{if(Wc=!1,(lr!==null||ur!==null)&&(Ou(),lr&&(n=lr,t=ur,ur=lr=null,lm(n),t)))for(n=0;n<t.length;n++)lm(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Pt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(ra)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{Zc=!1}var La=null,Kc=null,Pl=null;function cm(){if(Pl)return Pl;var t,n=Kc,a=n.length,r,u="value"in La?La.value:La.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[c-r];r++);return Pl=u.slice(t,1<r?1-r:void 0)}function zl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bl(){return!0}function fm(){return!1}function Gn(t){function n(a,r,u,c,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Bl:fm,this.isPropagationStopped=fm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=Gn(Oa),wo=P({},Oa,{view:0,detail:0}),yy=Gn(wo),Qc,Jc,Do,Fl=P({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(Qc=t.screenX-Do.screenX,Jc=t.screenY-Do.screenY):Jc=Qc=0,Do=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),hm=Gn(Fl),Sy=P({},Fl,{dataTransfer:0}),My=Gn(Sy),Ey=P({},wo,{relatedTarget:0}),$c=Gn(Ey),by=P({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ty=Gn(by),Ay=P({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cy=Gn(Ay),Ry=P({},Oa,{data:0}),dm=Gn(Ry),wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ny[t])?!!n[t]:!1}function tf(){return Uy}var Ly=P({},wo,{key:function(t){if(t.key){var n=wy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Oy=Gn(Ly),Py=P({},Fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=Gn(Py),zy=P({},Oa,{submitter:0}),By=Gn(zy),Iy=P({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),Fy=Gn(Iy),Hy=P({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gy=Gn(Hy),Vy=P({},Fl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ky=Gn(Vy),jy=P({},Oa,{newState:0,oldState:0,source:0}),Xy=Gn(jy),Yy=[9,13,27,32],ef=ra&&"CompositionEvent"in window,No=null;ra&&"documentMode"in document&&(No=document.documentMode);var qy=ra&&"TextEvent"in window&&!No,mm=ra&&(!ef||No&&8<No&&11>=No),gm=" ",_m=!1;function vm(t,n){switch(t){case"keyup":return Yy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cr=!1;function Wy(t,n){switch(t){case"compositionend":return xm(n);case"keypress":return n.which!==32?null:(_m=!0,gm);case"textInput":return t=n.data,t===gm&&_m?null:t;default:return null}}function Zy(t,n){if(cr)return t==="compositionend"||!ef&&vm(t,n)?(t=cm(),Pl=Kc=La=null,cr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return mm&&n.locale!=="ko"?null:n.data;default:return null}}var Ky={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ym(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Ky[t.type]:n==="textarea"}function Sm(t,n,a,r){lr?ur?ur.push(r):ur=[r]:lr=r,n=Hu(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Uo=null,Lo=null;function Qy(t){l_(t,0)}function Hl(t){var n=Ee(t);if(nm(n))return t}function Mm(t,n){if(t==="change")return n}var Em=!1;if(ra){var nf;if(ra){var af="oninput"in document;if(!af){var bm=document.createElement("div");bm.setAttribute("oninput","return;"),af=typeof bm.oninput=="function"}nf=af}else nf=!1;Em=nf&&(!document.documentMode||9<document.documentMode)}function Tm(){Uo&&(Uo.detachEvent("onpropertychange",Am),Lo=Uo=null)}function Am(t){if(t.propertyName==="value"&&Hl(Lo)){var n=[];Sm(n,Lo,t,qc(t)),um(Qy,n)}}function Jy(t,n,a){t==="focusin"?(Tm(),Uo=n,Lo=a,Uo.attachEvent("onpropertychange",Am)):t==="focusout"&&Tm()}function $y(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Hl(Lo)}function tS(t,n){if(t==="click")return Hl(n)}function eS(t,n){if(t==="input"||t==="change")return Hl(n)}function nS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:nS;function Oo(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ee.call(n,u)||!ai(t[u],n[u]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Cm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Rm(t,n){var a=Cm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Cm(a)}}function wm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?wm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Dm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var iS=ra&&"documentMode"in document&&11>=document.documentMode,fr=null,of=null,Po=null,lf=!1;function Nm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||fr==null||fr!==sf(r)||(r=fr,"selectionStart"in r&&rf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=Hu(of,"onSelect"),0<r.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=fr)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},uf={},Um={};ra&&(Um=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function Ms(t){if(uf[t])return uf[t];if(!hr[t])return t;var n=hr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Um)return uf[t]=n[a];return t}var Lm=Ms("animationend"),Om=Ms("animationiteration"),Pm=Ms("animationstart"),aS=Ms("transitionrun"),sS=Ms("transitionstart"),rS=Ms("transitioncancel"),zm=Ms("transitionend"),Bm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Ai(t,n){Bm.set(t,n),ln(n,[t])}var oS=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Di.identifierPrefix;var a=oS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Im(t){if(t==null||typeof t=="string")return t;var n=null,a=Ur;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function la(t,n){return t=Im(t),n=Im(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Gl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],dr=0,ff=0;function Vl(){for(var t=dr,n=ff=dr=0;n<t;){var a=mi[n];mi[n++]=null;var r=mi[n];mi[n++]=null;var u=mi[n];mi[n++]=null;var c=mi[n];if(mi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}c!==0&&Fm(a,u,c)}}function kl(t,n,a,r){mi[dr++]=t,mi[dr++]=n,mi[dr++]=a,mi[dr++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function hf(t,n,a,r){return kl(t,n,a,r),jl(t)}function Es(t,n){return kl(t,null,null,n),jl(t)}function Fm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Pn(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function jl(t){if(50<il)throw il=0,Lu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var pr={};function lS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new lS(t,n,a,r)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Hm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Xl(t,n,a,r,u,c){var _=0;if(r=t,typeof r=="function")df(r)&&(_=1);else if(typeof r=="string")_=zM(t,a,pe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Vt:return t=Zn(31,a,n,u),t.elementType=Vt,t.lanes=c,t;case I:return bs(a.children,u,c,n);case it:_=8,u|=24;break;case st:return t=Zn(12,a,n,u|2),t.elementType=st,t.lanes=c,t;case rt:return t=Zn(13,a,n,u),t.elementType=rt,t.lanes=c,t;case Q:return t=Zn(19,a,n,u),t.elementType=Q,t.lanes=c,t;case te:case N:return t=u|32,t=Zn(30,a,n,t),t.elementType=N,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:_=10;break t;case pt:_=9;break t;case X:_=11;break t;case yt:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function bs(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function pf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Gm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Vm=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=Vm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Qt(n)},Vm.set(t,n),n)}return{value:t,source:n,stack:Qt(n)}}var mr=[],gr=0,Yl=null,zo=0,_i=[],vi=0,Pa=null,Gi=1,Vi="";function ca(t,n){mr[gr++]=zo,mr[gr++]=Yl,Yl=t,zo=n}function km(t,n,a){_i[vi++]=Gi,_i[vi++]=Vi,_i[vi++]=Pa,Pa=t;var r=Gi;t=Vi;var u=32-Pn(r)-1;r&=~(1<<u),a+=1;var c=32-Pn(n)+u;if(30<c){var _=u-u%5;c=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Gi=1<<32-Pn(n)+u|a<<u|r,Vi=c+t}else Gi=1<<c|a<<u|r,Vi=t}function ql(t){t.return!==null&&(ca(t,1),km(t,1,0))}function gf(t){for(;t===Yl;)Yl=mr[--gr],mr[gr]=null,zo=mr[--gr],mr[gr]=null;for(;t===Pa;)Pa=_i[--vi],_i[vi]=null,Vi=_i[--vi],_i[vi]=null,Gi=_i[--vi],_i[vi]=null}function jm(t,n){_i[vi++]=Gi,_i[vi++]=Vi,_i[vi++]=Pa,Gi=n.id,Vi=n.overflow,Pa=t}var Mn=null,Ye=null,me=!1,za=null,xi=!1,_f=Error(s(519));function Ba(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Bo(gi(n,t)),_f}function Xm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Dt]=t,n[Pt]=r,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Me(sl[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),im(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),sm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||h_(n.textContent,a)?(r.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),r.onScroll!=null&&Me("scroll",n),r.onScrollEnd!=null&&Me("scrollend",n),r.onClick!=null&&(n.onclick=Hi),n=!0):n=!1,n||Ba(t,!0)}function Wl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:xi=!1;return;case 27:case 3:xi=!0;return;default:Mn=Mn.return}}function _r(t){if(t!==Mn)return!1;if(!me)return Wl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||qh(t.type,t.memoizedProps)),a=!a),a&&Ye&&Ba(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=N_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=N_(t)}else n===27?(n=Ye,$a(t.type)?(t=nd,nd=null,Ye=t):Ye=n):Ye=Mn?Si(t.stateNode.nextSibling):null;return!0}function Ts(){Ye=Mn=null,me=!1}function vf(){var t=za;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),za=null),t}function Bo(t){za===null?za=[t]:za.push(t)}var xf=ne(null),As=null,fa=null;function Ia(t,n,a){wt(xf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=xf.current,Zt(xf)}function Zl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function yf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=u;for(var B=0;B<n.length;B++)if(b.context===n[B]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Zl(c.return,a,t),r||(_=null);break t}c=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),Zl(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),Zl(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Cs(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=u.type;ai(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===A.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Vr):t=[Vr])}u=u.return}return t!==null&&yf(n,t,a,r),n.flags|=262144,t!==null}function Kl(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rs(t){As=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Ym(As,t)}function Ql(t,n){return As===null&&Rs(t),Ym(t,n)}function Ym(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(s(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var uS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},cS=o.unstable_scheduleCallback,fS=o.unstable_NormalPriority,un={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new uS,data:new Map,refCount:0}}function Io(t){t.refCount--,t.refCount===0&&cS(fS,function(){t.controller.abort()})}function qm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Fo=null;function hS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ho=null,Mf=0,ws=0,vr=null;function dS(t,n){if(Ho===null){var a=Ho=[];Mf=0,ws=Ih(),vr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mf++,n.then(Wm,Wm),n}function Wm(){if(--Mf===0&&(Fo=null,Ho!==null)){vr!==null&&(vr.status="fulfilled");var t=Ho;Ho=null,ws=0,vr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function pS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Zm=Ct.S;Ct.S=function(t,n){if(G0=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dS(t,n),Fo!==null)for(var a=zr;a!==null;)qm(a,Fo),a=a.next;if(a=t.types,a!==null){for(var r=zr;r!==null;)qm(r,a),r=r.next;if(ws!==0){r=Fo,r===null&&(r=Fo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}Zm!==null&&Zm(t,n)};var Ds=ne(null);function Ef(){var t=Ds.current;return t!==null?t:je.pooledCache}function Jl(t,n){n===null?wt(Ds,Ds.current):wt(Ds,n.pool)}function Km(){var t=Ef();return t===null?null:{parent:un._currentValue,pool:t}}var xr=Error(s(460)),bf=Error(s(474)),$l=Error(s(542)),tu={then:function(){}};function Qm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Jm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Hi,Hi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,tg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Hi,Hi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,tg(t),t}throw Us=n,xr}}function Ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Us=a,xr):a}}var Us=null;function $m(){if(Us===null)throw Error(s(459));var t=Us;return Us=null,t}function tg(t){if(t===xr||t===$l)throw Error(s(483))}var yr=null,Go=0;function eu(t){var n=Go;return Go+=1,yr===null&&(yr=[]),Jm(yr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function nu(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function eg(t){function n(q,G){if(t){var $=q.deletions;$===null?(q.deletions=[G],q.flags|=16):$.push(G)}}function a(q,G){if(!t)return null;for(;G!==null;)n(q,G),G=G.sibling;return null}function r(q){for(var G=new Map;q!==null;)q.key===null?G.set(q.index,q):G.set(q.key,q),q=q.sibling;return G}function u(q,G){return q=ua(q,G),q.index=0,q.sibling=null,q}function c(q,G,$){return q.index=$,t?($=q.alternate,$!==null?($=$.index,$<G?(q.flags|=2,G):$):(q.flags|=134217730,G)):(q.flags|=1048576,G)}function _(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function b(q,G,$,mt){return G===null||G.tag!==6?(G=pf($,q.mode,mt),G.return=q,G):(G=u(G,$),G.return=q,G)}function B(q,G,$,mt){var Gt=$.type;return Gt===I?(q=at(q,G,$.props.children,mt,$.key),Fa(q,$),q):G!==null&&(G.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&Ns(Gt)===G.type)?(G=u(G,$.props),Fa(G,$),G.return=q,G):(G=Xl($.type,$.key,$.props,null,q.mode,mt),Fa(G,$),G.return=q,G)}function Z(q,G,$,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=mf($,q.mode,mt),G.return=q,G):(G=u(G,$.children||[]),G.return=q,G)}function at(q,G,$,mt,Gt){return G===null||G.tag!==7?(G=bs($,q.mode,mt,Gt),G.return=q,G):(G=u(G,$),G.return=q,G)}function gt(q,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=pf(""+G,q.mode,$),G.return=q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case R:return $=Xl(G.type,G.key,G.props,null,q.mode,$),Fa($,G),$.return=q,$;case C:return G=mf(G,q.mode,$),G.return=q,G;case St:return G=Ns(G),gt(q,G,$)}if(Ht(G)||ht(G))return G=bs(G,q.mode,$,null),G.return=q,G;if(typeof G.then=="function")return gt(q,eu(G),$);if(G.$$typeof===ct)return gt(q,Ql(q,G),$);nu(q,G)}return null}function Y(q,G,$,mt){var Gt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Gt!==null?null:b(q,G,""+$,mt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case R:return $.key===Gt?B(q,G,$,mt):null;case C:return $.key===Gt?Z(q,G,$,mt):null;case St:return $=Ns($),Y(q,G,$,mt)}if(Ht($)||ht($))return Gt!==null?null:at(q,G,$,mt,null);if(typeof $.then=="function")return Y(q,G,eu($),mt);if($.$$typeof===ct)return Y(q,G,Ql(q,$),mt);nu(q,$)}return null}function tt(q,G,$,mt,Gt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return q=q.get($)||null,b(G,q,""+mt,Gt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case R:return q=q.get(mt.key===null?$:mt.key)||null,B(G,q,mt,Gt);case C:return q=q.get(mt.key===null?$:mt.key)||null,Z(G,q,mt,Gt);case St:return mt=Ns(mt),tt(q,G,$,mt,Gt)}if(Ht(mt)||ht(mt))return q=q.get($)||null,at(G,q,mt,Gt,null);if(typeof mt.then=="function")return tt(q,G,$,eu(mt),Gt);if(mt.$$typeof===ct)return tt(q,G,$,Ql(G,mt),Gt);nu(G,mt)}return null}function Ot(q,G,$,mt){for(var Gt=null,Te=null,Wt=G,$t=G=0,hn=null;Wt!==null&&$t<$.length;$t++){Wt.index>$t?(hn=Wt,Wt=null):hn=Wt.sibling;var Re=Y(q,Wt,$[$t],mt);if(Re===null){Wt===null&&(Wt=hn);break}t&&Wt&&Re.alternate===null&&n(q,Wt),G=c(Re,G,$t),Te===null?Gt=Re:Te.sibling=Re,Te=Re,Wt=hn}if($t===$.length)return a(q,Wt),me&&ca(q,$t),Gt;if(Wt===null){for(;$t<$.length;$t++)Wt=gt(q,$[$t],mt),Wt!==null&&(G=c(Wt,G,$t),Te===null?Gt=Wt:Te.sibling=Wt,Te=Wt);return me&&ca(q,$t),Gt}for(Wt=r(Wt);$t<$.length;$t++)hn=tt(Wt,q,$t,$[$t],mt),hn!==null&&(t&&(Re=hn.alternate,Re!==null&&Wt.delete(Re.key===null?$t:Re.key)),G=c(hn,G,$t),Te===null?Gt=hn:Te.sibling=hn,Te=hn);return t&&Wt.forEach(function(as){return n(q,as)}),me&&ca(q,$t),Gt}function Xt(q,G,$,mt){if($==null)throw Error(s(151));for(var Gt=null,Te=null,Wt=G,$t=G=0,hn=null,Re=$.next();Wt!==null&&!Re.done;$t++,Re=$.next()){Wt.index>$t?(hn=Wt,Wt=null):hn=Wt.sibling;var as=Y(q,Wt,Re.value,mt);if(as===null){Wt===null&&(Wt=hn);break}t&&Wt&&as.alternate===null&&n(q,Wt),G=c(as,G,$t),Te===null?Gt=as:Te.sibling=as,Te=as,Wt=hn}if(Re.done)return a(q,Wt),me&&ca(q,$t),Gt;if(Wt===null){for(;!Re.done;$t++,Re=$.next())Re=gt(q,Re.value,mt),Re!==null&&(G=c(Re,G,$t),Te===null?Gt=Re:Te.sibling=Re,Te=Re);return me&&ca(q,$t),Gt}for(Wt=r(Wt);!Re.done;$t++,Re=$.next())Re=tt(Wt,q,$t,Re.value,mt),Re!==null&&(t&&(hn=Re.alternate,hn!==null&&Wt.delete(hn.key===null?$t:hn.key)),G=c(Re,G,$t),Te===null?Gt=Re:Te.sibling=Re,Te=Re);return t&&Wt.forEach(function(WM){return n(q,WM)}),me&&ca(q,$t),Gt}function ue(q,G,$,mt){if(typeof $=="object"&&$!==null&&$.type===I&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case R:t:{for(var Gt=$.key;G!==null;){if(G.key===Gt){if(Gt=$.type,Gt===I){if(G.tag===7){a(q,G.sibling),mt=u(G,$.props.children),Fa(mt,$),mt.return=q,q=mt;break t}}else if(G.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&Ns(Gt)===G.type){a(q,G.sibling),mt=u(G,$.props),Fa(mt,$),mt.return=q,q=mt;break t}a(q,G);break}else n(q,G);G=G.sibling}$.type===I?(mt=bs($.props.children,q.mode,mt,$.key),Fa(mt,$),mt.return=q,q=mt):(mt=Xl($.type,$.key,$.props,null,q.mode,mt),Fa(mt,$),mt.return=q,q=mt)}return _(q);case C:t:{for(Gt=$.key;G!==null;){if(G.key===Gt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){a(q,G.sibling),mt=u(G,$.children||[]),mt.return=q,q=mt;break t}else{a(q,G);break}else n(q,G);G=G.sibling}mt=mf($,q.mode,mt),mt.return=q,q=mt}return _(q);case St:return $=Ns($),ue(q,G,$,mt)}if(Ht($))return Ot(q,G,$,mt);if(ht($)){if(Gt=ht($),typeof Gt!="function")throw Error(s(150));return $=Gt.call($),Xt(q,G,$,mt)}if(typeof $.then=="function")return ue(q,G,eu($),mt);if($.$$typeof===ct)return ue(q,G,Ql(q,$),mt);nu(q,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(a(q,G.sibling),mt=u(G,$),mt.return=q,q=mt):(a(q,G),mt=pf($,q.mode,mt),mt.return=q,q=mt),_(q)):a(q,G)}return function(q,G,$,mt){try{Go=0;var Gt=ue(q,G,$,mt);return yr=null,Gt}catch(Wt){if(Wt===xr||Wt===$l)throw Wt;var Te=Zn(29,Wt,null,q.mode);return Te.lanes=mt,Te.return=q,Te}finally{}}}var Ls=eg(!0),ng=eg(!1),Ha=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=jl(t),Fm(t,null,a),n}return kl(t,r,n,a),jl(t)}function Vo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}function Cf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Rf=!1;function ko(){if(Rf){var t=vr;if(t!==null)throw t}}function jo(t,n,a,r){Rf=!1;var u=t.updateQueue;Ha=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var B=b,Z=B.next;B.next=null,_===null?c=Z:_.next=Z,_=B;var at=t.alternate;at!==null&&(at=at.updateQueue,b=at.lastBaseUpdate,b!==_&&(b===null?at.firstBaseUpdate=Z:b.next=Z,at.lastBaseUpdate=B))}if(c!==null){var gt=u.baseState;_=0,at=Z=B=null,b=c;do{var Y=b.lane&-536870913,tt=Y!==b.lane;if(tt?(be&Y)===Y:(r&Y)===Y){Y!==0&&Y===ws&&(Rf=!0),at!==null&&(at=at.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ot=t,Xt=b;Y=n;var ue=a;switch(Xt.tag){case 1:if(Ot=Xt.payload,typeof Ot=="function"){gt=Ot.call(ue,gt,Y);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Xt.payload,Y=typeof Ot=="function"?Ot.call(ue,gt,Y):Ot,Y==null)break t;gt=P({},gt,Y);break t;case 2:Ha=!0}}Y=b.callback,Y!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=u.callbacks,tt===null?u.callbacks=[Y]:tt.push(Y))}else tt={lane:Y,tag:b.tag,payload:b.payload,callback:b.callback,next:null},at===null?(Z=at=tt,B=gt):at=at.next=tt,_|=Y;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,u.lastBaseUpdate=tt,u.shared.pending=null}}while(!0);at===null&&(B=gt),u.baseState=B,u.firstBaseUpdate=Z,u.lastBaseUpdate=at,c===null&&(u.shared.lanes=0),Za|=_,t.lanes=_,t.memoizedState=gt}}function ig(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function ag(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ig(a[t],n)}var ka=ne(null),iu=ne(0);function sg(t,n){t=_a,wt(iu,t),wt(ka,n),_a=t|n.baseLanes}function wf(){wt(iu,_a),wt(ka,ka.current)}function Df(){_a=iu.current,Zt(ka),Zt(iu)}var wn=ne(null),Bn=null;function ja(t){var n=t.alternate;wt(Dn,Dn.current&1),wt(wn,t),Bn===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(Bn=t)}function Nf(t){wt(Dn,Dn.current),wt(wn,t),Bn===null&&(Bn=t)}function rg(t){t.tag===22?(wt(Dn,Dn.current),wt(wn,t),Bn===null&&(Bn=t)):Xa()}function Xa(){wt(Dn,Dn.current),wt(wn,wn.current)}function si(t){Zt(wn),Bn===t&&(Bn=null),Zt(Dn)}var Dn=ne(0);function Xo(t,n){wt(wn,wn.current),wt(Dn,n)}function Uf(t){Zt(Dn),Zt(wn),Bn===t&&(Bn=null)}function au(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,le=null,Fe=null,cn=null,su=!1,Sr=!1,Os=!1,ru=0,Yo=0,Mr=null,mS=0;function nn(){throw Error(s(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function Of(t,n,a,r,u,c){return da=c,le=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?kg:jg,Os=!1,c=a(r,u),Os=!1,Sr&&(c=lg(n,a,r,u)),og(t),c}function og(t){Ct.H=du;var n=Fe!==null&&Fe.next!==null;if(da=0,cn=Fe=le=null,su=!1,Yo=0,Mr=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Kl(t)&&(fn=!0))}function lg(t,n,a,r){le=t;var u=0;do{if(Sr&&(Mr=null),Yo=0,Sr=!1,25<=u)throw Error(s(301));if(u+=1,cn=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=ES,c=n(a,r)}while(Sr);return c}function gS(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?qo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(le.flags|=1024),n}function Pf(){var t=ru!==0;return ru=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Bf(t){if(su){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}su=!1}da=0,cn=Fe=le=null,Sr=!1,Yo=ru=0,Mr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?le.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Fe===null){var t=le.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=cn===null?le.memoizedState:cn.next;if(n!==null)cn=n,Fe=t;else{if(t===null)throw le.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},cn===null?le.memoizedState=cn=t:cn=cn.next=t}return cn}function ou(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qo(t){var n=Yo;return Yo+=1,Mr===null&&(Mr=[]),t=Jm(Mr,t,n),n=le,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?kg:jg),t}function lu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return qo(t);if(t.$$typeof===W)return;if(t.$$typeof===ct)return Rn(t)}throw Error(s(438,String(t)))}function If(t){var n=null,a=le.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=le.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ou(),le.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=de;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function uu(t){var n=rn();return Ff(n,Fe,t)}function Ff(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var b=_=null,B=null,Z=n,at=!1;do{var gt=Z.lane&-536870913;if(gt!==Z.lane?(be&gt)===gt:(da&gt)===gt){var Y=Z.revertLane;if(Y===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),gt===ws&&(at=!0);else if((da&Y)===Y){Z=Z.next,Y===ws&&(at=!0);continue}else gt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=gt,_=c):B=B.next=gt,le.lanes|=Y,Za|=Y;gt=Z.action,Os&&a(c,gt),c=Z.hasEagerState?Z.eagerState:a(c,gt)}else Y={lane:gt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=Y,_=c):B=B.next=Y,le.lanes|=gt,Za|=gt;Z=Z.next}while(Z!==null&&Z!==n);if(B===null?_=c:B.next=b,!ai(c,t.memoizedState)&&(fn=!0,at&&(a=vr,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=B,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);ai(c,n.memoizedState)||(fn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function ug(t,n,a){var r=le,u=rn(),c=me;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ai((Fe||u).memoizedState,a);if(_&&(u.memoizedState=a,fn=!0),u=u.queue,kf(hg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||cn!==null&&(cn.memoizedState.tag&1)!==0,Er(t?9:8,{destroy:void 0},fg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));c||(da&127)!==0||cg(r,n,a)}return a}function cg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=le.updateQueue,n===null?(n=ou(),le.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function fg(t,n,a,r){n.value=a,n.getSnapshot=r,dg(n)&&pg(t)}function hg(t,n,a){return a(function(){dg(n)&&pg(t)})}function dg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function pg(t){var n=Es(t,2);n!==null&&$n(n,t,2)}function Gf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Os){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function mg(t,n,a,r){return t.baseState=a,Ff(t,Fe,typeof r=="function"?r:pa)}function _S(t,n,a,r,u){if(hu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Ct.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,gg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function gg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Ct.T,_={};_.types=c!==null?c.types:null,Ct.T=_;try{var b=a(u,r),B=Ct.S;B!==null&&B(_,b),_g(t,n,b)}catch(Z){Vf(t,n,Z)}finally{c!==null&&_.types!==null&&(c.types=_.types),Ct.T=c}}else try{c=a(u,r),_g(t,n,c)}catch(Z){Vf(t,n,Z)}}function _g(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){vg(t,n,r)},function(r){return Vf(t,n,r)}):vg(t,n,a)}function vg(t,n,a){n.status="fulfilled",n.value=a,xg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,gg(t,a)))}function Vf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,xg(n),n=n.next;while(n!==r)}t.action=null}function xg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function yg(t,n){return n}function Sg(t,n){if(me){var a=je.formState;if(a!==null){t:{var r=le;if(me){if(Ye){e:{for(var u=Ye,c=xi;u.nodeType!==8;){if(!c){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Ye=Si(u.nextSibling),r=u.data==="F!";break t}}Ba(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yg,lastRenderedState:n},a.queue=r,a=Hg.bind(null,le,r),r.dispatch=a,r=Gf(!1),c=Wf.bind(null,le,!1,r.queue),r=Vn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=_S.bind(null,le,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Mg(t){var n=rn();return Eg(n,Fe,t)}function Eg(t,n,a){if(n=Ff(t,n,yg)[0],t=uu(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=qo(n)}catch(_){throw _===xr?$l:_}else r=n;n=rn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(le.flags|=2048,Er(9,{destroy:void 0},vS.bind(null,u,a),null)),[r,c,t]}function vS(t,n){t.action=n}function bg(t){var n=rn(),a=Fe;if(a!==null)return Eg(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Er(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=le.updateQueue,n===null&&(n=ou(),le.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Tg(){return rn().memoizedState}function cu(t,n,a,r){var u=Vn();le.flags|=t,u.memoizedState=Er(1|n,{destroy:void 0},a,r===void 0?null:r)}function fu(t,n,a,r){var u=rn();r=r===void 0?null:r;var c=u.memoizedState.inst;Fe!==null&&r!==null&&Lf(r,Fe.memoizedState.deps)?u.memoizedState=Er(n,c,a,r):(le.flags|=t,u.memoizedState=Er(1|n,c,a,r))}function Ag(t,n){cu(8390656,8,t,n)}function kf(t,n){fu(2048,8,t,n)}function xS(t){le.flags|=4;var n=le.updateQueue;if(n===null)n=ou(),le.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Cg(t){var n=rn().memoizedState;return xS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Rg(t,n){return fu(4,2,t,n)}function wg(t,n){return fu(4,4,t,n)}function Dg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Ng(t,n,a){a=a!=null?a.concat([t]):null,fu(4,4,Dg.bind(null,n,t),a)}function jf(){}function Ug(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Lf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Lg(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Lf(n,r[1]))return r[0];if(r=t(),Os){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r}function Xf(t,n,a){return a===void 0||(da&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=k0(),le.lanes|=t,Za|=t,a)}function Og(t,n,a,r){return ai(a,n)?a:ka.current!==null?(t=Xf(t,a,r),ai(t,n)||(fn=!0),t):(da&106)===0||(da&1073741824)!==0&&(be&261930)===0?(fn=!0,t.memoizedState=a):(t=k0(),le.lanes|=t,Za|=t,n)}function Pg(t,n,a,r,u){var c=bt.p;bt.p=c!==0&&8>c?c:8;var _=Ct.T,b={};b.types=_!==null?_.types:null,Ct.T=b,Wf(t,!1,n,a);try{var B=u(),Z=Ct.S;if(Z!==null&&Z(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var at=pS(B,r);Wo(t,n,at,ui(t))}else Wo(t,n,r,ui(t))}catch(gt){Wo(t,n,{then:function(){},status:"rejected",reason:gt},ui())}finally{bt.p=c,_!==null&&b.types!==null&&(_.types=b.types),Ct.T=_}}function yS(){}function Yf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=zg(t).queue;Pg(t,u,n,ge,a===null?yS:function(){return Bg(t),a(r)})}function zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:ge},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Bg(t){var n=zg(t);n.next===null&&(n=t.alternate.memoizedState),Wo(t,n.next.queue,{},ui())}function qf(){return Rn(Vr)}function Ig(){return rn().memoizedState}function Fg(){return rn().memoizedState}function SS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();t=Ga(a);var r=Va(n,t,a);r!==null&&($n(r,n,a),Vo(r,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function MS(t,n,a){var r=ui();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hu(t)?Gg(n,a):(a=hf(t,n,a,r),a!==null&&($n(a,t,r),Vg(a,n,r)))}function Hg(t,n,a){var r=ui();Wo(t,n,a,r)}function Wo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(hu(t))Gg(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,b=c(_,a);if(u.hasEagerState=!0,u.eagerState=b,ai(b,_))return kl(t,n,u,0),je===null&&Vl(),!1}catch{}finally{}if(a=hf(t,n,u,r),a!==null)return $n(a,t,r),Vg(a,n,r),!0}return!1}function Wf(t,n,a,r){if(r={lane:2,revertLane:Ih(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hu(t)){if(n)throw Error(s(479))}else n=hf(t,a,r,2),n!==null&&$n(n,t,2)}function hu(t){var n=t.alternate;return t===le||n!==null&&n===le}function Gg(t,n){Sr=su=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Vg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}var du={readContext:Rn,use:lu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},kg={readContext:Rn,use:lu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:Ag,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,cu(4194308,4,Dg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return cu(4194308,4,t,n)},useInsertionEffect:function(t,n){cu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var r=t();if(Os){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Vn();if(a!==void 0){var u=a(n);if(Os){yn(!0);try{a(n)}finally{yn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=MS.bind(null,le,t),[r.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=Hg.bind(null,le,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:jf,useDeferredValue:function(t,n){var a=Vn();return Xf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=Pg.bind(null,le,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=le,u=Vn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(be&127)!==0||cg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Ag(hg.bind(null,r,c,t),[t]),r.flags|=2048,Er(9,{destroy:void 0},fg.bind(null,r,c,a,n),null),a},useId:function(){var t=Vn(),n=je.identifierPrefix;if(me){var a=Vi,r=Gi;a=(r&~(1<<32-Pn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ru++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=mS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:qf,useFormState:Sg,useActionState:Sg,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Wf.bind(null,le,!0,a),a.dispatch=n,[t,n]},useMemoCache:If,useCacheRefresh:function(){return Vn().memoizedState=SS.bind(null,le)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},jg={readContext:Rn,use:lu,useCallback:Ug,useContext:Rn,useEffect:kf,useImperativeHandle:Ng,useInsertionEffect:Rg,useLayoutEffect:wg,useMemo:Lg,useReducer:uu,useRef:Tg,useState:function(){return uu(pa)},useDebugValue:jf,useDeferredValue:function(t,n){var a=rn();return Og(a,Fe.memoizedState,t,n)},useTransition:function(){var t=uu(pa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:qo(t),n]},useSyncExternalStore:ug,useId:Ig,useHostTransitionStatus:qf,useFormState:Mg,useActionState:Mg,useOptimistic:function(t,n){var a=rn();return mg(a,Fe,t,n)},useMemoCache:If,useCacheRefresh:Fg,useEffectEvent:Cg},ES={readContext:Rn,use:lu,useCallback:Ug,useContext:Rn,useEffect:kf,useImperativeHandle:Ng,useInsertionEffect:Rg,useLayoutEffect:wg,useMemo:Lg,useReducer:Hf,useRef:Tg,useState:function(){return Hf(pa)},useDebugValue:jf,useDeferredValue:function(t,n){var a=rn();return Fe===null?Xf(a,t,n):Og(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Hf(pa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:qo(t),n]},useSyncExternalStore:ug,useId:Ig,useHostTransitionStatus:qf,useFormState:bg,useActionState:bg,useOptimistic:function(t,n){var a=rn();return Fe!==null?mg(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:If,useCacheRefresh:Fg,useEffectEvent:Cg};function Zf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ui(),u=Ga(r);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&($n(n,t,r),Vo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ui(),u=Ga(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&($n(n,t,r),Vo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ui(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&($n(n,t,a),Vo(n,t,a))}};function Xg(t,n,a,r,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):n.prototype&&n.prototype.isPureReactComponent?!Oo(a,r)||!Oo(u,c):!0}function Yg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Ps(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function qg(t){Gl(t)}function Wg(t){console.error(t)}function Zg(t){Gl(t)}function pu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Kg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Qf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){pu(t,n)},a}function Qg(t){return t=Ga(t),t.tag=3,t}function Jg(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){Kg(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Kg(n,a,r),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function bS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,u,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Pu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===tu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ph(t,r,u)),!1;case 22:return a.flags|=65536,r===tu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ph(t,r,u)),!1}throw Error(s(435,a.tag))}return Ph(t,r,u),Pu(),!1}if(me)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==_f&&(t=Error(s(422),{cause:r}),Bo(gi(t,a)))):(r!==_f&&(n=Error(s(423),{cause:r}),Bo(gi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=gi(r,a),u=Qf(t.stateNode,r,u),Cf(t,u),an!==4&&(an=2)),!1;var c=Error(s(520),{cause:r});if(c=gi(c,a),nl===null?nl=[c]:nl.push(c),an!==4&&(an=2),n===null)return!0;r=gi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Qf(a.stateNode,r,t),Cf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ka===null||!Ka.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Qg(u),Jg(u,t,a,r),Cf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(s(461)),fn=!1;function mn(t,n,a,r){n.child=t===null?ng(n,null,a,r):Ls(n,t.child,a,r)}function $g(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Rs(n),r=Of(t,n,a,_,c,u),b=Pf(),t!==null&&!fn?(zf(t,n,u),ma(t,n,u)):(me&&b&&ql(n),n.flags|=1,mn(t,n,r,u),n.child)}function t0(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!df(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,e0(t,n,c,r,u)):(t=Xl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!rh(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:Oo,a(_,r)&&t.ref===n.ref)return ma(t,n,u)}return n.flags|=1,t=ua(c,r),t.ref=n.ref,t.return=n,n.child=t}function e0(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=c,rh(t,u))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ma(t,n,u)}return $f(t,n,a,r,u)}function n0(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return i0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Jl(n,c!==null?c.cachePool:null),c!==null?sg(n,c):wf(),rg(n);else return r=n.lanes=536870912,i0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(Jl(n,c.cachePool),sg(n,c),Xa(),n.memoizedState=null):(t!==null&&Jl(n,null),wf(),Xa());return mn(t,n,u,a),n.child}function Zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function i0(t,n,a,r,u){var c=Ef();return c=c===null?null:{parent:un._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Jl(n,null),wf(),rg(n),t!==null&&Cs(t,n,r,!0),n.childLanes=u,null}function mu(t,n){return n=gu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function a0(t,n,a){return Ls(n,t.child,null,a),t=mu(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function TS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=mu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(Nf(n),(t=Ye)?(t=D_(t,xi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(t),a.return=n,n.child=a,Mn=n,Ye=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return mu(n,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Nf(n),u)if(n.flags&256)n.flags&=-257,n=a0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Cs(t,n,a,!1),u=(a&t.childLanes)!==0,fn||u){if(ka.current===null){if(r=je,r!==null&&(_=K(r,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,Es(t,_),$n(r,t,_),Jf;Pu()}n=a0(t,n,a)}else t=c.treeContext,Ye=Si(_.nextSibling),Mn=n,me=!0,za=null,xi=!1,t!==null&&jm(n,t),n=mu(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,r,u){return Rs(n),a=Of(t,n,a,r,void 0,u),r=Pf(),t!==null&&!fn?(zf(t,n,u),ma(t,n,u)):(me&&r&&ql(n),n.flags|=1,mn(t,n,a,u),n.child)}function s0(t,n,a,r,u,c){return Rs(n),n.updateQueue=null,a=lg(n,r,a,u),og(t),r=Pf(),t!==null&&!fn?(zf(t,n,c),ma(t,n,c)):(me&&r&&ql(n),n.flags|=1,mn(t,n,a,c),n.child)}function r0(t,n,a,r,u){if(Rs(n),n.stateNode===null){var c=pr,_=a.contextType;typeof _=="object"&&_!==null&&(c=Rn(_)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Tf(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?Rn(_):pr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Zf(n,a,_,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&Kf.enqueueReplaceState(c,c.state,null),jo(n,r,c,u),ko(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,B=Ps(a,b);c.props=B;var Z=c.context,at=a.contextType;_=pr,typeof at=="object"&&at!==null&&(_=Rn(at));var gt=a.getDerivedStateFromProps;at=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,at||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||Z!==_)&&Yg(n,c,r,_),Ha=!1;var Y=n.memoizedState;c.state=Y,jo(n,r,c,u),ko(),Z=n.memoizedState,b||Y!==Z||Ha?(typeof gt=="function"&&(Zf(n,a,gt,r),Z=n.memoizedState),(B=Ha||Xg(n,a,B,r,Y,Z,_))?(at||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),c.props=r,c.state=Z,c.context=_,r=B):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Af(t,n),_=n.memoizedProps,at=Ps(a,_),c.props=at,gt=n.pendingProps,Y=c.context,Z=a.contextType,B=pr,typeof Z=="object"&&Z!==null&&(B=Rn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==gt||Y!==B)&&Yg(n,c,r,B),Ha=!1,Y=n.memoizedState,c.state=Y,jo(n,r,c,u),ko();var tt=n.memoizedState;_!==gt||Y!==tt||Ha||t!==null&&t.dependencies!==null&&Kl(t.dependencies)?(typeof b=="function"&&(Zf(n,a,b,r),tt=n.memoizedState),(at=Ha||Xg(n,a,at,r,Y,tt,B)||t!==null&&t.dependencies!==null&&Kl(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,tt,B),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,tt,B)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=tt),c.props=r,c.state=tt,c.context=B,r=at):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,br(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Ls(n,t.child,null,u),n.child=Ls(n,null,a,u)):mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=ma(t,n,u),t}function o0(t,n,a,r){return Ts(),n.flags|=256,mn(t,n,a,r),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:Km()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function l0(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(u?ja(n):Xa(),(t=Ye)?(t=D_(t,xi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(t),a.return=n,n.child=a,Mn=n,Ye=null)):t=null,t===null)throw Ba(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Xa(),u=n.mode,c=gu({mode:"hidden",children:c},u),r=bs(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=eh(a),r.childLanes=nh(t,_,a),n.memoizedState=th,Zo(null,r)):(ja(n),ih(n,c))}var b=t.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return AS(t,n,c,_,r,B,b,a)}return u?(Xa(),u=r.fallback,c=n.mode,b=t.child,B=b.sibling,r=ua(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,B!==null?u=ua(B,u):(u=bs(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Zo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=eh(a):(c=u.cachePool,c!==null?(b=un._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=Km(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=nh(t,_,a),n.memoizedState=th,Zo(t.child,r)):(ja(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=gu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function gu(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function _u(t,n,a){return Ls(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function AS(t,n,a,r,u,c,_,b){if(a)return n.flags&256?(ja(n),n.flags&=-257,_u(t,n,b)):n.memoizedState!==null?(Xa(),n.child=t.child,n.flags|=128,null):(Xa(),c=u.fallback,_=n.mode,u=gu({mode:"visible",children:u.children},_),c=bs(c,_,b,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Ls(n,t.child,null,b),u=n.child,u.memoizedState=eh(b),u.childLanes=nh(t,r,b),n.memoizedState=th,Zo(null,u));if(ja(n),ed(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Bo({value:u,source:null,stack:null})),_u(t,n,b)}if(fn||Cs(t,n,b,!1),r=(b&t.childLanes)!==0,fn||r){if(ka.current!==null)return _u(t,n,b);if(r=je,r!==null&&(u=K(r,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,Es(t,u),$n(r,t,u),Jf;return td(c)||Pu(),_u(t,n,b)}return td(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ye=Si(c.nextSibling),Mn=n,me=!0,za=null,xi=!1,t!==null&&jm(n,t),n=ih(n,u.children),n.flags|=134221824,n)}function u0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Zl(t.return,n,a)}function c0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&au(a)===null&&(n=t),t=t.sibling}return n}function vu(t,n,a,r,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var _=Dn.current;if(n.flags&128)return Xo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Xo(n,_),u==="backwards"&&t!==null?(ah(t),mn(t,n,r,a),ah(t)):mn(t,n,r,a),r=me?zo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&u0(t,a,n);else if(t.tag===19)u0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=c0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ah(n)),vu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&au(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}vu(n,!0,a,null,c,r);break;case"together":vu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=c0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),vu(n,!1,u,a,c,r)}return n.child}function f0(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),mn(t,n,r.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Kl(t)))}function CS(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ia(n,un,t.memoizedState.cache),Ts();break;case 27:case 5:_t(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ja(n),n.flags|=128,null;r=Cs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?l0(t,n,a):(ja(n),t=ma(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Cs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return sh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Xo(n,Dn.current),r)break;return null;case 22:return n.lanes=0,n0(t,n,a,n.pendingProps);case 24:Ia(n,un,t.memoizedState.cache)}return ma(t,n,a)}function h0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return fn=!1,CS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,me&&(n.flags&1048576)!==0&&km(n,zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ns(n.elementType),n.type=t,typeof t=="function")df(t)?(r=Ps(t,r),n.tag=1,n=r0(null,n,t,r,a)):(n.tag=0,n=$f(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===X){n.tag=11,n=$g(null,n,t,r,a);break t}else if(u===yt){n.tag=14,n=t0(null,n,t,r,a);break t}else if(u===ct){n.tag=10,n.type=t,n=f0(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Ps(r,n.pendingProps),r0(t,n,r,u,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Af(t,n),jo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ia(n,un,r),r!==c.cache&&yf(n,[un],a,!0),ko(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=o0(t,n,r,a);break t}else if(r!==u){u=gi(Error(s(424)),n),Bo(u),n=o0(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=Si(t.firstChild),Mn=n,me=!0,za=null,xi=!0,a=ng(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ts(),r===u){n=ma(t,n,a);break t}mn(t,n,r,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=B_(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=g_(n.type,n.pendingProps,O.current,n)):n.memoizedState=B_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return _t(n),t===null&&me&&(r=n.stateNode=L_(n.type,n.pendingProps,O.current),Mn=n,xi=!0,u=Ye,$a(n.type)?(nd=u,Ye=Si(r.firstChild)):Ye=u),mn(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((u=r=Ye)&&(r=SM(r,n.type,n.pendingProps,xi),r!==null?(n.stateNode=r,Mn=n,Ye=Si(r.firstChild),xi=!1,u=!0):u=!1),u||Ba(n)),_t(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,qh(u,c)?r=null:_!==null&&qh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Of(t,n,gS,null,null,a),Vr._currentValue=u),br(t,n),mn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=Ye)&&(a=MM(a,n.pendingProps,xi),a!==null?(n.stateNode=a,Mn=n,Ye=null,t=!0):t=!1),t||Ba(n)),null;case 13:return l0(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ls(n,null,r,a):mn(t,n,r,a),n.child;case 11:return $g(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,br(t,n),mn(t,n,r,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return f0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Rs(n),u=Rn(u),r=r(u),n.flags|=1,mn(t,n,r,a),n.child;case 14:return t0(t,n,n.type,n.pendingProps,a);case 15:return e0(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return TS(t,n,a);case 22:return n0(t,n,a,n.pendingProps);case 24:return Rs(n),r=Rn(un),t===null?(u=Ef(),u===null&&(u=je,c=Sf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Tf(n),Ia(n,un,u)):((t.lanes&a)!==0&&(Af(t,n),jo(n,null,null,a),ko()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,un,r)):(r=c.cache,Ia(n,un,r),r!==u.cache&&yf(n,[un],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:br(t,n),mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ga(t){t.flags|=4}function oh(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?G_(n,r):G_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(q0())t.flags|=8192;else throw Us=tu,bf}else t.flags&=-16777217}function d0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!V_(n))if(q0())t.flags|=8192;else throw Us=tu,bf}function xu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Dl():536870912,t.lanes|=n,wr|=n)}function Ko(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function RS(t,n,a){var r=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ha(un),ut(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(_r(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),qe(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(ga(n),c!==null?(qe(n),d0(n,c)):(qe(n),oh(n,u,null,r,a))):c?c!==t.memoizedState?(ga(n),qe(n),d0(n,c)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(n),qe(n),oh(n,u,t,r,a)),null;case 27:if(ft(n),a=O.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}t=pe.current,_r(n)?Xm(n):(t=L_(u,r,a),n.stateNode=t,ga(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(ft(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}if(c=pe.current,_r(n))Xm(n);else{var _=ol(O.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}c[Dt]=n,c[Pt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Un(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(n)}}return qe(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=O.current,_r(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||h_(t.nodeValue,a)),t||Ba(n,!0)}else t=ol(t).createTextNode(r),t[Dt]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=_r(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Dt]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=_r(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Dt]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),u=!1}else u=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),xu(n,n.updateQueue),qe(n),null);case 4:return ut(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return ha(n.type),qe(n),null;case 19:if(Uf(n),r=n.memoizedState,r===null)return qe(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)Ko(r,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=au(t),c!==null){for(n.flags|=128,Ko(r,!1),t=c.updateQueue,n.updateQueue=t,xu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Hm(a,t),a=a.sibling;return Xo(n,Dn.current&1|2),me&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&k()>Nu&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304)}else{if(!u)if(t=au(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,xu(n,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!me)return qe(n),null}else 2*k()-r.renderingStartTime>Nu&&a!==536870912&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,c=Dn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Xo(n,c):(a=c,wt(wn,n),wt(Dn,a),Bn===null&&(Bn=n)),me&&ca(n,r.treeForkCount),t}return qe(n),null;case 22:case 23:return si(n),Df(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&xu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Zt(Ds),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(un),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(s(156,n.tag))}function wS(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(un),ut(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ft(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(s(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Uf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return ut(),null;case 10:return ha(n.type),null;case 22:case 23:return si(n),Df(),t!==null&&Zt(Ds),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(un),null;case 25:return null;default:return null}}function p0(t,n){switch(gf(n),n.tag){case 3:ha(un),ut();break;case 26:case 27:case 5:ft(n);break;case 4:ut();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:Uf(n);break;case 10:ha(n.type);break;case 22:case 23:si(n),Df(),t!==null&&Zt(Ds);break;case 24:ha(un)}}function Qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,_=a.inst;r=c(),_.destroy=r}a=a.next}while(a!==u)}}catch(b){ze(n,n.return,b)}}function Ya(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var B=a,Z=b;try{Z()}catch(at){ze(u,B,at)}}}r=r.next}while(r!==c)}}catch(at){ze(n,n.return,at)}}function m0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{ag(n,a)}catch(r){ze(t,t.return,r)}}}function g0(t,n,a){a.props=Ps(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ze(t,n,r)}}function ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=oa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=E_(c)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new ci(t);m(t.child,!1,xM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){ze(t,n,b)}}function Nn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function yu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)w_(t.stateNode,n[a])}function _0(t){for(var n=t.return;n!==null&&(uh(n)&&w_(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Jo(t){for(var n=t.return;n!==null&&(uh(n)&&yM(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function uh(t){return t&&t.tag===7&&t.stateNode!==null}function ch(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function fh(t,n,a){try{var r=t.stateNode;eM(r,t.type,a,n),r[Pt]=n}catch(u){ze(t,t.return,u)}}function v0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||v0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Hi)),yu(t,r),Ne=!0;else if(u!==4&&(u===27&&(yu(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,r),t=t.sibling;t!==null;)dh(t,n,a,r),t=t.sibling}function Su(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),yu(t,r),Ne=!0;else if(u!==4&&(u===27&&(yu(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Su(t,n,a,r),t=t.sibling;t!==null;)Su(t,n,a,r),t=t.sibling}function x0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Un(n,r,a),n[Dt]=t,n[Pt]=a}catch(c){ze(t,t.return,c)}}var Mu=!1,ri=null;function y0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Mu=!0)}var ji=null;function S0(){var t=ji;return ji=null,t}var Kn=0;function Tr(t,n,a,r,u){return Kn=0,M0(t.child,n,a,r,u)}function M0(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=Kh(_);r.push(b),b.view&&(c=!0)}else c||Kh(_).view&&(c=!0);Mu=!0,S_(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||M0(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function Xi(t,n){for(;t!==null;)t.tag===5?M_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function Eu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Eu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(Tr(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=oa(r,a),c=la(r.default,a.paired?r.share:r.enter);c!=="none"?Tr(t,u,c,null,!1)?(Eu(t),a.paired||n||Lr(t,r.onEnter)):Xi(t.child,!1):Eu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else Eu(t)}function mh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=la(a.default,a.share);if(c!=="none"&&(Tr(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Lr(t,a.onShare)):Xi(t.child,!1)),n.delete(r),n.size===0)break}}}mh(t)}t=t.sibling}}}function gh(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),r=ri!==null?ri.get(a):void 0,u=la(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Tr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ri.delete(a),Lr(t,n.onShare)):Lr(t,n.onExit):Xi(t.child,!1)),ri!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t),t=t.sibling;else ri!==null&&mh(t)}function E0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&Tr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&E0(t);t=t.sibling}}function _h(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}_h(t)}t=t.sibling}}function bu(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),_h(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)bu(t),t=t.sibling;else _h(t)}function b0(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&b0(t),t=t.sibling}function vh(t,n,a,r,u,c,_){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(c!==null&&Kn<c.length){var Z=c[Kn],at=Kh(B);(Z.view||at.view)&&(b=!0);var gt;if(gt=(t.flags&4)===0)if(at.clip)gt=!0;else{gt=Z.rect;var Y=at.rect;gt=gt.y!==Y.y||gt.x!==Y.x||gt.height!==Y.height||gt.width!==Y.width}gt&&(t.flags|=4),at.abs?at=!Z.abs:(Z=Z.rect,at=at.rect,at=Z.height!==at.height||Z.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&S_(B,Kn===0?a:a+"_"+Kn,u),b&&(t.flags&4)!==0||(ji===null&&(ji=[]),ji.push(B,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:vh(t,n.child,a,r,u,c,_)&&(b=!0));n=n.sibling}return b}function T0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=oa(a,r),c=la(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Kn=0,u=vh(r,b,u,u,c,_,!1),(t.flags&4)!==0&&u&&Lr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&T0(t);t=t.sibling}}var En=!1,Oe=!1,Yi=!1,xh=!1,A0=typeof WeakSet=="function"?WeakSet:Set,bn=null,qi=!1,$o=!1,Tu=!1,yh=!1;function DS(t,n,a){if(t=t.containerInfo,Xh=kr,t=Dm(t),rf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,B=-1,Z=-1,at=0,gt=0,Y=t,tt=null;e:for(;;){for(var Ot;Y!==r||c!==0&&Y.nodeType!==3||(B=b+c),Y!==_||u!==0&&Y.nodeType!==3||(Z=b+u),Y.nodeType===3&&(b+=Y.nodeValue.length),(Ot=Y.firstChild)!==null;)tt=Y,Y=Ot;for(;;){if(Y===t)break e;if(tt===r&&++at===c&&(B=b),tt===_&&++gt===u&&(Z=b),(Ot=Y.nextSibling)!==null)break;Y=tt,tt=Y.parentNode}Y=Ot}r=B===-1||Z===-1?null:{start:B,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yh={focusedElem:t,selectionRange:r},kr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&gh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&y0(t),Au(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&gh(r),Au(a);continue}else if(r!==null&&r.memoizedState!==null){a&&y0(t),Au(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&E0(t),Au(a))}}ri=null}function Au(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var _=Ps(n.type,u);a=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){ze(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)$h(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$h(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=oa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=la(u.default,u.update),u!=="none"&&Tr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function C0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),r&4&&Qo(5,a);break;case 1:if(Wi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(a,a.return,_)}else{var u=Ps(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(a,a.return,_)}}r&64&&m0(a),r&512&&ki(a,a.return);break;case 3:if(Wi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ag(t,n)}catch(_){ze(a,a.return,_)}}break;case 27:n===null&&r&4&&x0(a);case 26:case 5:Wi(t,a),n===null&&r&4&&ch(a),r&512&&ki(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),r&4&&N0(t,a);break;case 13:Wi(t,a),r&4&&U0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=VS.bind(null,a),EM(t,a))));break;case 22:if(r=a.memoizedState!==null||En,!r){var c=n!==null&&n.memoizedState!==null||Oe;n=En,u=Oe,En=r,(Oe=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):Wi(t,a),En=n,Oe=u}break;case 30:Wi(t,a),r&512&&ki(a,a.return);break;case 7:r&512&&ki(a,a.return);default:Wi(t,a)}}function Sh(t,n){for(t=t.child;t!==null;)R0(t,n),t=t.sibling}function R0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){ze(t,t.return,B)}Mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(B){ze(t,t.return,B)}break;case 18:try{var b=t.stateNode;n?y_(b,!0):y_(t.stateNode,!1)}catch(B){ze(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Sh(t,n);break;default:Sh(t,n)}}function Mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:R0(a,r);break t;case 22:a.memoizedState===null&&Mh(a,r);break t;default:Mh(a,r)}}t=t.sibling}}function w0(t){var n=t.alternate;n!==null&&(t.alternate=null,w0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ye(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,Qn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)D0(t,n,a),a=a.sibling}function D0(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Oe||Nn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Nn(a,n),Jo(a);var r=Je,u=Qn;$a(a.type)&&(Je=a.stateNode,Qn=!1),Ci(t,n,a),O_(a.stateNode,a.type,a.memoizedProps),Je=r,Qn=u;break;case 5:Oe||Nn(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=Je,u=Qn,Je=null,Ci(t,n,a),Je=r,Qn=u,Je!==null)if(Qn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode),Ne=!0}catch(c){ze(a,n,c)}else try{Je.removeChild(a.stateNode),Ne=!0}catch(c){ze(a,n,c)}break;case 18:Je!==null&&(Qn?(t=Je,x_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),jr(t)):x_(Je,a.stateNode));break;case 4:r=Je,u=Qn,Je=a.stateNode.containerInfo,Qn=!0,Ci(t,n,a),Je=r,Qn=u;break;case 0:case 11:case 14:case 15:Ya(2,a,n),Oe||Ya(4,a,n),Ci(t,n,a);break;case 1:Oe||(Nn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&g0(a,n,r)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Oe=(r=Oe)||a.memoizedState!==null,Ci(t,n,a),Oe=r;break;case 30:Nn(a,n),Ci(t,n,a);break;case 7:Oe||Nn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function N0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{jr(t)}catch(a){ze(n,n.return,a)}}}function U0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{jr(t)}catch(a){ze(n,n.return,a)}}function NS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new A0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new A0),n;default:throw Error(s(435,t.tag))}}function Cu(t,n){var a=NS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=kS.bind(null,t,r);r.then(u,u)}})}function kn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],_=t,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if($a(B.type)){Je=B.stateNode,Qn=!1;break t}break;case 5:Je=B.stateNode,Qn=!1;break t;case 3:case 4:Je=B.stateNode.containerInfo,Qn=!0;break t}B=B.return}if(Je===null)throw Error(s(160));D0(_,b,c),Je=null,Qn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)L0(n,t,a),n=n.sibling}var Ri=null;function L0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}kn(n,t,a),jn(t),u&4&&(Ya(3,t,t.return),Qo(3,t),Ya(5,t,t.return));break;case 1:kn(n,t,a),jn(t),u&512&&(Oe||r===null||Nn(r,r.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ri,kn(n,t,a),jn(t),u&512&&(Oe||r===null||Nn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=g_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Xe]||r[Dt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Un(r,n,a),r[Dt]=t,Ze(r),n=r;break t;case"link":if(c=H_("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}r=u.createElement(n),Un(r,n,a),u.head.appendChild(r);break;case"meta":if(c=H_("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}r=u.createElement(n),Un(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Dt]=t,Ze(r),n=r}t.stateNode=n}else En||rd(c,t.type,t.stateNode);else t.stateNode=F_(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):u.count--,a===null?En||rd(c,t.type,t.stateNode):F_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,r.memoizedProps);break;case 27:kn(n,t,a),jn(t),u&512&&(Oe||r===null||Nn(r,r.return)),r!==null&&u&4&&fh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Yi,Yi=!1,kn(n,t,a),Yi=c,jn(t),u&512&&(Oe||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{or(n,""),Ne=!0}catch(at){ze(t,t.return,at)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(xh=!0);break;case 6:if(kn(n,t,a),jn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(at){ze(t,t.return,at)}}break;case 3:if(Ne=!1,Vu=null,c=Ri,Ri=ll(n.containerInfo),kn(n,t,a),Ri=c,jn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{jr(n.containerInfo)}catch(at){ze(t,t.return,at)}xh&&(xh=!1,O0(t)),Ne=!1;break;case 4:u=Yi,Yi=En,r=tm(),c=Ri,Ri=ll(t.stateNode.containerInfo),kn(n,t,a),jn(t),Ri=c,Ne&&$o&&(Tu=!0),Ne=r,Yi=u;break;case 12:kn(n,t,a),jn(t);break;case 31:kn(n,t,a),jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cu(t,n)));break;case 13:kn(n,t,a),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Du=k()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cu(t,n)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=En,B=Oe,Z=Yi;En=b||c,Yi=Z||c,Oe=B||_,kn(n,t,a),Oe=B,Yi=Z,En=b,jn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||_||En||Oe||(n=_||Oe,a=En,r=Oe,En=c||En,Oe=n,qa(t,2),En=a,Oe=r),!c&&Yi||Sh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Cu(t,a))));break;case 19:kn(n,t,a),jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cu(t,n)));break;case 30:u&512&&(Oe||r===null||Nn(r,r.return)),u=tm(),c=$o,_=(a&335544064)===a,b=t.memoizedProps,$o=_&&la(b.default,b.update)!=="none",kn(n,t,a),jn(t),_&&r!==null&&Ne&&(t.flags|=4),$o=c,Ne=u;break;case 21:break;case 7:u&512&&(Oe||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:kn(n,t,a),jn(t)}}function jn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(v0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(uh(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(lh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,B=hh(t);Su(t,B,b,_);break;case 5:var Z=a.stateNode;a.flags&32&&(or(Z,""),a.flags&=-33);var at=hh(t);Su(t,at,Z,_);break;case 3:case 4:var gt=a.stateNode.containerInfo,Y=hh(t);dh(t,Y,gt,_);break;default:throw Error(s(161))}}catch(tt){ze(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function O0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;O0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,kr=!0,n.reset(),kr=!1),t=t.sibling}}function Ar(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)P0(n,t),n=n.sibling;else T0(n)}function P0(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(yh=qi=!1,S0(),Ar(n,t),!qi&&!Tu){if(t=ji,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];M_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yh=!0}ji=null;break;case 5:Ar(n,t);break;case 4:r=qi,qi=!1,Ar(n,t),qi&&(Tu=!0),qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Ar(n,t));break;case 30:r=qi,u=S0(),qi=!1,Ar(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=oa(c,_),_=oa(a.memoizedProps,_);var b=la(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=vh(t,a,n,_,b,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Lr(t,t.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),qi=(t.flags&32)!==0?!0:r;break;default:Ar(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)C0(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),qa(a,r);break;case 1:Nn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&g0(a,a.return,u),qa(a,r);break;case 27:(r&2)!==0&&O_(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),qa(a,r);break;case 6:Jo(a);break;case 26:Nn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Oe||u.parentNode.removeChild(u),qa(a,r);break;case 22:a.memoizedState===null&&qa(a,r);break;case 30:Nn(a,a.return),qa(a,r);break;case 7:Nn(a,a.return);default:qa(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,_=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:wi(u,c,a),Qo(4,c);break;case 1:if(wi(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){ze(r,r.return,at)}if(r=c,u=r.updateQueue,u!==null){var B=r.stateNode;try{var Z=u.shared.hiddenCallbacks;if(Z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Z.length;u++)ig(Z[u],B)}catch(at){ze(r,r.return,at)}}b&&_&64&&m0(c),ki(c,c.return);break;case 27:(a&2)!==0&&x0(c);case 5:c.tag!==5&&c.tag!==27||_0(c),wi(u,c,a),b&&r===null&&_&4&&ch(c),ki(c,c.return);break;case 6:_0(c);break;case 26:B=c.stateNode,c.memoizedState!==null||B===null||En||rd(ll(B.ownerDocument),c.type,B),wi(u,c,a),b&&r===null&&_&4&&ch(c),ki(c,c.return);break;case 12:wi(u,c,a);break;case 31:wi(u,c,a),b&&_&4&&N0(u,c);break;case 13:wi(u,c,a),b&&_&4&&U0(u,c);break;case 22:c.memoizedState===null&&wi(u,c,a),ki(c,c.return);break;case 30:wi(u,c,a),ki(c,c.return);break;case 7:ki(c,c.return);default:wi(u,c,a)}n=n.sibling}}function Eh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Io(a))}function bh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Io(t))}function yi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)z0(t,n,a,r),n=n.sibling;else u&&b0(n)}function z0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&bu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,r),c&2048&&Qo(9,n);break;case 1:yi(t,n,a,r);break;case 3:yi(t,n,a,r),u&&yh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Io(c)));break;case 12:if(c&2048){yi(t,n,a,r),c=n.stateNode;try{var _=n.memoizedProps,b=_.id,B=_.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){ze(n,n.return,Z)}}else yi(t,n,a,r);break;case 31:yi(t,n,a,r);break;case 13:yi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&bu(b),_._visibility&2?yi(t,n,a,r):tl(t,n)):(u&&b!==null&&b.memoizedState!==null&&bu(n),_._visibility&2?yi(t,n,a,r):(_._visibility|=2,Cr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Eh(b,n);break;case 24:yi(t,n,a,r),c&2048&&bh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Xi(c.child,!0),Xi(n.child,!0))),yi(t,n,a,r);break;default:yi(t,n,a,r)}}function Cr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,b=a,B=r,Z=_.flags;switch(_.tag){case 0:case 11:case 15:Cr(c,_,b,B,u),Qo(8,_);break;case 23:break;case 22:var at=_.stateNode;_.memoizedState!==null?at._visibility&2?Cr(c,_,b,B,u):tl(c,_):(at._visibility|=2,Cr(c,_,b,B,u)),u&&Z&2048&&Eh(_.alternate,_);break;case 24:Cr(c,_,b,B,u),u&&Z&2048&&bh(_.alternate,_);break;default:Cr(c,_,b,B,u)}n=n.sibling}}function tl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:tl(a,r),u&2048&&Eh(r.alternate,r);break;case 24:tl(a,r),u&2048&&bh(r.alternate,r);break;default:tl(a,r)}n=n.sibling}}var zs=8192;function Bs(t,n,a){if(t.subtreeFlags&zs)for(t=t.child;t!==null;)B0(t,n,a),t=t.sibling}function B0(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&zs&&(t.memoizedState!==null?BM(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&j_(a,t)));break;case 5:Bs(t,n,a),t.flags&zs&&(t=t.stateNode,(n&335544128)===n&&j_(a,t));break;case 3:case 4:var r=Ri;Ri=ll(t.stateNode.containerInfo),Bs(t,n,a),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=zs,zs=16777216,Bs(t,n,a),zs=r):Bs(t,n,a));break;case 30:if((t.flags&zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ri===null&&(ri=new Map),ri.set(r,u)}Bs(t,n,a);break;default:Bs(t,n,a)}}function I0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function el(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,H0(r,t)}I0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)F0(t),t=t.sibling}function F0(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ru(t)):el(t);break;default:el(t)}}function Ru(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,H0(r,t)}I0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),Ru(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ru(n));break;default:Ru(n)}t=t.sibling}}function H0(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Io(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,c=r.return;if(w0(r),r===a){bn=null;break t}if(u!==null){u.return=c,bn=u;break t}bn=c}}}var US={getCacheForType:function(t){var n=Rn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(un).controller.signal}},LS=typeof WeakMap=="function"?WeakMap:Map,Le=0,je=null,Se=null,be=0,Pe=0,oi=null,Wa=!1,Rr=!1,Th=!1,_a=0,an=0,Za=0,Is=0,wu=0,li=0,wr=0,nl=null,Jn=null,Ah=!1,Du=0,G0=0,Nu=1/0,Uu=null,Ka=null,en=0,Di=null,Fs=null,Zi=0,Ch=0,Rh=null,V0=null,Dr=null,Nr=null,Ur=null,il=0,Lu=null;function ui(){return(Le&2)!==0&&be!==0?be&-be:Ct.T!==null?Ih():J()}function k0(){if(li===0)if((be&536870912)===0||me){var t=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),li=t}else li=536870912;return t=wn.current,t!==null&&(t.flags|=32),li}function Lr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=E_(oa(t.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,r))}}function $n(t,n,a){(t===je&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Or(t,0),Qa(t,be,li,!1)),ys(t,a),((Le&2)===0||t!==je)&&(t===je&&((Le&2)===0&&(Is|=a),an===4&&Qa(t,be,li,!1)),Ki(t))}function j0(t,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),u=r?zS(t,n):Dh(t,n,!0),c=r;do{if(u===0){Rr&&!r&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!OS(a)){u=Dh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=nl;var B=b.current.memoizedState.isDehydrated;if(B&&(Or(b,_).flags|=256),_=Dh(b,_,!1),_!==2&&_!==6){if(Th&&!B){b.errorRecoveryDisabledLanes|=c,Is|=c,u=4;break t}c=Jn,Jn=u,c!==null&&(Jn===null?Jn=c:Jn.push.apply(Jn,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){Or(t,0),Qa(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(r,n,li,!Wa);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Du+300-k(),10<u)){if(Qa(r,n,li,!Wa),ia(r,0,!0)!==0)break t;Zi=n,r.timeoutHandle=Zh(X0.bind(null,r,a,Jn,Uu,Ah,n,li,Is,wr,Wa,c,"Throttled",-0,0),u);break t}X0(r,a,Jn,Uu,Ah,n,li,Is,wr,Wa,c,null,-0,0)}}break}while(!0);Ki(t)}function X0(t,n,a,r,u,c,_,b,B,Z,at,gt,Y,tt){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Xt=(c&335544064)===c;if(gt=null,(Xt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hi},ri=null,B0(n,c,gt),Xt&&(Ot=gt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=fl.bind(Ot),Xt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Du-k():(c&4194048)===c?G0-k():0,Ot=IM(gt,Ot),Ot!==null)){Zi=c,t.cancelPendingCommit=Ot($0.bind(null,t,n,c,a,r,u,_,b,B,Z,at,gt,null,Y,tt)),Qa(t,c,_,!Z);return}$0(t,n,c,a,r,u,_,b,B,Z,at,gt)}function OS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ai(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,r){n=To(t,n),n&=~wu,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-Pn(u),_=1<<c;r[c]=-1,u&=~_}a!==0&&Nl(t,a,n)}function Ou(){return(Le&6)===0?(al(0),!1):!0}function wh(){if(Se!==null){if(Pe===0)var t=Se.return;else t=Se,fa=As=null,Bf(t),yr=null,Go=0,t=Se;for(;t!==null;)p0(t.alternate,t),t=t.return;Se=null}}function Or(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,aM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Zi=0,wh(),je=t,Se=a=ua(t.current,null),be=n,Pe=0,oi=null,Wa=!1,Rr=Na(t,n),Th=!1,wr=li=wu=Is=Za=an=0,Jn=nl=null,Ah=!1,_a=To(t,n),Vl(),a}function Y0(t,n){le=null,Ct.H=du,n===xr||n===$l?(n=$m(),Pe=3):n===bf?(n=$m(),Pe=4):Pe=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,Se===null&&(an=1,pu(t,gi(n,t.current)))}function q0(){var t=wn.current;return t===null?!0:(be&4194048)===be?Bn===null:(be&62914560)===be||(be&536870912)!==0?t===Bn:!1}function W0(){var t=Ct.H;return Ct.H=du,t===null?du:t}function Z0(){var t=Ct.A;return Ct.A=US,t}function Pu(){an=4,Wa||(be&4194048)!==be&&wn.current!==null||(Rr=!0),(Za&134217727)===0&&(Is&134217727)===0||je===null||Qa(je,be,li,!1)}function Dh(t,n,a){var r=Le;Le|=2;var u=W0(),c=Z0();(je!==t||be!==n)&&(Uu=null,Or(t,n)),n=!1;var _=an;t:do try{if(Pe!==0&&Se!==null){var b=Se,B=oi;switch(Pe){case 8:wh(),_=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var Z=Pe;if(Pe=0,oi=null,Pr(t,b,B,Z),a&&Rr){_=0;break t}break;default:Z=Pe,Pe=0,oi=null,Pr(t,b,B,Z)}}PS(),_=an;break}catch(at){Y0(t,at)}while(!0);return n&&t.shellSuspendCounter++,fa=As=null,Le=r,Ct.H=u,Ct.A=c,Se===null&&(je=null,be=0,Vl()),_}function PS(){for(;Se!==null;)K0(Se)}function zS(t,n){var a=Le;Le|=2;var r=W0(),u=Z0();je!==t||be!==n?(Uu=null,Nu=k()+500,Or(t,n)):Rr=Na(t,n);t:do try{if(Pe!==0&&Se!==null){n=Se;var c=oi;e:switch(Pe){case 1:Pe=0,oi=null,Pr(t,n,c,1);break;case 2:case 9:if(Qm(c)){Pe=0,oi=null,Q0(n);break}n=function(){Pe!==2&&Pe!==9||je!==t||(Pe=7),Ki(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:Qm(c)?(Pe=0,oi=null,Q0(n)):(Pe=0,oi=null,Pr(t,n,c,7));break;case 5:var _=null;switch(Se.tag){case 26:_=Se.memoizedState;case 5:case 27:var b=Se;if(_?V_(_):b.stateNode.complete){Pe=0,oi=null;var B=b.sibling;if(B!==null)Se=B;else{var Z=b.return;Z!==null?(Se=Z,zu(Z)):Se=null}break e}}Pe=0,oi=null,Pr(t,n,c,5);break;case 6:Pe=0,oi=null,Pr(t,n,c,6);break;case 8:wh(),an=6;break t;default:throw Error(s(462))}}BS();break}catch(at){Y0(t,at)}while(!0);return fa=As=null,Ct.H=r,Ct.A=u,Le=a,Se!==null?0:(je=null,be=0,Vl(),an)}function BS(){for(;Se!==null&&!oe();)K0(Se)}function K0(t){var n=h0(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?zu(t):Se=n}function Q0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=s0(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=s0(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Bf(n);var r=n;r===Mn&&(me?(Wl(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(Wl(r),me=!0));default:p0(a,n),n=Se=Hm(n,_a),n=h0(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?zu(t):Se=n}function Pr(t,n,a,r){fa=As=null,Bf(n),yr=null,Go=0;var u=n.return;try{if(bS(t,u,n,a,be)){an=1,pu(t,gi(a,t.current)),Se=null;return}}catch(c){if(u!==null)throw Se=u,c;an=1,pu(t,gi(a,t.current)),Se=null;return}n.flags&32768?(me||r===1?t=!0:Rr||(be&536870912)!==0?t=!1:(Wa=t=!0,(r===2||r===9||r===3||r===6)&&(r=wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),J0(n,t)):zu(n)}function zu(t){var n=t;do{if((n.flags&32768)!==0){J0(n,Wa);return}t=n.return;var a=RS(n.alternate,n,_a);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);an===0&&(an=5)}function J0(t,n){do{var a=wS(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);an=6,Se=null}function $0(t,n,a,r,u,c,_,b,B,Z,at,gt){t.cancelPendingCommit=null;do Bu();while(en!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(Se=je=null,be=0),Fs=n,Di=t,Zi=a,Rh=u,V0=r,IS(t,n,a,_,b,B,gt)}}function IS(t,n,a,r,u,c,_){var b=n.lanes|n.childLanes;if(Ch=b,b|=ff,Gc(t,a,b,r,u,c),Nr=null,(a&335544064)===a?(Ur=hS(t),r=10262):(Ur=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,jS(It,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),Mu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,u=bt.p,bt.p=2,c=Le,Le|=4;try{DS(t,n,a)}finally{Le=c,bt.p=u,Ct.T=r}}en=1,Mu?Dr=cM(_,t.containerInfo,Ur,Nh,Uh,HS,Lh,Oh,FS):(Nh(),Uh(),Lh())}function FS(t){if(en!==0){var n=Di.onRecoverableError;n(t,{componentStack:null})}}function HS(){en===3&&(en=0,P0(Fs,Di),en=4)}function Nh(){if(en===1){en=0;var t=Di,n=Fs,a=Zi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var u=bt.p;bt.p=2;var c=Le;Le|=4;try{$o=Tu=!1,L0(n,t,a),a=Yh;var _=Dm(t.containerInfo),b=a.focusedElem,B=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&wm(b.ownerDocument.documentElement,b)){if(B!==null&&rf(b)){var Z=B.start,at=B.end;if(at===void 0&&(at=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(at,b.value.length);else{var gt=b.ownerDocument||document,Y=gt&&gt.defaultView||window;if(Y.getSelection){var tt=Y.getSelection(),Ot=b.textContent.length,Xt=Math.min(B.start,Ot),ue=B.end===void 0?Xt:Math.min(B.end,Ot);!tt.extend&&Xt>ue&&(_=ue,ue=Xt,Xt=_);var q=Rm(b,Xt),G=Rm(b,ue);if(q&&G&&(tt.rangeCount!==1||tt.anchorNode!==q.node||tt.anchorOffset!==q.offset||tt.focusNode!==G.node||tt.focusOffset!==G.offset)){var $=gt.createRange();$.setStart(q.node,q.offset),tt.removeAllRanges(),Xt>ue?(tt.addRange($),tt.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),tt.addRange($))}}}}for(gt=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&gt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<gt.length;b++){var mt=gt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}kr=!!Xh,Yh=Xh=null}finally{Le=c,bt.p=u,Ct.T=r}}t.current=n,en=2}}function Uh(){if(en===2){en=0;var t=Di,n=Fs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var r=bt.p;bt.p=2;var u=Le;Le|=4;try{C0(t,n.alternate,n)}finally{Le=u,bt.p=r,Ct.T=a}}en=3}}function Lh(){if(en===4||en===3){en=0;var t=Dr;Dr=null,Ie();var n=Di,a=Fs,r=Zi,u=V0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Fs=Di=null,t_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ka=null),lt(r),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ct.T,c=bt.p,bt.p=2,Ct.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var B=u[b];_(B.value,{componentStack:B.stack})}}finally{Ct.T=a,bt.p=c}}if(u=Nr,_=Ur,Ur=null,u!==null&&(Nr=null,_===null&&(_=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(_),a!==void 0&&t.finished.finally(a);(Zi&3)!==0&&Bu(),Ki(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Lu?il++:(il=0,Lu=n):(il=0,Lu=null),al(0)}}function t_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Io(n)))}function Bu(){return Dr!==null&&(Dr.skipTransition(),Dr=null),Nh(),Uh(),Lh(),Oh()}function Oh(){if(en!==5)return!1;var t=Di,n=Ch;Ch=0;var a=lt(Zi),r=Ct.T,u=bt.p;try{bt.p=32>a?32:a,Ct.T=null,a=Rh,Rh=null;var c=Di,_=Zi;if(en=0,Fs=Di=null,Zi=0,(Le&6)!==0)throw Error(s(331));var b=Le;if(Le|=4,F0(c.current),z0(c,c.current,_,a),Le=b,al(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Ae,c)}catch{}return!0}finally{bt.p=u,Ct.T=r,t_(t,n)}}function e_(t,n,a){n=gi(a,n),n=Qf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(ys(t,2),Ki(t))}function ze(t,n,a){if(t.tag===3)e_(t,t,a);else for(;n!==null;){if(n.tag===3){e_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ka===null||!Ka.has(r))){t=gi(a,t),a=Qg(2),r=Va(n,a,2),r!==null&&(Jg(a,r,n,t),ys(r,2),Ki(r));break}}n=n.return}}function Ph(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new LS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Th=!0,u.add(a),t=GS.bind(null,t,n,a),n.then(t,t))}function GS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(be&a)===a&&((an===4||an===3&&(be&62914560)===be&&300>k()-Du)&&(Le&2)===0?Or(t,0):wu|=a,wr===be&&(wr=0)),Ki(t)}function n_(t,n){n===0&&(n=Dl()),t=Es(t,n),t!==null&&(ys(t,n),Ki(t))}function VS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),n_(t,a)}function kS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),n_(t,a)}function jS(t,n){return kt(t,n)}var zr=null,Br=null,zh=!1,Iu=!1,Bh=!1,Ja=0;function Ki(t){t!==Br&&t.next===null&&(Br===null?zr=Br=t:Br=Br.next=t),Iu=!0,zh||(zh=!0,YS())}function al(t,n){if(!Bh&&Iu){Bh=!0;do for(var a=!1,r=zr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var _=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-Pn(42|t)+1)-1,c&=u&~(_&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,r_(r,c))}else c=be,c=ia(r,r===je?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Na(r,c)||(a=!0,r_(r,c));r=r.next}while(a);Bh=!1}}function XS(){i_()}function i_(){Iu=zh=!1;var t=0;Ja!==0&&iM()&&(t=Ja);for(var n=k(),a=null,r=zr;r!==null;){var u=r.next,c=a_(r,n);c===0?(r.next=null,a===null?zr=u:a.next=u,u===null&&(Br=a)):(a=r,(t!==0||(c&3)!==0)&&(Iu=!0)),r=u}en!==0&&en!==5||al(t),Ja!==0&&(Ja=0)}function a_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-Pn(c),b=1<<_,B=u[_];B===-1?((b&a)===0||(b&r)!==0)&&(u[_]=Hc(b,n)):B<=n&&(t.expiredLanes|=b),c&=~b}if(n=je,a=be,a=ia(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&_e(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&_e(r),lt(a)){case 2:case 8:a=xt;break;case 32:a=It;break;case 268435456:a=se;break;default:a=It}return r=s_.bind(null,t),a=kt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&_e(r),t.callbackPriority=2,t.callbackNode=null,2}function s_(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Bu()&&t.callbackNode!==a)return null;var r=be;return r=ia(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(j0(t,r,n),a_(t,k()),t.callbackNode!=null&&t.callbackNode===a?s_.bind(null,t):null)}function r_(t,n){if(Bu())return null;j0(t,n,!0)}function YS(){sM(function(){(Le&6)!==0?kt(dt,XS):i_()})}function Ih(){if(Ja===0){var t=ws;t===0&&(t=vs,vs<<=1,(vs&261888)===0&&(vs=256)),Ja=t}return Ja}function o_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ol(t)}function qS(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=o_((u[Pt]||null).action),_=r.submitter;_&&(n=(n=_[Pt]||null)?o_(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var b=new Il("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var B=new FormData(u,_);Yf(a,{pending:!0,data:B,method:u.method,action:c},null,B)}}else typeof c=="function"&&(b.preventDefault(),B=new FormData(u,_),Yf(a,{pending:!0,data:B,method:u.method,action:c},c,B))},currentTarget:u}]})}}for(var Fh=0;Fh<cf.length;Fh++){var Hh=cf[Fh],WS=Hh.toLowerCase(),ZS=Hh[0].toUpperCase()+Hh.slice(1);Ai(WS,"on"+ZS)}Ai(Lm,"onAnimationEnd"),Ai(Om,"onAnimationIteration"),Ai(Pm,"onAnimationStart"),Ai("dblclick","onDoubleClick"),Ai("focusin","onFocus"),Ai("focusout","onBlur"),Ai(aS,"onTransitionRun"),Ai(sS,"onTransitionStart"),Ai(rS,"onTransitionCancel"),Ai(zm,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),KS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function l_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],B=b.instance,Z=b.currentTarget;if(b=b.listener,B!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=Z;try{c(u)}catch(at){Gl(at)}u.currentTarget=null,c=B}else for(_=0;_<r.length;_++){if(b=r[_],B=b.instance,Z=b.currentTarget,b=b.listener,B!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=Z;try{c(u)}catch(at){Gl(at)}u.currentTarget=null,c=B}}}}function Me(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var r=t+"__bubble";a.has(r)||(u_(n,t,2,!1),a.add(r))}function Gh(t,n,a){var r=0;n&&(r|=4),u_(a,t,r,n)}var Fu="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Fu]){t[Fu]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(KS.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Fu]||(n[Fu]=!0,Gh("selectionchange",!1,n))}}function u_(t,n,a,r){switch(J_(n)){case 2:var u=VM;break;case 8:u=kM;break;default:u=ld}a=u.bind(null,n,a,t),u=void 0,!Zc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function kh(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=qt(b),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=c=_;continue t}b=b.parentNode}}r=r.return}um(function(){var Z=c,at=qc(a),gt=[];t:{var Y=Bm.get(t);if(Y!==void 0){var tt=Il,Ot=t;switch(t){case"keypress":if(zl(a)===0)break t;case"keydown":case"keyup":tt=Oy;break;case"focusin":Ot="focus",tt=$c;break;case"focusout":Ot="blur",tt=$c;break;case"beforeblur":case"afterblur":tt=$c;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=hm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=My;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=Fy;break;case Lm:case Om:case Pm:tt=Ty;break;case zm:tt=Gy;break;case"scroll":case"scrollend":tt=yy;break;case"wheel":tt=ky;break;case"copy":case"cut":case"paste":tt=Cy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=pm;break;case"submit":tt=By;break;case"toggle":case"beforetoggle":tt=Xy}var Xt=(n&4)!==0,ue=!Xt&&(t==="scroll"||t==="scrollend"),q=Xt?Y!==null?Y+"Capture":null:Y;Xt=[];for(var G=Z,$;G!==null;){var mt=G;if($=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||$===null||q===null||(mt=Co(G,q),mt!=null&&Xt.push(rl(G,mt,$))),ue)break;G=G.return}0<Xt.length&&(Y=new tt(Y,Ot,null,a,at),gt.push({event:Y,listeners:Xt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",tt&&a!==Yc&&(Ot=a.relatedTarget||a.fromElement)&&(qt(Ot)||Ot[Jt]))break t;(Y||tt)&&(Ot=at.window===at?at:(tt=at.ownerDocument)?tt.defaultView||tt.parentWindow:window,Y?(tt=a.relatedTarget||a.toElement,Y=Z,tt=tt?qt(tt):null,tt!==null&&(ue=f(tt),Xt=tt.tag,tt!==ue||Xt!==5&&Xt!==27&&Xt!==6)&&(tt=null)):(Y=null,tt=Z),Y!==tt&&(Xt=hm,mt="onMouseLeave",q="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=pm,mt="onPointerLeave",q="onPointerEnter",G="pointer"),ue=Y==null?Ot:Ee(Y),$=tt==null?Ot:Ee(tt),Ot=new Xt(mt,G+"leave",Y,a,at),Ot.target=ue,Ot.relatedTarget=$,mt=null,qt(at)===Z&&(Xt=new Xt(q,G+"enter",tt,a,at),Xt.target=$,Xt.relatedTarget=ue,mt=Xt),ue=mt,Xt=Y&&tt?z(Y,tt,QS):null,Y!==null&&c_(gt,Ot,Y,Xt,!1),tt!==null&&ue!==null&&c_(gt,ue,tt,Xt,!0)))}t:{if(Y=Z?Ee(Z):window,tt=Y.nodeName&&Y.nodeName.toLowerCase(),tt==="select"||tt==="input"&&Y.type==="file")var Gt=Mm;else if(ym(Y))if(Em)Gt=eS;else{Gt=$y;var Te=Jy}else tt=Y.nodeName,!tt||tt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Z&&Xc(Z.elementType)&&(Gt=Mm):Gt=tS;if(Gt&&(Gt=Gt(t,Z))){Sm(gt,Gt,a,at);break t}Te&&Te(t,Y,Z)}switch(Te=Z?Ee(Z):window,t){case"focusin":(ym(Te)||Te.contentEditable==="true")&&(fr=Te,of=Z,Po=null);break;case"focusout":Po=of=fr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Nm(gt,a,at);break;case"selectionchange":if(iS)break;case"keydown":case"keyup":Nm(gt,a,at)}var Wt;if(ef)t:{switch(t){case"compositionstart":var $t="onCompositionStart";break t;case"compositionend":$t="onCompositionEnd";break t;case"compositionupdate":$t="onCompositionUpdate";break t}$t=void 0}else cr?vm(t,a)&&($t="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&($t="onCompositionStart");$t&&(mm&&a.locale!=="ko"&&(cr||$t!=="onCompositionStart"?$t==="onCompositionEnd"&&cr&&(Wt=cm()):(La=at,Kc="value"in La?La.value:La.textContent,cr=!0)),Te=Hu(Z,$t),0<Te.length&&($t=new dm($t,t,null,a,at),gt.push({event:$t,listeners:Te}),Wt?$t.data=Wt:(Wt=xm(a),Wt!==null&&($t.data=Wt)))),(Wt=qy?Wy(t,a):Zy(t,a))&&($t=Hu(Z,"onBeforeInput"),0<$t.length&&(Te=new dm("onBeforeInput","beforeinput",null,a,at),gt.push({event:Te,listeners:$t}),Te.data=Wt)),qS(gt,t,Z,a,at)}l_(gt,n)})}function rl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Hu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Co(t,a),u!=null&&r.unshift(rl(t,u,c)),u=Co(t,n),u!=null&&r.push(rl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function QS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function c_(t,n,a,r,u){for(var c=n._reactName,_=[];a!==null&&a!==r;){var b=a,B=b.alternate,Z=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||Z===null||(B=Z,u?(Z=Co(a,c),Z!=null&&_.unshift(rl(a,Z,B))):u||(Z=Co(a,c),Z!=null&&_.push(rl(a,Z,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var JS=/\r\n?/g,$S=/\u0000|\uFFFD/g;function f_(t){return(typeof t=="string"?t:""+t).replace(JS,`
`).replace($S,"")}function h_(t,n){return n=f_(n),f_(t)===n}function Be(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||or(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&or(t,""+r);else return;break;case"className":Ll(t,"class",r);break;case"tabIndex":Ll(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ll(t,a,r);break;case"style":om(t,r,c);return;case"data":if(n!=="object"){Ll(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ol(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ol(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Hi);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ol(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Ul(t,"popover",r);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ul(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=vy.get(a)||a,Ul(t,a,r);else return}Ne=!0}function jh(t,n,a,r,u,c){switch(a){case"style":om(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")or(t,r);else if(typeof r=="number"||typeof r=="bigint")or(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Hi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Pt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}Ne=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ul(t,a,r)}return}Ne=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,c,_,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),r&&Be(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var b=c=_=u=null,B=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var at=a[r];if(at!=null)switch(r){case"name":u=at;break;case"type":_=at;break;case"checked":B=at;break;case"defaultChecked":Z=at;break;case"value":c=at;break;case"defaultValue":b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Be(t,n,r,at,a,null)}}im(t,c,b,B,Z,_,u,!1);return;case"select":Me("invalid",t),r=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":c=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:Be(t,n,u,b,a,null)}n=c,a=_,t.multiple=!!r,n!=null?rr(t,!!r,n,!1):a!=null&&rr(t,!!r,a,!0);return;case"textarea":Me("invalid",t),c=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":u=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Be(t,n,_,b,a,null)}sm(t,r,u,c);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,n,B,r,a,null)}return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<sl.length;r++)Me(sl[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,Z,r,a,null)}return;default:if(Xc(n)){for(at in a)a.hasOwnProperty(at)&&(r=a[at],r!==void 0&&jh(t,n,at,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Be(t,n,b,r,a,null))}var tM={};function eM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,b=null,B=null,Z=null,at=null;for(tt in a){var gt=a[tt];if(a.hasOwnProperty(tt)&&gt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":B=gt;default:r.hasOwnProperty(tt)||Be(t,n,tt,null,r,gt)}}for(var Y in r){var tt=r[Y];if(gt=a[Y],r.hasOwnProperty(Y)&&(tt!=null||gt!=null))switch(Y){case"type":tt!==gt&&(Ne=!0),c=tt;break;case"name":tt!==gt&&(Ne=!0),u=tt;break;case"checked":tt!==gt&&(Ne=!0),Z=tt;break;case"defaultChecked":tt!==gt&&(Ne=!0),at=tt;break;case"value":tt!==gt&&(Ne=!0),_=tt;break;case"defaultValue":tt!==gt&&(Ne=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==gt&&Be(t,n,Y,tt,r,gt)}}kc(t,_,b,B,Z,at,c,u);return;case"select":tt=_=b=Y=null;for(c in a)if(B=a[c],a.hasOwnProperty(c)&&B!=null)switch(c){case"value":break;case"multiple":tt=B;default:r.hasOwnProperty(c)||Be(t,n,c,null,r,B)}for(u in r)if(c=r[u],B=a[u],r.hasOwnProperty(u)&&(c!=null||B!=null))switch(u){case"value":c!==B&&(Ne=!0),Y=c;break;case"defaultValue":c!==B&&(Ne=!0),b=c;break;case"multiple":c!==B&&(Ne=!0),_=c;default:c!==B&&Be(t,n,u,c,r,B)}n=b,a=_,r=tt,Y!=null?rr(t,!!a,Y,!1):!!r!=!!a&&(n!=null?rr(t,!!a,n,!0):rr(t,!!a,a?[]:"",!1));return;case"textarea":tt=Y=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Be(t,n,b,null,r,u)}for(_ in r)if(u=r[_],c=a[_],r.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(Ne=!0),Y=u;break;case"defaultValue":u!==c&&(Ne=!0),tt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Be(t,n,_,u,r,c)}am(t,Y,tt);return;case"option":for(var Ot in a)if(Y=a[Ot],a.hasOwnProperty(Ot)&&Y!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Be(t,n,Ot,null,r,Y)}for(B in r)if(Y=r[B],tt=a[B],r.hasOwnProperty(B)&&Y!==tt&&(Y!=null||tt!=null))switch(B){case"selected":Y!==tt&&(Ne=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Be(t,n,B,Y,r,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)Y=a[Xt],a.hasOwnProperty(Xt)&&Y!=null&&!r.hasOwnProperty(Xt)&&Be(t,n,Xt,null,r,Y);for(Z in r)if(Y=r[Z],tt=a[Z],r.hasOwnProperty(Z)&&Y!==tt&&(Y!=null||tt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:Be(t,n,Z,Y,r,tt)}return;default:if(Xc(n)){for(var ue in a)Y=a[ue],a.hasOwnProperty(ue)&&Y!==void 0&&!r.hasOwnProperty(ue)&&jh(t,n,ue,void 0,r,Y);for(at in r)Y=r[at],tt=a[at],!r.hasOwnProperty(at)||Y===tt||Y===void 0&&tt===void 0||jh(t,n,at,Y,r,tt);return}}for(var q in a)Y=a[q],a.hasOwnProperty(q)&&Y!=null&&!r.hasOwnProperty(q)&&Be(t,n,q,null,r,Y);for(gt in r)Y=r[gt],tt=a[gt],!r.hasOwnProperty(gt)||Y===tt||Y==null&&tt==null||Be(t,n,gt,Y,r,tt)}function d_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function nM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,_=u.initiatorType,b=u.duration;if(c&&b&&d_(_)){for(_=0,b=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],Z=B.startTime;if(Z>b)break;var at=B.transferSize,gt=B.initiatorType;at&&d_(gt)&&(B=B.responseEnd,_+=at*(B<b?1:(b-Z)/(B-Z)))}if(--r,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xh=null,Yh=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function p_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function m_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function g_(t,n,a,r){return a=ol(a).createElement(t),a[Dt]=r,a[Pt]=n,Un(a,t,n),Ze(a),a}function qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wh=null;function iM(){var t=window.event;return t&&t.type==="popstate"?t===Wh?!1:(Wh=t,!0):(Wh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,aM=typeof clearTimeout=="function"?clearTimeout:void 0,__=typeof Promise=="function"?Promise:void 0,v_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,sM=typeof queueMicrotask=="function"?queueMicrotask:typeof __<"u"?function(t){return __.resolve(null).then(t).catch(rM)}:Zh;function rM(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function x_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var c=a.firstChild;c;){var _=c.nextSibling,b=c.nodeName;c[Xe]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&id(t.ownerDocument.body);a=u}while(a);jr(n)}function y_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function S_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function M_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function oM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return oM(n,a,t)}function lM(t){return t.documentElement.clientHeight}function uM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function cM(t,n,a,r,u,c,_,b,B){var Z=n.nodeType===9?n:n.ownerDocument;try{var at=Z.startViewTransition({update:function(){var Y=Z.defaultView,tt=Y.navigation&&Y.navigation.transition,Ot=Z.fonts.status;r();var Xt=[];if(Ot==="loaded"&&(lM(Z),Z.fonts.status==="loading"&&Xt.push(Z.fonts.ready)),Ot=Xt.length,t!==null)for(var ue=t.suspenseyImages,q=0,G=0;G<ue.length;G++){var $=ue[G];if(!$.complete){var mt=$.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Y.innerHeight&&mt.left<Y.innerWidth){if(q+=k_($),q>ku){Xt.length=Ot;break}$=new Promise(uM.bind($)),Xt.push($)}}}if(0<Xt.length)return Y=Promise.race([Promise.all(Xt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(u,u),(tt?Promise.allSettled([tt.finished,Y]):Y).then(c,c);if(u(),tt)return tt.finished.then(c,c);c()},types:a});Z.__reactViewTransition=at;var gt=[];return at.ready.then(function(){for(var Y=Z.documentElement.getAnimations({subtree:!0}),tt=0;tt<Y.length;tt++){var Ot=Y[tt],Xt=Ot.effect,ue=Xt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){gt.push(Ot),Ot=Xt.getKeyframes();for(var q=ue=void 0,G=!0,$=0;$<Ot.length;$++){var mt=Ot[$],Gt=mt.width;if(ue===void 0)ue=Gt;else if(ue!==Gt){G=!1;break}if(Gt=mt.height,q===void 0)q=Gt;else if(q!==Gt){G=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}G&&ue!==void 0&&q!==void 0&&(Xt.setKeyframes(Ot),G=getComputedStyle(Xt.target,Xt.pseudoElement),G.width!==ue||G.height!==q)&&(G=Ot[0],G.width=ue,G.height=q,G=Ot[Ot.length-1],G.width=ue,G.height=q,Xt.setKeyframes(Ot))}}_()},function(Y){Z.__reactViewTransition===at&&(Z.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&B(Y)}finally{r(),u(),_()}}),at.finished.finally(function(){for(var Y=0;Y<gt.length;Y++)gt[Y].cancel();Z.__reactViewTransition===at&&(Z.__reactViewTransition=null),b()}),at}catch{return r(),u(),_(),null}}function Hs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Hs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Hs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},Hs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function E_(t){return{name:t,group:new Hs("group",t),imagePair:new Hs("image-pair",t),old:new Hs("old",t),new:new Hs("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(T_(c,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Ir(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),m(this._fragmentFiber.child,!1,fM,t,b,r)}this._eventListeners=c}};function fM(t,n,a,r){return y(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=T_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Ir(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,hM,t,a,u),r.splice(n,1),c!==null&&c()}};function hM(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Ir(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function b_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function T_(t,n,a,r){if(t.length===0)return-1;r=b_(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&b_(c.optionsOrUseCapture)===r)return u}return-1}ci.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){m(this._fragmentFiber.child,!0,A_,t,void 0,void 0)};function A_(t,n){return t.tag===6?!1:(t=y(t),bM(t,n))}ci.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!A_(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=ol(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,dM,t,void 0,void 0))};function dM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,pM,t,void 0,void 0)};function pM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,mM,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var r=Ni[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ni[n++]=r}Ni.length=n}};function mM(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ni=[],Jh=!1;function gM(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,TM(function(){Jh=!1;var r=Ni;Ni=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,_M,t,void 0,void 0),t};function _M(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vM(t,n,a,r,u){var c=qt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=z(a,c,H),n===null?n=!1:(m(n,!0,L,c,a),c=g,g=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=z(r,c,H),n===null?n=!1:(m(n,!0,D,c,r),c=g,U=g=null,n=c!==null)),n):!1}function C_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),C_(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=y(u),C_(u,a)):y(u).scrollIntoView(t),r+=a?-1:1}};function xM(t,n){return t=y(t),R_(t,n),!1}function R_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function w_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,b=0;b<Ni.length;b++){var B=Ni[b];(B.fragmentInstance!==n||B.observer!==c||B.instance!==t)&&(Ni[_++]=B)}Ni.length=_,c.observe(t)}),R_(t,n))}function yM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?gM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),ye(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function SM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Xe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function MM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function D_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function EM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function N_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function U_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function bM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function TM(t){v_(function(){v_(function(n){return t(n)})})}function L_(t,n,a){switch(n=ol(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function O_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Be(t,n,r,null,tM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Hi&&(t.onclick=null),ye(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ye(t)}var Mi=new Map,P_=new Set;function ll(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=bt.d;bt.d={f:AM,r:CM,D:RM,C:wM,L:DM,m:NM,X:LM,S:UM,M:OM};function AM(){var t=va.f(),n=Ou();return t||n}function CM(t){var n=Qe(t);n!==null&&n.tag===5&&n.type==="form"?Bg(n):va.r(t)}var Fr=typeof document>"u"?null:document;function z_(t,n,a){var r=Fr;if(r&&typeof n=="string"&&n){var u=pi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),P_.has(u)||(P_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Un(n,"link",t),Ze(n),r.head.appendChild(n)))}}function RM(t){va.D(t),z_("dns-prefetch",t,null)}function wM(t,n){va.C(t,n),z_("preconnect",t,n)}function DM(t,n,a){va.L(t,n,a);var r=Fr;if(r&&t&&n){var u='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pi(a.imageSizes)+'"]')):u+='[href="'+pi(t)+'"]';var c=u;switch(n){case"style":c=Hr(t);break;case"script":c=Gr(t)}if(!(Mi.has(c)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(ul(c))||n==="script"&&r.querySelector(cl(c))))){var _=r.createElement("link");Un(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){zn(_)}),Ze(_),r.head.appendChild(_)}}}function NM(t,n){va.m(t,n);var a=Fr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pi(r)+'"][href="'+pi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Gr(t)}if(!Mi.has(c)&&(t=P({rel:"modulepreload",href:t},n),Mi.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(cl(c)))return}r=a.createElement("link"),Un(r,"link",t),Ze(r),a.head.appendChild(r)}}}function UM(t,n,a){va.S(t,n,a);var r=Fr;if(r&&t){var u=Sn(r).hoistableStyles,c=Hr(t);n=n||"default";var _=u.get(c);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(ul(c)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(c))&&ad(t,a);var B=_=r.createElement("link");Ze(B),Un(B,"link",t),B._p=new Promise(function(Z,at){B.onload=Z,B.onerror=at}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Gu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(c,_)}}}function LM(t,n){va.X(t,n);var a=Fr;if(a&&t){var r=Sn(a).hoistableScripts,u=Gr(t),c=r.get(u);c||(c=a.querySelector(cl(u)),c||(t=P({src:t,async:!0},n),(n=Mi.get(u))&&sd(t,n),c=a.createElement("script"),Ze(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function OM(t,n){va.M(t,n);var a=Fr;if(a&&t){var r=Sn(a).hoistableScripts,u=Gr(t),c=r.get(u);c||(c=a.querySelector(cl(u)),c||(t=P({src:t,async:!0,type:"module"},n),(n=Mi.get(u))&&sd(t,n),c=a.createElement("script"),Ze(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function B_(t,n,a,r){var u=(u=O.current)?ll(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hr(a.href),n=Sn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Hr(a.href);var c=Sn(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(ul(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Mi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,c)),PM(u,t,c,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gr(a),n=Sn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Hr(t){return'href="'+pi(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function I_(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function PM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=zn.bind(null,n),Un(n,"link",a),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Gr(t){return'[src="'+pi(t)+'"]'}function cl(t){return"script[async]"+t}function F_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(r)return n.instance=r,Ze(r),r;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Un(r,"style",u),Gu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Hr(a.href);var c=t.querySelector(ul(u));if(c)return n.state.loading|=4,n.instance=c,Ze(c),c;r=I_(a),(u=Mi.get(u))&&ad(r,u),c=(t.ownerDocument||t).createElement("link"),Ze(c);var _=c;return _._p=new Promise(function(b,B){_.onload=b,_.onerror=B}),Un(c,"link",r),n.state.loading|=4,Gu(c,a.precedence,t),n.instance=c;case"script":return c=Gr(a.src),(u=t.querySelector(cl(c)))?(n.instance=u,Ze(u),u):(r=a,(u=Mi.get(c))&&(r=P({},a),sd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ze(u),Un(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Gu(r,a.precedence,t));return n.instance}function Gu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)c=b;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Vu=null;function H_(t,n,a){if(Vu===null){var r=new Map,u=Vu=new Map;u.set(a,r)}else u=Vu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Xe]||c[Dt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(c):r.set(_,[c])}}return r}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function G_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function V_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function k_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function j_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=k_(n),t.suspenseyImages.push(n)),t=FM.bind(t),n.decode().then(t,t))}function BM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Hr(r.href),c=n.querySelector(ul(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=fl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ze(c);return}c=n.ownerDocument||n,r=I_(r),(u=Mi.get(u))&&ad(r,u),c=c.createElement("link"),Ze(c);var _=c;_._p=new Promise(function(b,B){_.onload=b,_.onerror=B}),Un(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=fl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ku=0;function IM(t,n){return t.stylesheets&&t.count===0&&Xu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&ku===0&&(ku=62500*nM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ku?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function X_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Xu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function fl(){this.count--,X_(this)}function FM(){this.imgCount--,X_(this)}var ju=null;function Xu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(HM,t),ju=null,fl.call(t))}function HM(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var r=a.get(null);else{a=new Map,ju.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||r,c===r&&a.set(null,u),a.set(_,u),this.count++,r=fl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Vr={$$typeof:ct,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function GM(t,n,a,r,u,c,_,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ao(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ao(0),this.hiddenUpdates=Ao(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function Y_(t,n,a,r,u,c,_,b,B,Z,at,gt){return t=new GM(t,n,a,_,B,Z,at,gt,b),n=1,c===!0&&(n|=24),c=Zn(3,null,null,n),t.current=c,c.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Tf(c),t}function q_(t){return t?(t=pr,t):pr}function W_(t,n,a,r,u,c){u=q_(u),r.context===null?r.context=u:r.pendingContext=u,r=Ga(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Va(t,r,n),a!==null&&($n(a,t,n),Vo(a,t,n))}function Z_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){Z_(t,n),(t=t.alternate)&&Z_(t,n)}function K_(t){if(t.tag===13||t.tag===31){var n=Es(t,67108864);n!==null&&$n(n,t,67108864),od(t,67108864)}}function Q_(t){if(t.tag===13||t.tag===31){var n=ui();n=ot(n);var a=Es(t,n);a!==null&&$n(a,t,n),od(t,n)}}var kr=!0;function VM(t,n,a,r){var u=Ct.T;Ct.T=null;var c=bt.p;try{bt.p=2,ld(t,n,a,r)}finally{bt.p=c,Ct.T=u}}function kM(t,n,a,r){var u=Ct.T;Ct.T=null;var c=bt.p;try{bt.p=8,ld(t,n,a,r)}finally{bt.p=c,Ct.T=u}}function ld(t,n,a,r){if(kr){var u=ud(r);if(u===null)kh(t,n,r,Yu,a),$_(t,r);else if(XM(u,t,n,a,r))r.stopPropagation();else if($_(t,r),n&4&&-1<jM.indexOf(t)){for(;u!==null;){var c=Qe(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Fi(c.pendingLanes);if(_!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var B=1<<31-Pn(_);b.entanglements[1]|=B,_&=~B}Ki(c),(Le&6)===0&&(Nu=k()+500,al(0))}}break;case 31:case 13:b=Es(c,2),b!==null&&$n(b,c,2),Ou(),od(c,2)}if(c=ud(r),c===null&&kh(t,n,r,Yu,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else kh(t,n,r,null,a)}}function ud(t){return t=qc(t),cd(t)}var Yu=null;function cd(t){if(Yu=null,t=qt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Yu=t,null}function J_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bt()){case dt:return 2;case xt:return 8;case It:case Ft:return 32;case se:return 268435456;default:return 32}default:return 32}}var fd=!1,ts=null,es=null,ns=null,hl=new Map,dl=new Map,is=[],jM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $_(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(n.pointerId)}}function pl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Qe(n),n!==null&&K_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function XM(t,n,a,r,u){switch(n){case"focusin":return ts=pl(ts,t,n,a,r,u),!0;case"dragenter":return es=pl(es,t,n,a,r,u),!0;case"mouseover":return ns=pl(ns,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return hl.set(c,pl(hl.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,dl.set(c,pl(dl.get(c)||null,t,n,a,r,u)),!0}return!1}function tv(t){var n=qt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){Q_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){Q_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ud(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Yc=r,a.target.dispatchEvent(r),Yc=null}else return n=Qe(a),n!==null&&K_(n),t.blockedOn=a,!1;n.shift()}return!0}function ev(t,n,a){qu(t)&&a.delete(n)}function YM(){fd=!1,ts!==null&&qu(ts)&&(ts=null),es!==null&&qu(es)&&(es=null),ns!==null&&qu(ns)&&(ns=null),hl.forEach(ev),dl.forEach(ev)}function Wu(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,YM)))}var Zu=null;function nv(t){Zu!==t&&(Zu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Zu===t&&(Zu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(cd(r||a)===null)continue;break}var c=Qe(a);c!==null&&(t.splice(n,3),n-=3,Yf(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function jr(t){function n(B){return Wu(B,t)}ts!==null&&Wu(ts,t),es!==null&&Wu(es,t),ns!==null&&Wu(ns,t),hl.forEach(n),dl.forEach(n);for(var a=0;a<is.length;a++){var r=is[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)tv(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],_=u[Pt]||null;if(typeof c=="function")_||nv(a);else if(_){var b=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[Pt]||null)b=_.formAction;else if(cd(u)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),nv(a)}}}function iv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function hd(t){this._internalRoot=t}Ku.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ui();W_(a,r,t,n,null,null)},Ku.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;W_(t.current,2,null,t,null,null),Ou(),n[Jt]=null}};function Ku(t){this._internalRoot=t}Ku.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&tv(t)}};var av=e.version;if(av!=="19.3.1")throw Error(s(527,av,"19.3.1"));bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=x(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var qM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qu.isDisabled&&Qu.supportsFiber)try{Ae=Qu.inject(qM),We=Qu}catch{}}return gl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=qg,c=Wg,_=Zg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=Y_(t,1,!1,null,null,a,r,null,u,c,_,iv),t[Jt]=n.current,Vh(t),new hd(n)},gl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=qg,_=Wg,b=Zg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=Y_(t,1,!0,n,a??null,r,u,B,c,_,b,iv),n.context=q_(null),a=n.current,r=ui(),r=ot(r),u=Ga(r),u.callback=null,Va(a,u,r),a=r,n.current.lanes=a,ys(n,a),Ki(n),t[Jt]=n.current,Vh(t),new Ku(n)},gl.version="19.3.1",gl}var pv;function iE(){if(pv)return md.exports;pv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=nE(),md.exports}var aE=iE();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Rx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=fe.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:h,...d},p)=>fe.createElement("svg",{ref:p,...rE,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Rx("lucide",l),...d},[...h.map(([x,v])=>fe.createElement(x,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ni=(o,e)=>{const i=fe.forwardRef(({className:s,...l},f)=>fe.createElement(oE,{ref:f,iconNode:e,className:Rx(`lucide-${sE(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=ni("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=ni("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=ni("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=ni("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=ni("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=ni("Feather",[["path",{d:"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z",key:"18jl4k"}],["path",{d:"M16 8 2 22",key:"vp34q"}],["path",{d:"M17.5 15H9",key:"1oz8nu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=ni("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=ni("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=ni("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=ni("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=ni("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=ni("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=ni("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=ni("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),tr={tenang:{label:"Tenang",kanji:"静",romaji:"Shizuka",color:"#4A6B5D"},rindu:{label:"Rindu",kanji:"懐",romaji:"Natsukashii",color:"#8C6239"},harapan:{label:"Harapan",kanji:"望",romaji:"Nozomi",color:"#C84B31"},melankolis:{label:"Sendu",kanji:"哀",romaji:"Aware",color:"#4E5D78"},syukur:{label:"Syukur",kanji:"謝",romaji:"Kansha",color:"#A3483A"}},ps=[{id:"kuroshio",name:"Kepulauan Kuroshio",japaneseName:"黒潮諸島",romaji:"Kuroshio Shoto",subtitle:"Pelabuhan Lentera & Kuil Pasang Surut",description:"Gugusan pulau vulkanik di timur jauh yang diselimuti kabut laut hangat. Tempat para pelancong menuliskan janji di atas kayu cedar sebelum berlayar.",climate:"Maritim Hangat & Berkabut",accentColor:"#C84B31",landTint:"#D7CEB8",center:{lat:28,lng:134},landmarks:[{name:"Pelabuhan Akatsuki",japanese:"暁港",lat:33,lng:138},{name:"Kuil Tebing Suisen",japanese:"水仙社",lat:22,lng:126},{name:"Mercusuar Kiri",japanese:"霧灯台",lat:38,lng:146}]},{id:"kirimine",name:"Dataran Tinggi Kirimine",japaneseName:"霧峰高原",romaji:"Kirimine Kogen",subtitle:"Puncak Cedar & Lembah Kabut Abadi",description:"Pegunungan tua dengan jembatan batu berlumut dan biara sunyi. Setiap suara langkah di sini terasa seperti gema masa lalu.",climate:"Sejuk Pegunungan",accentColor:"#4A6B5D",landTint:"#CBD1BF",center:{lat:44,lng:20},landmarks:[{name:"Biara Hakuun",japanese:"白雲寺",lat:48,lng:14},{name:"Jembatan Renge",japanese:"蓮華橋",lat:39,lng:28},{name:"Puncak Kaze",japanese:"風岳",lat:52,lng:35}]},{id:"midori",name:"Lembah Zamrud Midori",japaneseName:"翠盆地",romaji:"Midori Bonchi",subtitle:"Delta Sungai, Hutan Bambu & Pasar Apung",description:"Lembah subur yang dibelah sungai-sungai jernih. Penduduknya terbiasa menghanyutkan lentera kertas berisi doa dan kisah harian.",climate:"Tropis Lembap & Hijau",accentColor:"#3E6B48",landTint:"#C8D3BA",center:{lat:2,lng:86},landmarks:[{name:"Hutan Bambu Sasa",japanese:"笹林",lat:8,lng:92},{name:"Delta Hotaru",japanese:"蛍川",lat:-4,lng:80},{name:"Taman Teratai",japanese:"蓮池",lat:14,lng:76}]},{id:"shirasabaku",name:"Gurun Pasir Putih Shirahama",japaneseName:"白砂漠",romaji:"Shirasabaku",subtitle:"Bukit Pasir Pucat & Oasis Bintang",description:"Hamparan pasir mineral seputih garam yang memantulkan cahaya bulan. Para pengembara singgah di oasis untuk bertukar kisah hidup.",climate:"Kering & Langit Bening",accentColor:"#A67541",landTint:"#E3D5B8",center:{lat:12,lng:18},landmarks:[{name:"Oasis Tsukimi",japanese:"月見泉",lat:16,lng:22},{name:"Gerbang Angin",japanese:"風門",lat:6,lng:8},{name:"Menara Garam",japanese:"塩塔",lat:20,lng:32}]},{id:"shiten",name:"Pesisir Titik Balik Shiten",japaneseName:"至点海岸",romaji:"Shiten Kaigan",subtitle:"Kota Tebing Barat & Perpustakaan Tenggelam",description:"Garis pantai panjang menghadap samudra barat tempat matahari terbenam paling lambat. Tempat orang-orang merenungi pergantian babak hidup.",climate:"Angin Pesisir & Senja Panjang",accentColor:"#5B6C8F",landTint:"#D2CFC6",center:{lat:14,lng:-88},landmarks:[{name:"Perpustakaan Umi",japanese:"海図書館",lat:22,lng:-94},{name:"Tanjung Yuugure",japanese:"夕暮岬",lat:4,lng:-82},{name:"Kota Kertas",japanese:"紙町",lat:-12,lng:-72}]},{id:"hyokan",name:"Mahkota Es Hyokan",japaneseName:"氷冠",romaji:"Hyokan",subtitle:"Tundra Aurora & Observatorium Sunyi",description:"Wilayah paling utara di mana waktu terasa melambat. Di bawah tirai cahaya aurora, catatan-catatan paling jujur sering kali dituliskan.",climate:"Kutub Sunyi & Aurora",accentColor:"#5E7C8A",landTint:"#DCE2E5",center:{lat:68,lng:-35},landmarks:[{name:"Observatorium Hokuto",japanese:"北斗台",lat:72,lng:-42},{name:"Fjord Kori",japanese:"氷峡",lat:64,lng:-18}]},{id:"shinen",name:"Atol Samudra Shinen",japaneseName:"深淵環礁",romaji:"Shinen Kansho",subtitle:"Laguna Bioluminesensi di Selatan",description:"Cincin karang terpencil di belahan selatan. Air lautnya berpendar biru redup saat malam, seakan menyimpan ingatan dunia.",climate:"Samudra Selatan Tenang",accentColor:"#3E6E75",landTint:"#CFD9D5",center:{lat:-36,lng:142},landmarks:[{name:"Laguna Hoshi",japanese:"星礁",lat:-34,lng:146},{name:"Dermaga Sunyi",japanese:"静桟橋",lat:-42,lng:128}]}],gv={id:"osumikai",name:"Samudra Tinta Osumi",japaneseName:"大墨海",romaji:"Osumi-kai",subtitle:"Perairan Terbuka Antara Benua",description:"Hamparan samudra luas tempat kapal-kapal pembawa cerita berlayar di antara wilayah-wilayah Sanctum.",climate:"Arus Laut Dalam",accentColor:"#4A5D6E",landTint:"#E5DEC9",center:{lat:0,lng:0},landmarks:[]};function Oc(o){const e=o.lat>=0?"N":"S",i=o.lng>=0?"E":"W";return`${Math.abs(o.lat).toFixed(2)}°${e} · ${Math.abs(o.lng).toFixed(2)}°${i}`}function Gp(o){const e=Math.floor((90-o.lat)/30),i=Math.floor((o.lng+180)/30),l=["壱","弐","参","四","五","六"][Math.max(0,Math.min(5,e))],f=String(Math.max(1,Math.min(12,i+1))).padStart(2,"0");return`区画 ${l}-${f}`}const _E=({stories:o,selectedStoryId:e,isOpen:i,onToggle:s,onSelectStory:l,onFocusRegion:f})=>{var T;const[h,d]=fe.useState("stories"),[p,x]=fe.useState(""),[v,m]=fe.useState("all"),[S,M]=fe.useState("all"),E=fe.useMemo(()=>{const y=p.trim().toLowerCase();return o.filter(g=>v!=="all"&&g.mood!==v||S!=="all"&&g.regionId!==S?!1:y?g.title.toLowerCase().includes(y)||g.author.toLowerCase().includes(y)||g.regionName.toLowerCase().includes(y)||g.subLocation.toLowerCase().includes(y):!0)},[o,p,v,S]);return i?j.jsxs("aside",{className:"washi-panel fixed left-4 top-20 bottom-20 w-[min(360px,calc(100vw-2rem))] rounded-lg z-20 flex flex-col overflow-hidden",children:[j.jsxs("div",{className:"px-4 pt-4 pb-3 border-b border-[#342C24]/15",children:[j.jsxs("div",{className:"flex items-center justify-between mb-3",children:[j.jsxs("div",{className:"flex items-center gap-2",children:[j.jsx("span",{className:"hanko-seal w-6 h-6 text-[11px]",children:"蔵"}),j.jsxs("div",{children:[j.jsx("h2",{className:"font-mincho text-sm font-semibold text-[#231F1B]",children:"Pustaka Sanctum"}),j.jsxs("p",{className:"text-[10px] text-[#786E62]",children:[o.length," catatan kehidupan tercatat"]})]})]}),j.jsx("button",{onClick:s,className:"p-1.5 rounded hover:bg-[#231F1B]/10 text-[#6C6358] cursor-pointer",title:"Sembunyikan panel",children:j.jsx(uE,{className:"w-4 h-4"})})]}),j.jsxs("div",{className:"grid grid-cols-2 gap-1 p-1 rounded bg-[#E8DFCE]/70 border border-[#342C24]/10 text-xs",children:[j.jsxs("button",{onClick:()=>d("stories"),className:`py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${h==="stories"?"bg-[#FAF6EE] text-[#231F1B] font-medium shadow-xs":"text-[#6C6358] hover:text-[#231F1B]"}`,children:[j.jsx(mv,{className:"w-3.5 h-3.5"}),j.jsxs("span",{children:["Cerita (",E.length,")"]})]}),j.jsxs("button",{onClick:()=>d("regions"),className:`py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${h==="regions"?"bg-[#FAF6EE] text-[#231F1B] font-medium shadow-xs":"text-[#6C6358] hover:text-[#231F1B]"}`,children:[j.jsx(hE,{className:"w-3.5 h-3.5"}),j.jsxs("span",{children:["Wilayah (",ps.length,")"]})]})]})]}),h==="stories"?j.jsxs(j.Fragment,{children:[j.jsxs("div",{className:"px-4 py-3 space-y-2.5 border-b border-[#342C24]/10 bg-[#F4EDE0]/50",children:[j.jsxs("div",{className:"relative",children:[j.jsx(mE,{className:"w-3.5 h-3.5 text-[#786E62] absolute left-2.5 top-1/2 -translate-y-1/2"}),j.jsx("input",{type:"text",value:p,onChange:y=>x(y.target.value),placeholder:"Cari judul, penulis, wilayah...",className:"w-full pl-8 pr-3 py-1.5 text-xs rounded bg-[#FAF6EE] border border-[#342C24]/15 focus:outline-none focus:border-[#C84B31]"})]}),j.jsxs("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-0.5",children:[j.jsx("button",{onClick:()=>m("all"),className:`px-2 py-0.5 rounded text-[11px] shrink-0 border cursor-pointer ${v==="all"?"bg-[#231F1B] text-[#F3EDE0] border-[#231F1B]":"bg-[#FAF6EE] text-[#6C6358] border-[#342C24]/15"}`,children:"Semua"}),Object.keys(tr).map(y=>{const g=tr[y],U=v===y;return j.jsxs("button",{onClick:()=>m(U?"all":y),className:`px-2 py-0.5 rounded text-[11px] shrink-0 border cursor-pointer ${U?"text-white border-transparent":"bg-[#FAF6EE] text-[#6C6358] border-[#342C24]/15"}`,style:U?{backgroundColor:g.color}:void 0,children:[g.kanji," ",g.label]},y)})]}),S!=="all"&&j.jsxs("div",{className:"flex items-center justify-between text-[11px] bg-[#C84B31]/10 text-[#C84B31] px-2.5 py-1 rounded",children:[j.jsxs("span",{children:["Filter:"," ",((T=ps.find(y=>y.id===S))==null?void 0:T.name)??"Samudra"]}),j.jsx("button",{onClick:()=>M("all"),className:"underline cursor-pointer",children:"Reset"})]})]}),j.jsx("div",{className:"flex-1 overflow-y-auto p-3 space-y-2.5",children:E.length===0?j.jsx("div",{className:"text-center py-10 px-4 text-xs text-[#786E62]",children:"Belum ada catatan yang cocok dengan pencarian ini."}):E.map(y=>{const g=tr[y.mood],U=y.id===e;return j.jsxs("button",{onClick:()=>l(y),className:`w-full text-left p-3 rounded-md border transition-all cursor-pointer ${U?"bg-[#FAF6EE] border-[#C84B31] shadow-sm":"bg-[#FAF6EE]/65 border-[#342C24]/12 hover:bg-[#FAF6EE] hover:border-[#342C24]/30"}`,children:[j.jsxs("div",{className:"flex items-start justify-between gap-2 mb-1",children:[j.jsxs("span",{className:"text-[10px] font-medium px-1.5 py-0.5 rounded-xs",style:{color:g.color,backgroundColor:`${g.color}16`},children:[g.kanji," · ",y.regionName]}),j.jsx("span",{className:"hanko-seal w-5 h-5 text-[10px] shrink-0",children:y.authorSeal})]}),j.jsx("h3",{className:"font-mincho text-sm font-semibold text-[#231F1B] leading-snug mb-1",children:y.title}),j.jsx("p",{className:"text-[11px] text-[#6C6358] line-clamp-2 leading-relaxed mb-2",children:y.excerpt}),j.jsxs("div",{className:"flex items-center justify-between text-[10px] text-[#786E62]",children:[j.jsx("span",{className:"font-medium text-[#4A433B]",children:y.author}),j.jsx("span",{className:"font-mono-coord",children:Oc(y.coordinates)})]})]},y.id)})})]}):j.jsx("div",{className:"flex-1 overflow-y-auto p-3 space-y-2.5",children:ps.map(y=>{const g=o.filter(U=>U.regionId===y.id).length;return j.jsxs("div",{className:"p-3 rounded-md bg-[#FAF6EE]/75 border border-[#342C24]/12 space-y-2",children:[j.jsxs("div",{className:"flex items-start justify-between gap-2",children:[j.jsxs("div",{children:[j.jsxs("div",{className:"flex items-center gap-1.5",children:[j.jsx("span",{className:"w-2 h-2 rounded-full shrink-0",style:{backgroundColor:y.accentColor}}),j.jsx("h3",{className:"font-mincho text-sm font-semibold text-[#231F1B]",children:y.name})]}),j.jsxs("p",{className:"text-[11px] text-[#786E62] font-mincho",children:[y.japaneseName," · ",y.romaji]})]}),j.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-[#E8DFCE] text-[#4A433B]",children:[g," kisah"]})]}),j.jsx("p",{className:"text-[11px] text-[#4A433B] leading-relaxed",children:y.description}),j.jsxs("div",{className:"flex items-center justify-between pt-1 border-t border-[#342C24]/10 text-[11px]",children:[j.jsxs("button",{onClick:()=>f(y.center),className:"flex items-center gap-1 text-[#C84B31] hover:underline cursor-pointer font-medium",children:[j.jsx(wc,{className:"w-3 h-3"}),j.jsx("span",{children:"Terbang ke Wilayah"})]}),j.jsx("button",{onClick:()=>{M(y.id),d("stories")},className:"text-[#6C6358] hover:text-[#231F1B] cursor-pointer",children:"Lihat Cerita →"})]})]},y.id)})})]}):j.jsxs("button",{onClick:s,className:"washi-panel fixed left-4 top-20 z-20 px-3 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium text-[#231F1B] hover:bg-[#FAF6EE] transition-colors cursor-pointer",title:"Buka Arsip Dunia",children:[j.jsx(mv,{className:"w-4 h-4 text-[#C84B31]"}),j.jsxs("span",{className:"hidden sm:inline font-mincho",children:["Arsip (",o.length,")"]}),j.jsx(cE,{className:"w-3.5 h-3.5 text-[#786E62]"})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="172",uo={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vE=0,_v=1,xE=2,Nx=1,yE=2,Ta=3,_s=0,qn=1,ei=2,ms=0,co=1,vv=2,xv=3,yv=4,SE=5,Ws=100,ME=101,EE=102,bE=103,TE=104,AE=200,CE=201,RE=202,wE=203,Qd=204,Jd=205,DE=206,NE=207,UE=208,LE=209,OE=210,PE=211,zE=212,BE=213,IE=214,$d=0,tp=1,ep=2,po=3,np=4,ip=5,ap=6,sp=7,Ux=0,FE=1,HE=2,gs=0,GE=1,VE=2,kE=3,Lx=4,jE=5,XE=6,YE=7,Ox=300,mo=301,go=302,rp=303,op=304,Pc=306,lp=1e3,Js=1001,up=1002,Bi=1003,qE=1004,Ju=1005,$i=1006,xd=1007,$s=1008,wa=1009,Px=1010,zx=1011,bl=1012,kp=1013,er=1014,Aa=1015,Al=1016,jp=1017,Xp=1018,_o=1020,Bx=35902,Ix=1021,Fx=1022,zi=1023,Hx=1024,Gx=1025,fo=1026,vo=1027,Vx=1028,Yp=1029,kx=1030,qp=1031,Wp=1033,Mc=33776,Ec=33777,bc=33778,Tc=33779,cp=35840,fp=35841,hp=35842,dp=35843,pp=36196,mp=37492,gp=37496,_p=37808,vp=37809,xp=37810,yp=37811,Sp=37812,Mp=37813,Ep=37814,bp=37815,Tp=37816,Ap=37817,Cp=37818,Rp=37819,wp=37820,Dp=37821,Ac=36492,Np=36494,Up=36495,jx=36283,Lp=36284,Op=36285,Pp=36286,WE=3200,ZE=3201,Xx=0,KE=1,hs="",di="srgb",xo="srgb-linear",Dc="linear",He="srgb",Xr=7680,Sv=519,QE=512,JE=513,$E=514,Yx=515,tb=516,eb=517,nb=518,ib=519,Mv=35044,Ev="300 es",Ca=2e3,Nc=2001;class ar{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bv=1234567;const Ml=Math.PI/180,Tl=180/Math.PI;function So(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function ve(o,e,i){return Math.max(e,Math.min(i,o))}function Zp(o,e){return(o%e+e)%e}function ab(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function sb(o,e,i){return o!==e?(i-o)/(e-o):0}function El(o,e,i){return(1-i)*o+i*e}function rb(o,e,i,s){return El(o,e,1-Math.exp(-i*s))}function ob(o,e=1){return e-Math.abs(Zp(o,e*2)-e)}function lb(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function ub(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function cb(o,e){return o+Math.floor(Math.random()*(e-o+1))}function fb(o,e){return o+Math.random()*(e-o)}function hb(o){return o*(.5-Math.random())}function db(o){o!==void 0&&(bv=o);let e=bv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pb(o){return o*Ml}function mb(o){return o*Tl}function gb(o){return(o&o-1)===0&&o!==0}function _b(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function vb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function xb(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),x=f((e+s)/2),v=h((e+s)/2),m=f((e-s)/2),S=h((e-s)/2),M=f((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*S,d*x);break;case"YZY":o.set(p*S,d*v,p*m,d*x);break;case"ZXZ":o.set(p*m,p*S,d*v,d*x);break;case"XZX":o.set(d*v,p*E,p*M,d*x);break;case"YXY":o.set(p*M,d*v,p*E,d*x);break;case"ZYZ":o.set(p*E,p*M,d*v,d*x);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function so(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const qx={DEG2RAD:Ml,RAD2DEG:Tl,generateUUID:So,clamp:ve,euclideanModulo:Zp,mapLinear:ab,inverseLerp:sb,lerp:El,damp:rb,pingpong:ob,smoothstep:lb,smootherstep:ub,randInt:cb,randFloat:fb,randFloatSpread:hb,seededRandom:db,degToRad:pb,radToDeg:mb,isPowerOfTwo:gb,ceilPowerOfTwo:_b,floorPowerOfTwo:vb,setQuaternionFromProperEuler:xb,normalize:Xn,denormalize:so};class re{constructor(e=0,i=0){re.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ve(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ve(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(e,i,s,l,f,h,d,p,x){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,x)}set(e,i,s,l,f,h,d,p,x){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],x=s[1],v=s[4],m=s[7],S=s[2],M=s[5],E=s[8],T=l[0],y=l[3],g=l[6],U=l[1],L=l[4],D=l[7],H=l[2],z=l[5],P=l[8];return f[0]=h*T+d*U+p*H,f[3]=h*y+d*L+p*z,f[6]=h*g+d*D+p*P,f[1]=x*T+v*U+m*H,f[4]=x*y+v*L+m*z,f[7]=x*g+v*D+m*P,f[2]=S*T+M*U+E*H,f[5]=S*y+M*L+E*z,f[8]=S*g+M*D+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],x=e[7],v=e[8];return i*h*v-i*d*x-s*f*v+s*d*p+l*f*x-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],x=e[7],v=e[8],m=v*h-d*x,S=d*p-v*f,M=x*f-h*p,E=i*m+s*S+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=m*T,e[1]=(l*x-v*s)*T,e[2]=(d*s-l*h)*T,e[3]=S*T,e[4]=(v*i-l*p)*T,e[5]=(l*f-d*i)*T,e[6]=M*T,e[7]=(s*p-x*i)*T,e[8]=(h*i-s*f)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),x=Math.sin(f);return this.set(s*p,s*x,-s*(p*h+x*d)+h+e,-l*x,l*p,-l*(-x*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(yd.makeScale(e,i)),this}rotate(e){return this.premultiply(yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yd=new ce;function Wx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Uc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function yb(){const o=Uc("canvas");return o.style.display="block",o}const Tv={};function ro(o){o in Tv||(Tv[o]=!0,console.warn(o))}function Sb(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function Mb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Eb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Av=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cv=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bb(){const o={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===hs?Dc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[xo]:{primaries:e,whitePoint:s,transfer:Dc,toXYZ:Av,fromXYZ:Cv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:s,transfer:He,toXYZ:Av,fromXYZ:Cv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),o}const Ue=bb();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Yr;class Tb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yr===void 0&&(Yr=Uc("canvas")),Yr.width=e.width,Yr.height=e.height;const s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Uc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ab=0;class Zx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Sd(l[h].image)):f.push(Sd(l[h]))}else f=Sd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Sd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Tb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cb=0;class Wn extends ar{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Js,l=Js,f=$i,h=$s,d=zi,p=wa,x=Wn.DEFAULT_ANISOTROPY,v=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=So(),this.name="",this.source=new Zx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=x,this.format=d,this.internalFormat=null,this.type=p,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ox)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Ox;Wn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,x=p[0],v=p[4],m=p[8],S=p[1],M=p[5],E=p[9],T=p[2],y=p[6],g=p[10];if(Math.abs(v-S)<.01&&Math.abs(m-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+T)<.1&&Math.abs(E+y)<.1&&Math.abs(x+M+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(x+1)/2,D=(M+1)/2,H=(g+1)/2,z=(v+S)/4,P=(m+T)/4,F=(E+y)/4;return L>D&&L>H?L<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(L),l=z/s,f=P/s):D>H?D<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(D),s=z/l,f=F/l):H<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(H),s=P/f,l=F/f),this.set(s,l,f,i),this}let U=Math.sqrt((y-E)*(y-E)+(m-T)*(m-T)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(y-E)/U,this.y=(m-T)/U,this.z=(S-v)/U,this.w=Math.acos((x+M+g-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this.w=ve(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this.w=ve(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ve(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rb extends ar{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new Zx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Rb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Kx extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wb extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ir{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],x=s[l+1],v=s[l+2],m=s[l+3];const S=f[h+0],M=f[h+1],E=f[h+2],T=f[h+3];if(d===0){e[i+0]=p,e[i+1]=x,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=E,e[i+3]=T;return}if(m!==T||p!==S||x!==M||v!==E){let y=1-d;const g=p*S+x*M+v*E+m*T,U=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){const H=Math.sqrt(L),z=Math.atan2(H,g*U);y=Math.sin(y*z)/H,d=Math.sin(d*z)/H}const D=d*U;if(p=p*y+S*D,x=x*y+M*D,v=v*y+E*D,m=m*y+T*D,y===1-d){const H=1/Math.sqrt(p*p+x*x+v*v+m*m);p*=H,x*=H,v*=H,m*=H}}e[i]=p,e[i+1]=x,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],x=s[l+2],v=s[l+3],m=f[h],S=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*m+p*M-x*S,e[i+1]=p*E+v*S+x*m-d*M,e[i+2]=x*E+v*M+d*S-p*m,e[i+3]=v*E-d*m-p*S-x*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,x=d(s/2),v=d(l/2),m=d(f/2),S=p(s/2),M=p(l/2),E=p(f/2);switch(h){case"XYZ":this._x=S*v*m+x*M*E,this._y=x*M*m-S*v*E,this._z=x*v*E+S*M*m,this._w=x*v*m-S*M*E;break;case"YXZ":this._x=S*v*m+x*M*E,this._y=x*M*m-S*v*E,this._z=x*v*E-S*M*m,this._w=x*v*m+S*M*E;break;case"ZXY":this._x=S*v*m-x*M*E,this._y=x*M*m+S*v*E,this._z=x*v*E+S*M*m,this._w=x*v*m-S*M*E;break;case"ZYX":this._x=S*v*m-x*M*E,this._y=x*M*m+S*v*E,this._z=x*v*E-S*M*m,this._w=x*v*m+S*M*E;break;case"YZX":this._x=S*v*m+x*M*E,this._y=x*M*m+S*v*E,this._z=x*v*E-S*M*m,this._w=x*v*m-S*M*E;break;case"XZY":this._x=S*v*m-x*M*E,this._y=x*M*m-S*v*E,this._z=x*v*E+S*M*m,this._w=x*v*m+S*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],x=i[2],v=i[6],m=i[10],S=s+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-x)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+x)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-x)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+x)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,x=i._z,v=i._w;return this._x=s*v+h*d+l*x-f*p,this._y=l*v+h*p+f*d-s*x,this._z=f*v+h*x+s*p-l*d,this._w=h*v-s*d-l*p-f*x,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const x=Math.sqrt(p),v=Math.atan2(x,d),m=Math.sin((1-i)*v)/x,S=Math.sin(i*v)/x;return this._w=h*m+this._w*S,this._x=s*m+this._x*S,this._y=l*m+this._y*S,this._z=f*m+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class et{constructor(e=0,i=0,s=0){et.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Rv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Rv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,x=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*x+h*m-d*v,this.y=s+p*v+d*x-f*m,this.z=l+p*m+f*v-h*x,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ve(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Md.copy(this).projectOnVector(e),this.sub(Md)}reflect(e){return this.sub(Md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ve(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Md=new et,Rv=new ir;class Cl{constructor(e=new et(1/0,1/0,1/0),i=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ui):Ui.fromBufferAttribute(f,h),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$u.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),$u.copy(s.boundingBox)),$u.applyMatrix4(e.matrixWorld),this.union($u)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_l),tc.subVectors(this.max,_l),qr.subVectors(e.a,_l),Wr.subVectors(e.b,_l),Zr.subVectors(e.c,_l),ss.subVectors(Wr,qr),rs.subVectors(Zr,Wr),Gs.subVectors(qr,Zr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Gs.z,Gs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Gs.z,0,-Gs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Gs.y,Gs.x,0];return!Ed(i,qr,Wr,Zr,tc)||(i=[1,0,0,0,1,0,0,0,1],!Ed(i,qr,Wr,Zr,tc))?!1:(ec.crossVectors(ss,rs),i=[ec.x,ec.y,ec.z],Ed(i,qr,Wr,Zr,tc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xa=[new et,new et,new et,new et,new et,new et,new et,new et],Ui=new et,$u=new Cl,qr=new et,Wr=new et,Zr=new et,ss=new et,rs=new et,Gs=new et,_l=new et,tc=new et,ec=new et,Vs=new et;function Ed(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Vs.fromArray(o,f);const d=l.x*Math.abs(Vs.x)+l.y*Math.abs(Vs.y)+l.z*Math.abs(Vs.z),p=e.dot(Vs),x=i.dot(Vs),v=s.dot(Vs);if(Math.max(-Math.max(p,x,v),Math.min(p,x,v))>d)return!1}return!0}const Db=new Cl,vl=new et,bd=new et;class zc{constructor(e=new et,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Db.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vl.subVectors(e,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vl.copy(e.center).add(bd)),this.expandByPoint(vl.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ya=new et,Td=new et,nc=new et,os=new et,Ad=new et,ic=new et,Cd=new et;class Bc{constructor(e=new et,i=new et(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Td.copy(e).add(i).multiplyScalar(.5),nc.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Td);const f=e.distanceTo(i)*.5,h=-this.direction.dot(nc),d=os.dot(this.direction),p=-os.dot(nc),x=os.lengthSq(),v=Math.abs(1-h*h);let m,S,M,E;if(v>0)if(m=h*p-d,S=h*d-p,E=f*v,m>=0)if(S>=-E)if(S<=E){const T=1/v;m*=T,S*=T,M=m*(m+h*S+2*d)+S*(h*m+S+2*p)+x}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+x;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+x;else S<=-E?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+x):S<=E?(m=0,S=Math.min(Math.max(-f,-p),f),M=S*(S+2*p)+x):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+x);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+x;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Td).addScaledVector(nc,S),M}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const s=ya.dot(this.direction),l=ya.dot(ya)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const x=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return x>=0?(s=(e.min.x-S.x)*x,l=(e.max.x-S.x)*x):(s=(e.max.x-S.x)*x,l=(e.min.x-S.x)*x),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,p=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,p=(e.min.z-S.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,s,l,f){Ad.subVectors(i,e),ic.subVectors(s,e),Cd.crossVectors(Ad,ic);let h=this.direction.dot(Cd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const p=d*this.direction.dot(ic.crossVectors(os,ic));if(p<0)return null;const x=d*this.direction.dot(Ad.cross(os));if(x<0||p+x>h)return null;const v=-d*os.dot(Cd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,i,s,l,f,h,d,p,x,v,m,S,M,E,T,y){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,x,v,m,S,M,E,T,y)}set(e,i,s,l,f,h,d,p,x,v,m,S,M,E,T,y){const g=this.elements;return g[0]=e,g[4]=i,g[8]=s,g[12]=l,g[1]=f,g[5]=h,g[9]=d,g[13]=p,g[2]=x,g[6]=v,g[10]=m,g[14]=S,g[3]=M,g[7]=E,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Kr.setFromMatrixColumn(e,0).length(),f=1/Kr.setFromMatrixColumn(e,1).length(),h=1/Kr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),x=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*m,E=d*v,T=d*m;i[0]=p*v,i[4]=-p*m,i[8]=x,i[1]=M+E*x,i[5]=S-T*x,i[9]=-d*p,i[2]=T-S*x,i[6]=E+M*x,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*m,E=x*v,T=x*m;i[0]=S+T*d,i[4]=E*d-M,i[8]=h*x,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=T+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*m,E=x*v,T=x*m;i[0]=S-T*d,i[4]=-h*m,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=T-S*d,i[2]=-h*x,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*m,E=d*v,T=d*m;i[0]=p*v,i[4]=E*x-M,i[8]=S*x+T,i[1]=p*m,i[5]=T*x+S,i[9]=M*x-E,i[2]=-x,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*x,E=d*p,T=d*x;i[0]=p*v,i[4]=T-S*m,i[8]=E*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-x*v,i[6]=M*m+E,i[10]=S-T*m}else if(e.order==="XZY"){const S=h*p,M=h*x,E=d*p,T=d*x;i[0]=p*v,i[4]=-m,i[8]=x*v,i[1]=S*m+T,i[5]=h*v,i[9]=M*m-E,i[2]=E*m-M,i[6]=d*v,i[10]=T*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nb,e,Ub)}lookAt(e,i,s){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),ls.crossVectors(s,fi),ls.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),ls.crossVectors(s,fi)),ls.normalize(),ac.crossVectors(fi,ls),l[0]=ls.x,l[4]=ac.x,l[8]=fi.x,l[1]=ls.y,l[5]=ac.y,l[9]=fi.y,l[2]=ls.z,l[6]=ac.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],x=s[12],v=s[1],m=s[5],S=s[9],M=s[13],E=s[2],T=s[6],y=s[10],g=s[14],U=s[3],L=s[7],D=s[11],H=s[15],z=l[0],P=l[4],F=l[8],R=l[12],C=l[1],I=l[5],it=l[9],st=l[13],pt=l[2],ct=l[6],X=l[10],rt=l[14],Q=l[3],yt=l[7],St=l[11],Vt=l[15];return f[0]=h*z+d*C+p*pt+x*Q,f[4]=h*P+d*I+p*ct+x*yt,f[8]=h*F+d*it+p*X+x*St,f[12]=h*R+d*st+p*rt+x*Vt,f[1]=v*z+m*C+S*pt+M*Q,f[5]=v*P+m*I+S*ct+M*yt,f[9]=v*F+m*it+S*X+M*St,f[13]=v*R+m*st+S*rt+M*Vt,f[2]=E*z+T*C+y*pt+g*Q,f[6]=E*P+T*I+y*ct+g*yt,f[10]=E*F+T*it+y*X+g*St,f[14]=E*R+T*st+y*rt+g*Vt,f[3]=U*z+L*C+D*pt+H*Q,f[7]=U*P+L*I+D*ct+H*yt,f[11]=U*F+L*it+D*X+H*St,f[15]=U*R+L*st+D*rt+H*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],x=e[13],v=e[2],m=e[6],S=e[10],M=e[14],E=e[3],T=e[7],y=e[11],g=e[15];return E*(+f*p*m-l*x*m-f*d*S+s*x*S+l*d*M-s*p*M)+T*(+i*p*M-i*x*S+f*h*S-l*h*M+l*x*v-f*p*v)+y*(+i*x*m-i*d*M-f*h*m+s*h*M+f*d*v-s*x*v)+g*(-l*d*v-i*p*m+i*d*S+l*h*m-s*h*S+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],x=e[7],v=e[8],m=e[9],S=e[10],M=e[11],E=e[12],T=e[13],y=e[14],g=e[15],U=m*y*x-T*S*x+T*p*M-d*y*M-m*p*g+d*S*g,L=E*S*x-v*y*x-E*p*M+h*y*M+v*p*g-h*S*g,D=v*T*x-E*m*x+E*d*M-h*T*M-v*d*g+h*m*g,H=E*m*p-v*T*p-E*d*S+h*T*S+v*d*y-h*m*y,z=i*U+s*L+l*D+f*H;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/z;return e[0]=U*P,e[1]=(T*S*f-m*y*f-T*l*M+s*y*M+m*l*g-s*S*g)*P,e[2]=(d*y*f-T*p*f+T*l*x-s*y*x-d*l*g+s*p*g)*P,e[3]=(m*p*f-d*S*f-m*l*x+s*S*x+d*l*M-s*p*M)*P,e[4]=L*P,e[5]=(v*y*f-E*S*f+E*l*M-i*y*M-v*l*g+i*S*g)*P,e[6]=(E*p*f-h*y*f-E*l*x+i*y*x+h*l*g-i*p*g)*P,e[7]=(h*S*f-v*p*f+v*l*x-i*S*x-h*l*M+i*p*M)*P,e[8]=D*P,e[9]=(E*m*f-v*T*f-E*s*M+i*T*M+v*s*g-i*m*g)*P,e[10]=(h*T*f-E*d*f+E*s*x-i*T*x-h*s*g+i*d*g)*P,e[11]=(v*d*f-h*m*f-v*s*x+i*m*x+h*s*M-i*d*M)*P,e[12]=H*P,e[13]=(v*T*l-E*m*l+E*s*S-i*T*S-v*s*y+i*m*y)*P,e[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*y-i*d*y)*P,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*S+i*d*S)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,x=f*h,v=f*d;return this.set(x*h+s,x*d-l*p,x*p+l*d,0,x*d+l*p,v*d+s,v*p-l*h,0,x*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,x=f+f,v=h+h,m=d+d,S=f*x,M=f*v,E=f*m,T=h*v,y=h*m,g=d*m,U=p*x,L=p*v,D=p*m,H=s.x,z=s.y,P=s.z;return l[0]=(1-(T+g))*H,l[1]=(M+D)*H,l[2]=(E-L)*H,l[3]=0,l[4]=(M-D)*z,l[5]=(1-(S+g))*z,l[6]=(y+U)*z,l[7]=0,l[8]=(E+L)*P,l[9]=(y-U)*P,l[10]=(1-(S+T))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Kr.set(l[0],l[1],l[2]).length();const h=Kr.set(l[4],l[5],l[6]).length(),d=Kr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Li.copy(this);const x=1/f,v=1/h,m=1/d;return Li.elements[0]*=x,Li.elements[1]*=x,Li.elements[2]*=x,Li.elements[4]*=v,Li.elements[5]*=v,Li.elements[6]*=v,Li.elements[8]*=m,Li.elements[9]*=m,Li.elements[10]*=m,i.setFromRotationMatrix(Li),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Ca){const p=this.elements,x=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),S=(s+l)/(s-l);let M,E;if(d===Ca)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Nc)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ca){const p=this.elements,x=1/(i-e),v=1/(s-l),m=1/(h-f),S=(i+e)*x,M=(s+l)*v;let E,T;if(d===Ca)E=(h+f)*m,T=-2*m;else if(d===Nc)E=f*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*x,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Kr=new et,Li=new $e,Nb=new et(0,0,0),Ub=new et(1,1,1),ls=new et,ac=new et,fi=new et,wv=new $e,Dv=new ir;class ta{constructor(e=0,i=0,s=0,l=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],x=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,x),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,x)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(ve(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,x)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-ve(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,x));break;case"YZX":this._z=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,x),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,x),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return wv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Dv.setFromEuler(this),this.setFromQuaternion(Dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class Kp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lb=0;const Nv=new et,Qr=new ir,Sa=new $e,sc=new et,xl=new et,Ob=new et,Pb=new ir,Uv=new et(1,0,0),Lv=new et(0,1,0),Ov=new et(0,0,1),Pv={type:"added"},zb={type:"removed"},Jr={type:"childadded",child:null},Rd={type:"childremoved",child:null};class On extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=On.DEFAULT_UP.clone();const e=new et,i=new ta,s=new ir,l=new et(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $e},normalMatrix:{value:new ce}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=On.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Qr.setFromAxisAngle(e,i),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,i){return Qr.setFromAxisAngle(e,i),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Uv,e)}rotateY(e){return this.rotateOnAxis(Lv,e)}rotateZ(e){return this.rotateOnAxis(Ov,e)}translateOnAxis(e,i){return Nv.copy(e).applyQuaternion(this.quaternion),this.position.add(Nv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Uv,e)}translateY(e){return this.translateOnAxis(Lv,e)}translateZ(e){return this.translateOnAxis(Ov,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?sc.copy(e):sc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(xl,sc,this.up):Sa.lookAt(sc,xl,this.up),this.quaternion.setFromRotationMatrix(Sa),l&&(Sa.extractRotation(l.matrixWorld),Qr.setFromRotationMatrix(Sa),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pv),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(zb),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pv),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,e,Ob),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,Pb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let x=0,v=p.length;x<v;x++){const m=p[x];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,x=this.material.length;p<x;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),x=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),x.length>0&&(s.textures=x),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const x in d){const v=d[x];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}On.DEFAULT_UP=new et(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new et,Ma=new et,wd=new et,Ea=new et,$r=new et,to=new et,zv=new et,Dd=new et,Nd=new et,Ud=new et,Ld=new sn,Od=new sn,Pd=new sn;class Pi{constructor(e=new et,i=new et,s=new et){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Oi.subVectors(e,i),l.cross(Oi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Oi.subVectors(l,i),Ma.subVectors(s,i),wd.subVectors(e,i);const h=Oi.dot(Oi),d=Oi.dot(Ma),p=Oi.dot(wd),x=Ma.dot(Ma),v=Ma.dot(wd),m=h*x-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(x*p-d*v)*S,E=(h*v-d*p)*S;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ea.x),p.addScaledVector(h,Ea.y),p.addScaledVector(d,Ea.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return Ld.setScalar(0),Od.setScalar(0),Pd.setScalar(0),Ld.fromBufferAttribute(e,i),Od.fromBufferAttribute(e,s),Pd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Ld,f.x),h.addScaledVector(Od,f.y),h.addScaledVector(Pd,f.z),h}static isFrontFacing(e,i,s,l){return Oi.subVectors(s,i),Ma.subVectors(e,i),Oi.cross(Ma).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Oi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Pi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;$r.subVectors(l,s),to.subVectors(f,s),Dd.subVectors(e,s);const p=$r.dot(Dd),x=to.dot(Dd);if(p<=0&&x<=0)return i.copy(s);Nd.subVectors(e,l);const v=$r.dot(Nd),m=to.dot(Nd);if(v>=0&&m<=v)return i.copy(l);const S=p*m-v*x;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector($r,h);Ud.subVectors(e,f);const M=$r.dot(Ud),E=to.dot(Ud);if(E>=0&&M<=E)return i.copy(f);const T=M*x-p*E;if(T<=0&&x>=0&&E<=0)return d=x/(x-E),i.copy(s).addScaledVector(to,d);const y=v*E-M*m;if(y<=0&&m-v>=0&&M-E>=0)return zv.subVectors(f,l),d=(m-v)/(m-v+(M-E)),i.copy(l).addScaledVector(zv,d);const g=1/(y+T+S);return h=T*g,d=S*g,i.copy(s).addScaledVector($r,h).addScaledVector(to,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},rc={h:0,s:0,l:0};function zd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class De{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=Zp(e,1),i=ve(i,0,1),s=ve(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=zd(h,f,e+1/3),this.g=zd(h,f,e),this.b=zd(h,f,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=di){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=di){const s=Qx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return Ue.fromWorkingColorSpace(Fn.copy(this),e),Math.round(ve(Fn.r*255,0,255))*65536+Math.round(ve(Fn.g*255,0,255))*256+Math.round(ve(Fn.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Fn.copy(this),i);const s=Fn.r,l=Fn.g,f=Fn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,x;const v=(d+h)/2;if(d===h)p=0,x=0;else{const m=h-d;switch(x=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=x,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=di){Ue.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,s=Fn.g,l=Fn.b;return e!==di?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(us),this.setHSL(us.h+e,us.s+i,us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(us),e.getHSL(rc);const s=El(us.h,rc.h,i),l=El(us.s,rc.s,i),f=El(us.l,rc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new De;De.NAMES=Qx;let Bb=0;class Mo extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=So(),this.name="",this.type="Material",this.blending=co,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(s.blending=this.blending),this.side!==_s&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Qd&&(s.blendSrc=this.blendSrc),this.blendDst!==Jd&&(s.blendDst=this.blendDst),this.blendEquation!==Ws&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qi extends Mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=Ux,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new et,oc=new re;class Ii{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Mv,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)oc.fromBufferAttribute(this,i),oc.applyMatrix3(e),this.setXY(i,oc.x,oc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=so(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=so(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=so(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=so(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=so(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array),f=Xn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mv&&(e.usage=this.usage),e}}class Jx extends Ii{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class $x extends Ii{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Hn extends Ii{constructor(e,i,s){super(new Float32Array(e),i,s)}}let Ib=0;const Ei=new $e,Bd=new On,eo=new et,hi=new Cl,yl=new Cl,Tn=new et;class Ti extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wx(e)?$x:Jx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ce().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,s){return Ei.makeTranslation(e,i,s),this.applyMatrix4(Ei),this}scale(e,i,s){return Ei.makeScale(e,i,s),this.applyMatrix4(Ei),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Hn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];hi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(e){const s=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];yl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(hi.min,yl.min),hi.expandByPoint(Tn),Tn.addVectors(hi.max,yl.max),hi.expandByPoint(Tn)):(hi.expandByPoint(yl.min),hi.expandByPoint(yl.max))}hi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let x=0,v=d.count;x<v;x++)Tn.fromBufferAttribute(d,x),p&&(eo.fromBufferAttribute(e,x),Tn.add(eo)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ii(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let F=0;F<s.count;F++)d[F]=new et,p[F]=new et;const x=new et,v=new et,m=new et,S=new re,M=new re,E=new re,T=new et,y=new et;function g(F,R,C){x.fromBufferAttribute(s,F),v.fromBufferAttribute(s,R),m.fromBufferAttribute(s,C),S.fromBufferAttribute(f,F),M.fromBufferAttribute(f,R),E.fromBufferAttribute(f,C),v.sub(x),m.sub(x),M.sub(S),E.sub(S);const I=1/(M.x*E.y-E.x*M.y);isFinite(I)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(m,-M.y).multiplyScalar(I),y.copy(m).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(I),d[F].add(T),d[R].add(T),d[C].add(T),p[F].add(y),p[R].add(y),p[C].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let F=0,R=U.length;F<R;++F){const C=U[F],I=C.start,it=C.count;for(let st=I,pt=I+it;st<pt;st+=3)g(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const L=new et,D=new et,H=new et,z=new et;function P(F){H.fromBufferAttribute(l,F),z.copy(H);const R=d[F];L.copy(R),L.sub(H.multiplyScalar(H.dot(R))).normalize(),D.crossVectors(z,R);const I=D.dot(p[F])<0?-1:1;h.setXYZW(F,L.x,L.y,L.z,I)}for(let F=0,R=U.length;F<R;++F){const C=U[F],I=C.start,it=C.count;for(let st=I,pt=I+it;st<pt;st+=3)P(e.getX(st+0)),P(e.getX(st+1)),P(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ii(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new et,f=new et,h=new et,d=new et,p=new et,x=new et,v=new et,m=new et;if(e)for(let S=0,M=e.count;S<M;S+=3){const E=e.getX(S+0),T=e.getX(S+1),y=e.getX(S+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,y),d.add(v),p.add(v),x.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(y,x.x,x.y,x.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const x=d.array,v=d.itemSize,m=d.normalized,S=new x.constructor(p.length*v);let M=0,E=0;for(let T=0,y=p.length;T<y;T++){d.isInterleavedBufferAttribute?M=p[T]*d.data.stride+d.offset:M=p[T]*v;for(let g=0;g<v;g++)S[E++]=x[M++]}return new Ii(S,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ti,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],x=e(p,s);i.setAttribute(d,x)}const f=this.morphAttributes;for(const d in f){const p=[],x=f[d];for(let v=0,m=x.length;v<m;v++){const S=x[v],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const x=h[d];i.addGroup(x.start,x.count,x.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const x in p)p[x]!==void 0&&(e[x]=p[x]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const x=s[p];e.data.attributes[p]=x.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const x=this.morphAttributes[p],v=[];for(let m=0,S=x.length;m<S;m++){const M=x[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const x in l){const v=l[x];this.setAttribute(x,v.clone(i))}const f=e.morphAttributes;for(const x in f){const v=[],m=f[x];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[x]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let x=0,v=h.length;x<v;x++){const m=h[x];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bv=new $e,ks=new Bc,lc=new zc,Iv=new et,uc=new et,cc=new et,fc=new et,Id=new et,hc=new et,Fv=new et,dc=new et;class on extends On{constructor(e=new Ti,i=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){hc.set(0,0,0);for(let p=0,x=f.length;p<x;p++){const v=d[p],m=f[p];v!==0&&(Id.fromBufferAttribute(m,e),h?hc.addScaledVector(Id,v):hc.addScaledVector(Id.sub(i),v))}i.add(hc)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),lc.copy(s.boundingSphere),lc.applyMatrix4(f),ks.copy(e.ray).recast(e.near),!(lc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(lc,Iv)===null||ks.origin.distanceToSquared(Iv)>(e.far-e.near)**2))&&(Bv.copy(f).invert(),ks.copy(e.ray).applyMatrix4(Bv),!(s.boundingBox!==null&&ks.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ks)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,x=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=S.length;E<T;E++){const y=S[E],g=h[y.materialIndex],U=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=U,H=L;D<H;D+=3){const z=d.getX(D),P=d.getX(D+1),F=d.getX(D+2);l=pc(this,g,e,s,x,v,m,z,P,F),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let y=E,g=T;y<g;y+=3){const U=d.getX(y),L=d.getX(y+1),D=d.getX(y+2);l=pc(this,h,e,s,x,v,m,U,L,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=S.length;E<T;E++){const y=S[E],g=h[y.materialIndex],U=Math.max(y.start,M.start),L=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let D=U,H=L;D<H;D+=3){const z=D,P=D+1,F=D+2;l=pc(this,g,e,s,x,v,m,z,P,F),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let y=E,g=T;y<g;y+=3){const U=y,L=y+1,D=y+2;l=pc(this,h,e,s,x,v,m,U,L,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function Fb(o,e,i,s,l,f,h,d){let p;if(e.side===qn?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===_s,d),p===null)return null;dc.copy(d),dc.applyMatrix4(o.matrixWorld);const x=i.ray.origin.distanceTo(dc);return x<i.near||x>i.far?null:{distance:x,point:dc.clone(),object:o}}function pc(o,e,i,s,l,f,h,d,p,x){o.getVertexPosition(d,uc),o.getVertexPosition(p,cc),o.getVertexPosition(x,fc);const v=Fb(o,e,i,s,uc,cc,fc,Fv);if(v){const m=new et;Pi.getBarycoord(Fv,uc,cc,fc,m),l&&(v.uv=Pi.getInterpolatedAttribute(l,d,p,x,m,new re)),f&&(v.uv1=Pi.getInterpolatedAttribute(f,d,p,x,m,new re)),h&&(v.normal=Pi.getInterpolatedAttribute(h,d,p,x,m,new et),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:x,normal:new et,materialIndex:0};Pi.getNormal(uc,cc,fc,S.normal),v.face=S,v.barycoord=m}return v}class Rl extends Ti{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],x=[],v=[],m=[];let S=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new Hn(x,3)),this.setAttribute("normal",new Hn(v,3)),this.setAttribute("uv",new Hn(m,2));function E(T,y,g,U,L,D,H,z,P,F,R){const C=D/P,I=H/F,it=D/2,st=H/2,pt=z/2,ct=P+1,X=F+1;let rt=0,Q=0;const yt=new et;for(let St=0;St<X;St++){const Vt=St*I-st;for(let te=0;te<ct;te++){const de=te*C-it;yt[T]=de*U,yt[y]=Vt*L,yt[g]=pt,x.push(yt.x,yt.y,yt.z),yt[T]=0,yt[y]=0,yt[g]=z>0?1:-1,v.push(yt.x,yt.y,yt.z),m.push(te/P),m.push(1-St/F),rt+=1}}for(let St=0;St<F;St++)for(let Vt=0;Vt<P;Vt++){const te=S+Vt+ct*St,de=S+Vt+ct*(St+1),N=S+(Vt+1)+ct*(St+1),W=S+(Vt+1)+ct*St;p.push(te,de,W),p.push(de,N,W),Q+=6}d.addGroup(M,Q,R),M+=Q,S+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=yo(o[i]);for(const l in s)e[l]=s[l]}return e}function Hb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ty(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const Gb={clone:yo,merge:Yn};var Vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Da extends Mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vb,this.fragmentShader=kb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=Hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ey extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ca}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new et,Hv=new re,Gv=new re;class bi extends ey{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,i){return this.getViewBounds(e,Hv,Gv),i.subVectors(Gv,Hv)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ml*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,x=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/x,l*=h.width/p,s*=h.height/x}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const no=-90,io=1;class jb extends On{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new bi(no,io,e,i);l.layers=this.layers,this.add(l);const f=new bi(no,io,e,i);f.layers=this.layers,this.add(f);const h=new bi(no,io,e,i);h.layers=this.layers,this.add(h);const d=new bi(no,io,e,i);d.layers=this.layers,this.add(d);const p=new bi(no,io,e,i);p.layers=this.layers,this.add(p);const x=new bi(no,io,e,i);x.layers=this.layers,this.add(x)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const x of i)this.remove(x);if(e===Ca)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Nc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const x of i)this.add(x),x.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,x,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,x),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class ny extends Wn{constructor(e,i,s,l,f,h,d,p,x,v){e=e!==void 0?e:[],i=i!==void 0?i:mo,super(e,i,s,l,f,h,d,p,x,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xb extends nr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new ny(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:$i}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Rl(5,5,5),f=new Da({name:"CubemapFromEquirect",uniforms:yo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:qn,blending:ms});f.uniforms.tEquirect.value=i;const h=new on(l,f),d=i.minFilter;return i.minFilter===$s&&(i.minFilter=$i),new jb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}class Yb extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Fd=new et,qb=new et,Wb=new ce;class fs{constructor(e=new et(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Fd.subVectors(s,i).cross(qb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Fd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Wb.getNormalMatrix(e),l=this.coplanarPoint(Fd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const js=new zc,mc=new et;class Qp{constructor(e=new fs,i=new fs,s=new fs,l=new fs,f=new fs,h=new fs){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ca){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],x=l[4],v=l[5],m=l[6],S=l[7],M=l[8],E=l[9],T=l[10],y=l[11],g=l[12],U=l[13],L=l[14],D=l[15];if(s[0].setComponents(p-f,S-x,y-M,D-g).normalize(),s[1].setComponents(p+f,S+x,y+M,D+g).normalize(),s[2].setComponents(p+h,S+v,y+E,D+U).normalize(),s[3].setComponents(p-h,S-v,y-E,D-U).normalize(),s[4].setComponents(p-d,S-m,y-T,D-L).normalize(),i===Ca)s[5].setComponents(p+d,S+m,y+T,D+L).normalize();else if(i===Nc)s[5].setComponents(d,m,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){return js.center.set(0,0,0),js.radius=.7071067811865476,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(mc.x=l.normal.x>0?e.max.x:e.min.x,mc.y=l.normal.y>0?e.max.y:e.min.y,mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iy extends Mo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vv=new $e,zp=new Bc,gc=new zc,_c=new et;class Zb extends On{constructor(e=new Ti,i=new iy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(l),gc.radius+=f,e.ray.intersectsSphere(gc)===!1)return;Vv.copy(l).invert(),zp.copy(e.ray).applyMatrix4(Vv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,x=s.index,m=s.attributes.position;if(x!==null){const S=Math.max(0,h.start),M=Math.min(x.count,h.start+h.count);for(let E=S,T=M;E<T;E++){const y=x.getX(E);_c.fromBufferAttribute(m,y),kv(_c,y,p,l,e,i,this)}}else{const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let E=S,T=M;E<T;E++)_c.fromBufferAttribute(m,E),kv(_c,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function kv(o,e,i,s,l,f,h){const d=zp.distanceSqToPoint(o);if(d<i){const p=new et;zp.closestPointToPoint(o,p),p.applyMatrix4(s);const x=l.ray.origin.distanceTo(p);if(x<l.near||x>l.far)return;f.push({distance:x,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class ds extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}}class jv extends Wn{constructor(e,i,s,l,f,h,d,p,x){super(e,i,s,l,f,h,d,p,x),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ay extends Wn{constructor(e,i,s,l,f,h,d,p,x,v=fo){if(v!==fo&&v!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===fo&&(s=er),s===void 0&&v===vo&&(s=_o),super(null,l,f,h,d,p,v,s,x),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Bi,this.minFilter=p!==void 0?p:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Lc extends Ti{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const x=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],S=[],M=[];let E=0;const T=[],y=s/2;let g=0;U(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new Hn(m,3)),this.setAttribute("normal",new Hn(S,3)),this.setAttribute("uv",new Hn(M,2));function U(){const D=new et,H=new et;let z=0;const P=(i-e)/s;for(let F=0;F<=f;F++){const R=[],C=F/f,I=C*(i-e)+e;for(let it=0;it<=l;it++){const st=it/l,pt=st*p+d,ct=Math.sin(pt),X=Math.cos(pt);H.x=I*ct,H.y=-C*s+y,H.z=I*X,m.push(H.x,H.y,H.z),D.set(ct,P,X).normalize(),S.push(D.x,D.y,D.z),M.push(st,1-C),R.push(E++)}T.push(R)}for(let F=0;F<l;F++)for(let R=0;R<f;R++){const C=T[R][F],I=T[R+1][F],it=T[R+1][F+1],st=T[R][F+1];(e>0||R!==0)&&(v.push(C,I,st),z+=3),(i>0||R!==f-1)&&(v.push(I,it,st),z+=3)}x.addGroup(g,z,0),g+=z}function L(D){const H=E,z=new re,P=new et;let F=0;const R=D===!0?e:i,C=D===!0?1:-1;for(let it=1;it<=l;it++)m.push(0,y*C,0),S.push(0,C,0),M.push(.5,.5),E++;const I=E;for(let it=0;it<=l;it++){const pt=it/l*p+d,ct=Math.cos(pt),X=Math.sin(pt);P.x=R*X,P.y=y*C,P.z=R*ct,m.push(P.x,P.y,P.z),S.push(0,C,0),z.x=ct*.5+.5,z.y=X*.5*C+.5,M.push(z.x,z.y),E++}for(let it=0;it<l;it++){const st=H+it,pt=I+it;D===!0?v.push(pt,pt+1,st):v.push(pt+1,pt,st),F+=3}x.addGroup(g,F,D===!0?1:2),g+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ic extends Ti{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),x=d+1,v=p+1,m=e/d,S=i/p,M=[],E=[],T=[],y=[];for(let g=0;g<v;g++){const U=g*S-h;for(let L=0;L<x;L++){const D=L*m-f;E.push(D,-U,0),T.push(0,0,1),y.push(L/d),y.push(1-g/p)}}for(let g=0;g<p;g++)for(let U=0;U<d;U++){const L=U+x*g,D=U+x*(g+1),H=U+1+x*(g+1),z=U+1+x*g;M.push(L,D,z),M.push(D,H,z)}this.setIndex(M),this.setAttribute("position",new Hn(E,3)),this.setAttribute("normal",new Hn(T,3)),this.setAttribute("uv",new Hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zs extends Ti{constructor(e=.5,i=1,s=32,l=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:f,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],x=[],v=[];let m=e;const S=(i-e)/l,M=new et,E=new re;for(let T=0;T<=l;T++){for(let y=0;y<=s;y++){const g=f+y/s*h;M.x=m*Math.cos(g),M.y=m*Math.sin(g),p.push(M.x,M.y,M.z),x.push(0,0,1),E.x=(M.x/i+1)/2,E.y=(M.y/i+1)/2,v.push(E.x,E.y)}m+=S}for(let T=0;T<l;T++){const y=T*(s+1);for(let g=0;g<s;g++){const U=g+y,L=U,D=U+s+1,H=U+s+2,z=U+1;d.push(L,D,z),d.push(D,H,z)}}this.setIndex(d),this.setAttribute("position",new Hn(p,3)),this.setAttribute("normal",new Hn(x,3)),this.setAttribute("uv",new Hn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ks extends Ti{constructor(e=1,i=32,s=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let x=0;const v=[],m=new et,S=new et,M=[],E=[],T=[],y=[];for(let g=0;g<=s;g++){const U=[],L=g/s;let D=0;g===0&&h===0?D=.5/i:g===s&&p===Math.PI&&(D=-.5/i);for(let H=0;H<=i;H++){const z=H/i;m.x=-e*Math.cos(l+z*f)*Math.sin(h+L*d),m.y=e*Math.cos(h+L*d),m.z=e*Math.sin(l+z*f)*Math.sin(h+L*d),E.push(m.x,m.y,m.z),S.copy(m).normalize(),T.push(S.x,S.y,S.z),y.push(z+D,1-L),U.push(x++)}v.push(U)}for(let g=0;g<s;g++)for(let U=0;U<i;U++){const L=v[g][U+1],D=v[g][U],H=v[g+1][U],z=v[g+1][U+1];(g!==0||h>0)&&M.push(L,D,z),(g!==s-1||p<Math.PI)&&M.push(D,H,z)}this.setIndex(M),this.setAttribute("position",new Hn(E,3)),this.setAttribute("normal",new Hn(T,3)),this.setAttribute("uv",new Hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hd extends Mo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xx,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kb extends Mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=WE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qb extends Mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sy extends On{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Gd=new $e,Xv=new et,Yv=new et;class Jb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qp,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Xv.setFromMatrixPosition(e.matrixWorld),i.position.copy(Xv),Yv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Yv),i.updateMatrixWorld(),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ry extends ey{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const x=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=x*this.view.offsetX,h=f+x*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class $b extends Jb{constructor(){super(new ry(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qv extends sy{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new $b}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class t1 extends sy{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class e1 extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class n1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=Wv();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Wv(){return performance.now()}const Zv=new $e;class i1{constructor(e,i,s=0,l=1/0){this.ray=new Bc(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Kp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Zv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zv),this}intersectObject(e,i=!0,s=[]){return Bp(e,this,s,i),s.sort(Kv),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)Bp(e[l],this,s,i);return s.sort(Kv),s}}function Kv(o,e){return o.distance-e.distance}function Bp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Bp(f[h],e,i,!0)}}class Qv{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(ve(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class a1 extends ar{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Jv(o,e,i,s){const l=s1(s);switch(i){case Ix:return o*e;case Hx:return o*e;case Gx:return o*e*2;case Vx:return o*e/l.components*l.byteLength;case Yp:return o*e/l.components*l.byteLength;case kx:return o*e*2/l.components*l.byteLength;case qp:return o*e*2/l.components*l.byteLength;case Fx:return o*e*3/l.components*l.byteLength;case zi:return o*e*4/l.components*l.byteLength;case Wp:return o*e*4/l.components*l.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bc:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case dp:return Math.max(o,16)*Math.max(e,8)/4;case cp:case hp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Np:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*16;case jx:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function s1(o){switch(o){case wa:case Px:return{byteLength:1,components:1};case bl:case zx:case Al:return{byteLength:2,components:1};case jp:case Xp:return{byteLength:2,components:4};case er:case kp:case Aa:return{byteLength:4,components:1};case Bx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oy(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function r1(o){const e=new WeakMap;function i(d,p){const x=d.array,v=d.usage,m=x.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,x,v),d.onUploadCallback();let M;if(x instanceof Float32Array)M=o.FLOAT;else if(x instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(x instanceof Int16Array)M=o.SHORT;else if(x instanceof Uint32Array)M=o.UNSIGNED_INT;else if(x instanceof Int32Array)M=o.INT;else if(x instanceof Int8Array)M=o.BYTE;else if(x instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:S,type:M,bytesPerElement:x.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,x){const v=p.array,m=p.updateRanges;if(o.bindBuffer(x,d),m.length===0)o.bufferSubData(x,0,v);else{m.sort((M,E)=>M.start-E.start);let S=0;for(let M=1;M<m.length;M++){const E=m[S],T=m[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++S,m[S]=T)}m.length=S+1;for(let M=0,E=m.length;M<E;M++){const T=m[M];o.bufferSubData(x,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const x=e.get(d);if(x===void 0)e.set(d,i(d,p));else if(x.version<d.version){if(x.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(x.buffer,d,p),x.version=d.version}}return{get:l,remove:f,update:h}}var o1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y1=`#ifdef USE_IRIDESCENCE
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
#endif`,S1=`#ifdef USE_BUMPMAP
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D1=`#define PI 3.141592653589793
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
} // validated`,N1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U1=`vec3 transformedNormal = objectNormal;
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
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J1=`uniform bool receiveShadow;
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
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,tT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aT=`PhysicalMaterial material;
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
#endif`,sT=`struct PhysicalMaterial {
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
}`,rT=`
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
#endif`,oT=`#if defined( RE_IndirectDiffuse )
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
#endif`,lT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gT=`#if defined( USE_POINTS_UV )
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
#endif`,_T=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ST=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MT=`#ifdef USE_MORPHTARGETS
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
#endif`,ET=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,AT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wT=`#ifdef USE_NORMALMAP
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
#endif`,DT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XT=`float getShadowMask() {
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
}`,YT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qT=`#ifdef USE_SKINNING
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
#endif`,WT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZT=`#ifdef USE_SKINNING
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
#endif`,KT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$T=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tA=`#ifdef USE_TRANSMISSION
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
#endif`,eA=`#ifdef USE_TRANSMISSION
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
#endif`,nA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oA=`uniform sampler2D t2D;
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
}`,lA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`#include <common>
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
}`,dA=`#if DEPTH_PACKING == 3200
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
}`,pA=`#define DISTANCE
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
}`,mA=`#define DISTANCE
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
}`,gA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_A=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vA=`uniform float scale;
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
}`,xA=`uniform vec3 diffuse;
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
}`,yA=`#include <common>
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
}`,SA=`uniform vec3 diffuse;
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
}`,MA=`#define LAMBERT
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
}`,EA=`#define LAMBERT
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
}`,bA=`#define MATCAP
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
}`,TA=`#define MATCAP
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
}`,AA=`#define NORMAL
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
}`,CA=`#define NORMAL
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
}`,RA=`#define PHONG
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
}`,wA=`#define PHONG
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
}`,DA=`#define STANDARD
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
}`,NA=`#define STANDARD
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
}`,UA=`#define TOON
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
}`,LA=`#define TOON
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
}`,OA=`uniform float size;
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
}`,PA=`uniform vec3 diffuse;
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
}`,zA=`#include <common>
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
}`,BA=`uniform vec3 color;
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
}`,IA=`uniform float rotation;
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
}`,FA=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:o1,alphahash_pars_fragment:l1,alphamap_fragment:u1,alphamap_pars_fragment:c1,alphatest_fragment:f1,alphatest_pars_fragment:h1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:_1,beginnormal_vertex:v1,bsdfs:x1,iridescence_fragment:y1,bumpmap_pars_fragment:S1,clipping_planes_fragment:M1,clipping_planes_pars_fragment:E1,clipping_planes_pars_vertex:b1,clipping_planes_vertex:T1,color_fragment:A1,color_pars_fragment:C1,color_pars_vertex:R1,color_vertex:w1,common:D1,cube_uv_reflection_fragment:N1,defaultnormal_vertex:U1,displacementmap_pars_vertex:L1,displacementmap_vertex:O1,emissivemap_fragment:P1,emissivemap_pars_fragment:z1,colorspace_fragment:B1,colorspace_pars_fragment:I1,envmap_fragment:F1,envmap_common_pars_fragment:H1,envmap_pars_fragment:G1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:$1,envmap_vertex:k1,fog_vertex:j1,fog_pars_vertex:X1,fog_fragment:Y1,fog_pars_fragment:q1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:Z1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:Q1,lights_pars_begin:J1,lights_toon_fragment:tT,lights_toon_pars_fragment:eT,lights_phong_fragment:nT,lights_phong_pars_fragment:iT,lights_physical_fragment:aT,lights_physical_pars_fragment:sT,lights_fragment_begin:rT,lights_fragment_maps:oT,lights_fragment_end:lT,logdepthbuf_fragment:uT,logdepthbuf_pars_fragment:cT,logdepthbuf_pars_vertex:fT,logdepthbuf_vertex:hT,map_fragment:dT,map_pars_fragment:pT,map_particle_fragment:mT,map_particle_pars_fragment:gT,metalnessmap_fragment:_T,metalnessmap_pars_fragment:vT,morphinstance_vertex:xT,morphcolor_vertex:yT,morphnormal_vertex:ST,morphtarget_pars_vertex:MT,morphtarget_vertex:ET,normal_fragment_begin:bT,normal_fragment_maps:TT,normal_pars_fragment:AT,normal_pars_vertex:CT,normal_vertex:RT,normalmap_pars_fragment:wT,clearcoat_normal_fragment_begin:DT,clearcoat_normal_fragment_maps:NT,clearcoat_pars_fragment:UT,iridescence_pars_fragment:LT,opaque_fragment:OT,packing:PT,premultiplied_alpha_fragment:zT,project_vertex:BT,dithering_fragment:IT,dithering_pars_fragment:FT,roughnessmap_fragment:HT,roughnessmap_pars_fragment:GT,shadowmap_pars_fragment:VT,shadowmap_pars_vertex:kT,shadowmap_vertex:jT,shadowmask_pars_fragment:XT,skinbase_vertex:YT,skinning_pars_vertex:qT,skinning_vertex:WT,skinnormal_vertex:ZT,specularmap_fragment:KT,specularmap_pars_fragment:QT,tonemapping_fragment:JT,tonemapping_pars_fragment:$T,transmission_fragment:tA,transmission_pars_fragment:eA,uv_pars_fragment:nA,uv_pars_vertex:iA,uv_vertex:aA,worldpos_vertex:sA,background_vert:rA,background_frag:oA,backgroundCube_vert:lA,backgroundCube_frag:uA,cube_vert:cA,cube_frag:fA,depth_vert:hA,depth_frag:dA,distanceRGBA_vert:pA,distanceRGBA_frag:mA,equirect_vert:gA,equirect_frag:_A,linedashed_vert:vA,linedashed_frag:xA,meshbasic_vert:yA,meshbasic_frag:SA,meshlambert_vert:MA,meshlambert_frag:EA,meshmatcap_vert:bA,meshmatcap_frag:TA,meshnormal_vert:AA,meshnormal_frag:CA,meshphong_vert:RA,meshphong_frag:wA,meshphysical_vert:DA,meshphysical_frag:NA,meshtoon_vert:UA,meshtoon_frag:LA,points_vert:OA,points_frag:PA,shadow_vert:zA,shadow_frag:BA,sprite_vert:IA,sprite_frag:FA},zt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ji={basic:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new De(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Yn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Yn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new De(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Yn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Yn([zt.points,zt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Yn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Yn([zt.common,zt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Yn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Yn([zt.sprite,zt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Yn([zt.common,zt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Yn([zt.lights,zt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ji.physical={uniforms:Yn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const vc={r:0,b:0,g:0},Xs=new ta,HA=new $e;function GA(o,e,i,s,l,f,h){const d=new De(0);let p=f===!0?0:1,x,v,m=null,S=0,M=null;function E(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?i:e).get(D)),D}function T(L){let D=!1;const H=E(L);H===null?g(d,p):H&&H.isColor&&(g(H,1),D=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,D){const H=E(D);H&&(H.isCubeTexture||H.mapping===Pc)?(v===void 0&&(v=new on(new Rl(1,1,1),new Da({name:"BackgroundCubeMaterial",uniforms:yo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Xs.copy(D.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),v.material.uniforms.envMap.value=H,v.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(HA.makeRotationFromEuler(Xs)),v.material.toneMapped=Ue.getTransfer(H.colorSpace)!==He,(m!==H||S!==H.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=H,S=H.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):H&&H.isTexture&&(x===void 0&&(x=new on(new Ic(2,2),new Da({name:"BackgroundMaterial",uniforms:yo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(x)),x.material.uniforms.t2D.value=H,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.toneMapped=Ue.getTransfer(H.colorSpace)!==He,H.matrixAutoUpdate===!0&&H.updateMatrix(),x.material.uniforms.uvTransform.value.copy(H.matrix),(m!==H||S!==H.version||M!==o.toneMapping)&&(x.material.needsUpdate=!0,m=H,S=H.version,M=o.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null))}function g(L,D){L.getRGB(vc,ty(o)),s.buffers.color.setClear(vc.r,vc.g,vc.b,D,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),x!==void 0&&(x.geometry.dispose(),x.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,D=1){d.set(L),p=D,g(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,g(d,p)},render:T,addToRenderList:y,dispose:U}}function VA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,h=!1;function d(C,I,it,st,pt){let ct=!1;const X=m(st,it,I);f!==X&&(f=X,x(f.object)),ct=M(C,st,it,pt),ct&&E(C,st,it,pt),pt!==null&&e.update(pt,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,D(C,I,it,st),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function p(){return o.createVertexArray()}function x(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function m(C,I,it){const st=it.wireframe===!0;let pt=s[C.id];pt===void 0&&(pt={},s[C.id]=pt);let ct=pt[I.id];ct===void 0&&(ct={},pt[I.id]=ct);let X=ct[st];return X===void 0&&(X=S(p()),ct[st]=X),X}function S(C){const I=[],it=[],st=[];for(let pt=0;pt<i;pt++)I[pt]=0,it[pt]=0,st[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:it,attributeDivisors:st,object:C,attributes:{},index:null}}function M(C,I,it,st){const pt=f.attributes,ct=I.attributes;let X=0;const rt=it.getAttributes();for(const Q in rt)if(rt[Q].location>=0){const St=pt[Q];let Vt=ct[Q];if(Vt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Vt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Vt=C.instanceColor)),St===void 0||St.attribute!==Vt||Vt&&St.data!==Vt.data)return!0;X++}return f.attributesNum!==X||f.index!==st}function E(C,I,it,st){const pt={},ct=I.attributes;let X=0;const rt=it.getAttributes();for(const Q in rt)if(rt[Q].location>=0){let St=ct[Q];St===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Vt={};Vt.attribute=St,St&&St.data&&(Vt.data=St.data),pt[Q]=Vt,X++}f.attributes=pt,f.attributesNum=X,f.index=st}function T(){const C=f.newAttributes;for(let I=0,it=C.length;I<it;I++)C[I]=0}function y(C){g(C,0)}function g(C,I){const it=f.newAttributes,st=f.enabledAttributes,pt=f.attributeDivisors;it[C]=1,st[C]===0&&(o.enableVertexAttribArray(C),st[C]=1),pt[C]!==I&&(o.vertexAttribDivisor(C,I),pt[C]=I)}function U(){const C=f.newAttributes,I=f.enabledAttributes;for(let it=0,st=I.length;it<st;it++)I[it]!==C[it]&&(o.disableVertexAttribArray(it),I[it]=0)}function L(C,I,it,st,pt,ct,X){X===!0?o.vertexAttribIPointer(C,I,it,pt,ct):o.vertexAttribPointer(C,I,it,st,pt,ct)}function D(C,I,it,st){T();const pt=st.attributes,ct=it.getAttributes(),X=I.defaultAttributeValues;for(const rt in ct){const Q=ct[rt];if(Q.location>=0){let yt=pt[rt];if(yt===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),yt!==void 0){const St=yt.normalized,Vt=yt.itemSize,te=e.get(yt);if(te===void 0)continue;const de=te.buffer,N=te.type,W=te.bytesPerElement,vt=N===o.INT||N===o.UNSIGNED_INT||yt.gpuType===kp;if(yt.isInterleavedBufferAttribute){const ht=yt.data,Tt=ht.stride,Nt=yt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ht=0;Ht<Q.locationSize;Ht++)g(Q.location+Ht,ht.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ht=0;Ht<Q.locationSize;Ht++)y(Q.location+Ht);o.bindBuffer(o.ARRAY_BUFFER,de);for(let Ht=0;Ht<Q.locationSize;Ht++)L(Q.location+Ht,Vt/Q.locationSize,N,St,Tt*W,(Nt+Vt/Q.locationSize*Ht)*W,vt)}else{if(yt.isInstancedBufferAttribute){for(let ht=0;ht<Q.locationSize;ht++)g(Q.location+ht,yt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ht=0;ht<Q.locationSize;ht++)y(Q.location+ht);o.bindBuffer(o.ARRAY_BUFFER,de);for(let ht=0;ht<Q.locationSize;ht++)L(Q.location+ht,Vt/Q.locationSize,N,St,Vt*W,Vt/Q.locationSize*ht*W,vt)}}else if(X!==void 0){const St=X[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}U()}function H(){F();for(const C in s){const I=s[C];for(const it in I){const st=I[it];for(const pt in st)v(st[pt].object),delete st[pt];delete I[it]}delete s[C]}}function z(C){if(s[C.id]===void 0)return;const I=s[C.id];for(const it in I){const st=I[it];for(const pt in st)v(st[pt].object),delete st[pt];delete I[it]}delete s[C.id]}function P(C){for(const I in s){const it=s[I];if(it[C.id]===void 0)continue;const st=it[C.id];for(const pt in st)v(st[pt].object),delete st[pt];delete it[C.id]}}function F(){R(),h=!0,f!==l&&(f=l,x(f.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:R,dispose:H,releaseStatesOfGeometry:z,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:y,disableUnusedAttributes:U}}function kA(o,e,i){let s;function l(x){s=x}function f(x,v){o.drawArrays(s,x,v),i.update(v,s,1)}function h(x,v,m){m!==0&&(o.drawArraysInstanced(s,x,v,m),i.update(v,s,m))}function d(x,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,x,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=v[E];i.update(M,s,1)}function p(x,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<x.length;E++)h(x[E],v[E],S[E]);else{M.multiDrawArraysInstancedWEBGL(s,x,0,v,0,S,0,m);let E=0;for(let T=0;T<m;T++)E+=v[T]*S[T];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function jA(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==zi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const F=P===Al&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==wa&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Aa&&!F)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=i.precision!==void 0?i.precision:"highp";const v=p(x);v!==x&&(console.warn("THREE.WebGLRenderer:",x,"not supported, using",v,"instead."),x=v);const m=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:x,logarithmicDepthBuffer:m,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:H,maxSamples:z}}function XA(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new fs,d=new ce,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||s!==0||l;return l=S,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const E=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,g=o.get(m);if(!l||E===null||E.length===0||f&&!y)f?v(null):x();else{const U=f?0:s,L=U*4;let D=g.clippingState||null;p.value=D,D=v(E,S,L,M);for(let H=0;H!==L;++H)D[H]=i[H];g.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function x(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,S,M,E){const T=m!==null?m.length:0;let y=null;if(T!==0){if(y=p.value,E!==!0||y===null){const g=M+T*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(y===null||y.length<g)&&(y=new Float32Array(g));for(let L=0,D=M;L!==T;++L,D+=4)h.copy(m[L]).applyMatrix4(U,d),h.normal.toArray(y,D),y[D+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function YA(o){let e=new WeakMap;function i(h,d){return d===rp?h.mapping=mo:d===op&&(h.mapping=go),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===rp||d===op)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const x=new Xb(p.height);return x.fromEquirectangularTexture(o,h),e.set(h,x),h.addEventListener("dispose",l),i(x.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const lo=4,$v=[.125,.215,.35,.446,.526,.582],Qs=20,Vd=new ry,tx=new De;let kd=null,jd=0,Xd=0,Yd=!1;const qs=(1+Math.sqrt(5))/2,ao=1/qs,ex=[new et(-qs,ao,0),new et(qs,ao,0),new et(-ao,0,qs),new et(ao,0,qs),new et(0,qs,-ao),new et(0,qs,ao),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)];class nx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){kd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,l,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,jd,Xd),this._renderer.xr.enabled=Yd,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:Al,format:zi,colorSpace:xo,depthBuffer:!1},l=ix(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ix(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qA(f)),this._blurMaterial=WA(f,e,i)}return l}_compileMaterial(e){const i=new on(this._lodPlanes[0],e);this._renderer.compile(i,Vd)}_sceneToCubeUV(e,i,s,l){const d=new bi(90,1,i,s),p=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],v=this._renderer,m=v.autoClear,S=v.toneMapping;v.getClearColor(tx),v.toneMapping=gs,v.autoClear=!1;const M=new Qi({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),E=new on(new Rl,M);let T=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,T=!0):(M.color.copy(tx),T=!0);for(let g=0;g<6;g++){const U=g%3;U===0?(d.up.set(0,p[g],0),d.lookAt(x[g],0,0)):U===1?(d.up.set(0,0,p[g]),d.lookAt(0,x[g],0)):(d.up.set(0,p[g],0),d.lookAt(0,0,x[g]));const L=this._cubeSize;xc(l,U*L,g>2?L:0,L,L),v.setRenderTarget(l),T&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=S,v.autoClear=m,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===mo||e.mapping===go;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=sx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ax());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new on(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;xc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Vd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=ex[(l-f-1)%ex.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,x=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new on(this._lodPlanes[l],x),S=x.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Qs-1),T=f/E,y=isFinite(f)?1+Math.floor(v*T):Qs;y>Qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Qs}`);const g=[];let U=0;for(let P=0;P<Qs;++P){const F=P/T,R=Math.exp(-F*F/2);g.push(R),P===0?U+=R:P<y&&(U+=2*R)}for(let P=0;P<g.length;P++)g[P]=g[P]/U;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=g,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:L}=this;S.dTheta.value=E,S.mipInt.value=L-s;const D=this._sizeLods[l],H=3*D*(l>L-lo?l-L+lo:0),z=4*(this._cubeSize-D);xc(i,H,z,3*D,2*D),p.setRenderTarget(i),p.render(m,Vd)}}function qA(o){const e=[],i=[],s=[];let l=o;const f=o-lo+1+$v.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-lo?p=$v[h-o+lo-1]:h===0&&(p=0),s.push(p);const x=1/(d-2),v=-x,m=1+x,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,E=6,T=3,y=2,g=1,U=new Float32Array(T*E*M),L=new Float32Array(y*E*M),D=new Float32Array(g*E*M);for(let z=0;z<M;z++){const P=z%3*2/3-1,F=z>2?0:-1,R=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];U.set(R,T*E*z),L.set(S,y*E*z);const C=[z,z,z,z,z,z];D.set(C,g*E*z)}const H=new Ti;H.setAttribute("position",new Ii(U,T)),H.setAttribute("uv",new Ii(L,y)),H.setAttribute("faceIndex",new Ii(D,g)),e.push(H),l>lo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ix(o,e,i){const s=new nr(o,e,i);return s.texture.mapping=Pc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function xc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function WA(o,e,i){const s=new Float32Array(Qs),l=new et(0,1,0);return new Da({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Jp(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function ax(){return new Da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jp(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function sx(){return new Da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Jp(){return`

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
	`}function ZA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,x=p===rp||p===op,v=p===mo||p===go;if(x||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new nx(o)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return x&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new nx(o)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const x=6;for(let v=0;v<x;v++)d[v]!==void 0&&p++;return p===x}function f(d){const p=d.target;p.removeEventListener("dispose",f);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function KA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ro("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function QA(o,e,i,s){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const E in S.attributes)e.remove(S.attributes[E]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function x(m){const S=[],M=m.index,E=m.attributes.position;let T=0;if(M!==null){const U=M.array;T=M.version;for(let L=0,D=U.length;L<D;L+=3){const H=U[L+0],z=U[L+1],P=U[L+2];S.push(H,z,z,P,P,H)}}else if(E!==void 0){const U=E.array;T=E.version;for(let L=0,D=U.length/3-1;L<D;L+=3){const H=L+0,z=L+1,P=L+2;S.push(H,z,z,P,P,H)}}else return;const y=new(Wx(S)?$x:Jx)(S,1);y.version=T;const g=f.get(m);g&&e.remove(g),f.set(m,y)}function v(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&x(m)}else x(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function JA(o,e,i){let s;function l(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,f,S*h),i.update(M,s,1)}function x(S,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,S*h,E),i.update(M,s,E))}function v(S,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,E);let y=0;for(let g=0;g<E;g++)y+=M[g];i.update(y,s,1)}function m(S,M,E,T){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<S.length;g++)x(S[g]/h,M[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,T,0,E);let g=0;for(let U=0;U<E;U++)g+=M[U]*T[U];i.update(g,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=x,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function $A(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function t2(o,e,i){const s=new WeakMap,l=new sn;function f(h,d,p){const x=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==m){let C=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;S!==void 0&&S.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),T===!0&&(D=2),y===!0&&(D=3);let H=d.attributes.position.count*D,z=1;H>e.maxTextureSize&&(z=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const P=new Float32Array(H*z*4*m),F=new Kx(P,H,z,m);F.type=Aa,F.needsUpdate=!0;const R=D*4;for(let I=0;I<m;I++){const it=g[I],st=U[I],pt=L[I],ct=H*z*4*I;for(let X=0;X<it.count;X++){const rt=X*R;E===!0&&(l.fromBufferAttribute(it,X),P[ct+rt+0]=l.x,P[ct+rt+1]=l.y,P[ct+rt+2]=l.z,P[ct+rt+3]=0),T===!0&&(l.fromBufferAttribute(st,X),P[ct+rt+4]=l.x,P[ct+rt+5]=l.y,P[ct+rt+6]=l.z,P[ct+rt+7]=0),y===!0&&(l.fromBufferAttribute(pt,X),P[ct+rt+8]=l.x,P[ct+rt+9]=l.y,P[ct+rt+10]=l.z,P[ct+rt+11]=pt.itemSize===4?l.w:1)}}S={count:m,texture:F,size:new re(H,z)},s.set(d,S),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let y=0;y<x.length;y++)E+=x[y];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",x)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function e2(o,e,i,s){let l=new WeakMap;function f(p){const x=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==x&&(e.update(m),l.set(m,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==x&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,x))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==x&&(S.update(),l.set(S,x))}return m}function h(){l=new WeakMap}function d(p){const x=p.target;x.removeEventListener("dispose",d),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:f,dispose:h}}const ly=new Wn,rx=new ay(1,1),uy=new Kx,cy=new wb,fy=new ny,ox=[],lx=[],ux=new Float32Array(16),cx=new Float32Array(9),fx=new Float32Array(4);function Eo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=ox[l];if(f===void 0&&(f=new Float32Array(l),ox[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Fc(o,e){let i=lx[e];i===void 0&&(i=new Int32Array(e),lx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function n2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function i2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function a2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function s2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function r2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;fx.set(s),o.uniformMatrix2fv(this.addr,!1,fx),vn(i,s)}}function o2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;cx.set(s),o.uniformMatrix3fv(this.addr,!1,cx),vn(i,s)}}function l2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;ux.set(s),o.uniformMatrix4fv(this.addr,!1,ux),vn(i,s)}}function u2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function c2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function f2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function h2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function d2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function p2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function m2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function g2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function _2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(rx.compareFunction=Yx,f=rx):f=ly,i.setTexture2D(e||f,l)}function v2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||cy,l)}function x2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||fy,l)}function y2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||uy,l)}function S2(o){switch(o){case 5126:return n2;case 35664:return i2;case 35665:return a2;case 35666:return s2;case 35674:return r2;case 35675:return o2;case 35676:return l2;case 5124:case 35670:return u2;case 35667:case 35671:return c2;case 35668:case 35672:return f2;case 35669:case 35673:return h2;case 5125:return d2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return y2}}function M2(o,e){o.uniform1fv(this.addr,e)}function E2(o,e){const i=Eo(e,this.size,2);o.uniform2fv(this.addr,i)}function b2(o,e){const i=Eo(e,this.size,3);o.uniform3fv(this.addr,i)}function T2(o,e){const i=Eo(e,this.size,4);o.uniform4fv(this.addr,i)}function A2(o,e){const i=Eo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function C2(o,e){const i=Eo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function R2(o,e){const i=Eo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function w2(o,e){o.uniform1iv(this.addr,e)}function D2(o,e){o.uniform2iv(this.addr,e)}function N2(o,e){o.uniform3iv(this.addr,e)}function U2(o,e){o.uniform4iv(this.addr,e)}function L2(o,e){o.uniform1uiv(this.addr,e)}function O2(o,e){o.uniform2uiv(this.addr,e)}function P2(o,e){o.uniform3uiv(this.addr,e)}function z2(o,e){o.uniform4uiv(this.addr,e)}function B2(o,e,i){const s=this.cache,l=e.length,f=Fc(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||ly,f[h])}function I2(o,e,i){const s=this.cache,l=e.length,f=Fc(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||cy,f[h])}function F2(o,e,i){const s=this.cache,l=e.length,f=Fc(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||fy,f[h])}function H2(o,e,i){const s=this.cache,l=e.length,f=Fc(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||uy,f[h])}function G2(o){switch(o){case 5126:return M2;case 35664:return E2;case 35665:return b2;case 35666:return T2;case 35674:return A2;case 35675:return C2;case 35676:return R2;case 5124:case 35670:return w2;case 35667:case 35671:return D2;case 35668:case 35672:return N2;case 35669:case 35673:return U2;case 5125:return L2;case 36294:return O2;case 36295:return P2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return H2}}class V2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=S2(i.type)}}class k2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=G2(i.type)}}class j2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const qd=/(\w+)(\])?(\[|\.)?/g;function hx(o,e){o.seq.push(e),o.map[e.id]=e}function X2(o,e,i){const s=o.name,l=s.length;for(qd.lastIndex=0;;){const f=qd.exec(s),h=qd.lastIndex;let d=f[1];const p=f[2]==="]",x=f[3];if(p&&(d=d|0),x===void 0||x==="["&&h+2===l){hx(i,x===void 0?new V2(d,o,e):new k2(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new j2(d),hx(i,m)),i=m}}}class Cc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);X2(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function dx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const Y2=37297;let q2=0;function W2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const px=new ce;function Z2(o){Ue._getMatrix(px,Ue.workingColorSpace,o);const e=`mat3( ${px.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Dc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function mx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+W2(o.getShaderSource(e),h)}else return l}function K2(o,e){const i=Z2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Q2(o,e){let i;switch(e){case GE:i="Linear";break;case VE:i="Reinhard";break;case kE:i="Cineon";break;case Lx:i="ACESFilmic";break;case XE:i="AgX";break;case YE:i="Neutral";break;case jE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yc=new et;function J2(){Ue.getLuminanceCoefficients(yc);const o=yc.x.toFixed(4),e=yc.y.toFixed(4),i=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function tC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function eC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Sl(o){return o!==""}function gx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _x(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(o){return o.replace(nC,aC)}const iC=new Map;function aC(o,e){let i=he[e];if(i===void 0){const s=iC.get(e);if(s!==void 0)i=he[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Ip(i)}const sC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vx(o){return o.replace(sC,rC)}function rC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function xx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function oC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Nx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===yE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function lC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function cC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Ux:e="ENVMAP_BLENDING_MULTIPLY";break;case FE:e="ENVMAP_BLENDING_MIX";break;case HE:e="ENVMAP_BLENDING_ADD";break}return e}function fC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function hC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=oC(i),x=lC(i),v=uC(i),m=cC(i),S=fC(i),M=$2(i),E=tC(f),T=l.createProgram();let y,g,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),g.length>0&&(g+=`
`)):(y=[xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),g=[xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gs?"#define TONE_MAPPING":"",i.toneMapping!==gs?he.tonemapping_pars_fragment:"",i.toneMapping!==gs?Q2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,K2("linearToOutputTexel",i.outputColorSpace),J2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=Ip(h),h=gx(h,i),h=_x(h,i),d=Ip(d),d=gx(d,i),d=_x(d,i),h=vx(h),d=vx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",i.glslVersion===Ev?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ev?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=U+y+h,D=U+g+d,H=dx(l,l.VERTEX_SHADER,L),z=dx(l,l.FRAGMENT_SHADER,D);l.attachShader(T,H),l.attachShader(T,z),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(I){if(o.debug.checkShaderErrors){const it=l.getProgramInfoLog(T).trim(),st=l.getShaderInfoLog(H).trim(),pt=l.getShaderInfoLog(z).trim();let ct=!0,X=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,H,z);else{const rt=mx(l,H,"vertex"),Q=mx(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+it+`
`+rt+`
`+Q)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(st===""||pt==="")&&(X=!1);X&&(I.diagnostics={runnable:ct,programLog:it,vertexShader:{log:st,prefix:y},fragmentShader:{log:pt,prefix:g}})}l.deleteShader(H),l.deleteShader(z),F=new Cc(l,T),R=eC(l,T)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,Y2)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=q2++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=H,this.fragmentShader=z,this}let dC=0;class pC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new mC(e),i.set(e,s)),s}}class mC{constructor(e){this.id=dC++,this.code=e,this.usedTimes=0}}function gC(o,e,i,s,l,f,h){const d=new Kp,p=new pC,x=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return x.add(R),R===0?"uv":`uv${R}`}function y(R,C,I,it,st){const pt=it.fog,ct=st.geometry,X=R.isMeshStandardMaterial?it.environment:null,rt=(R.isMeshStandardMaterial?i:e).get(R.envMap||X),Q=rt&&rt.mapping===Pc?rt.image.height:null,yt=E[R.type];R.precision!==null&&(M=l.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const St=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Vt=St!==void 0?St.length:0;let te=0;ct.morphAttributes.position!==void 0&&(te=1),ct.morphAttributes.normal!==void 0&&(te=2),ct.morphAttributes.color!==void 0&&(te=3);let de,N,W,vt;if(yt){const Ae=Ji[yt];de=Ae.vertexShader,N=Ae.fragmentShader}else de=R.vertexShader,N=R.fragmentShader,p.update(R),W=p.getVertexShaderID(R),vt=p.getFragmentShaderID(R);const ht=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Nt=st.isInstancedMesh===!0,Ht=st.isBatchedMesh===!0,Ct=!!R.map,bt=!!R.matcap,ge=!!rt,V=!!R.aoMap,tn=!!R.lightMap,ne=!!R.bumpMap,Zt=!!R.normalMap,wt=!!R.displacementMap,pe=!!R.emissiveMap,Yt=!!R.metalnessMap,O=!!R.roughnessMap,A=R.anisotropy>0,nt=R.clearcoat>0,ut=R.dispersion>0,_t=R.iridescence>0,ft=R.sheen>0,At=R.transmission>0,Rt=A&&!!R.anisotropyMap,Lt=nt&&!!R.clearcoatMap,xe=nt&&!!R.clearcoatNormalMap,Et=nt&&!!R.clearcoatRoughnessMap,jt=_t&&!!R.iridescenceMap,Qt=_t&&!!R.iridescenceThicknessMap,ee=ft&&!!R.sheenColorMap,kt=ft&&!!R.sheenRoughnessMap,_e=!!R.specularMap,oe=!!R.specularColorMap,Ie=!!R.specularIntensityMap,k=At&&!!R.transmissionMap,Bt=At&&!!R.thicknessMap,dt=!!R.gradientMap,xt=!!R.alphaMap,It=R.alphaTest>0,Ft=!!R.alphaHash,se=!!R.extensions;let Ke=gs;R.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const xn={shaderID:yt,shaderType:R.type,shaderName:R.name,vertexShader:de,fragmentShader:N,defines:R.defines,customVertexShaderID:W,customFragmentShaderID:vt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Ht,batchingColor:Ht&&st._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&st.instanceColor!==null,instancingMorph:Nt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:xo,alphaToCoverage:!!R.alphaToCoverage,map:Ct,matcap:bt,envMap:ge,envMapMode:ge&&rt.mapping,envMapCubeUVHeight:Q,aoMap:V,lightMap:tn,bumpMap:ne,normalMap:Zt,displacementMap:S&&wt,emissiveMap:pe,normalMapObjectSpace:Zt&&R.normalMapType===KE,normalMapTangentSpace:Zt&&R.normalMapType===Xx,metalnessMap:Yt,roughnessMap:O,anisotropy:A,anisotropyMap:Rt,clearcoat:nt,clearcoatMap:Lt,clearcoatNormalMap:xe,clearcoatRoughnessMap:Et,dispersion:ut,iridescence:_t,iridescenceMap:jt,iridescenceThicknessMap:Qt,sheen:ft,sheenColorMap:ee,sheenRoughnessMap:kt,specularMap:_e,specularColorMap:oe,specularIntensityMap:Ie,transmission:At,transmissionMap:k,thicknessMap:Bt,gradientMap:dt,opaque:R.transparent===!1&&R.blending===co&&R.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:Ft,combine:R.combine,mapUv:Ct&&T(R.map.channel),aoMapUv:V&&T(R.aoMap.channel),lightMapUv:tn&&T(R.lightMap.channel),bumpMapUv:ne&&T(R.bumpMap.channel),normalMapUv:Zt&&T(R.normalMap.channel),displacementMapUv:wt&&T(R.displacementMap.channel),emissiveMapUv:pe&&T(R.emissiveMap.channel),metalnessMapUv:Yt&&T(R.metalnessMap.channel),roughnessMapUv:O&&T(R.roughnessMap.channel),anisotropyMapUv:Rt&&T(R.anisotropyMap.channel),clearcoatMapUv:Lt&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:xe&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:kt&&T(R.sheenRoughnessMap.channel),specularMapUv:_e&&T(R.specularMap.channel),specularColorMapUv:oe&&T(R.specularColorMap.channel),specularIntensityMapUv:Ie&&T(R.specularIntensityMap.channel),transmissionMapUv:k&&T(R.transmissionMap.channel),thicknessMapUv:Bt&&T(R.thicknessMap.channel),alphaMapUv:xt&&T(R.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Zt||A),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ct.attributes.uv&&(Ct||xt),fog:!!pt,useFog:R.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:te,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Ct&&R.map.isVideoTexture===!0&&Ue.getTransfer(R.map.colorSpace)===He,decodeVideoTextureEmissive:pe&&R.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(R.emissiveMap.colorSpace)===He,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ei,flipSided:R.side===qn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:se&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&R.extensions.multiDraw===!0||Ht)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return xn.vertexUv1s=x.has(1),xn.vertexUv2s=x.has(2),xn.vertexUv3s=x.has(3),x.clear(),xn}function g(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const I in R.defines)C.push(I),C.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(U(C,R),L(C,R),C.push(o.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function U(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function L(R,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),R.push(d.mask)}function D(R){const C=E[R.type];let I;if(C){const it=Ji[C];I=Gb.clone(it.uniforms)}else I=R.uniforms;return I}function H(R,C){let I;for(let it=0,st=v.length;it<st;it++){const pt=v[it];if(pt.cacheKey===C){I=pt,++I.usedTimes;break}}return I===void 0&&(I=new hC(o,C,R,f),v.push(I)),I}function z(R){if(--R.usedTimes===0){const C=v.indexOf(R);v[C]=v[v.length-1],v.pop(),R.destroy()}}function P(R){p.remove(R)}function F(){p.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:D,acquireProgram:H,releaseProgram:z,releaseShaderCache:P,programs:v,dispose:F}}function _C(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function vC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function yx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sx(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,S,M,E,T,y){let g=o[e];return g===void 0?(g={id:m.id,object:m,geometry:S,material:M,groupOrder:E,renderOrder:m.renderOrder,z:T,group:y},o[e]=g):(g.id=m.id,g.object=m,g.geometry=S,g.material=M,g.groupOrder=E,g.renderOrder=m.renderOrder,g.z=T,g.group=y),e++,g}function d(m,S,M,E,T,y){const g=h(m,S,M,E,T,y);M.transmission>0?s.push(g):M.transparent===!0?l.push(g):i.push(g)}function p(m,S,M,E,T,y){const g=h(m,S,M,E,T,y);M.transmission>0?s.unshift(g):M.transparent===!0?l.unshift(g):i.unshift(g)}function x(m,S){i.length>1&&i.sort(m||vC),s.length>1&&s.sort(S||yx),l.length>1&&l.sort(S||yx)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:x}}function xC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new Sx,o.set(s,[h])):l>=f.length?(h=new Sx,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function yC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new et,color:new De};break;case"SpotLight":i={position:new et,direction:new et,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new et,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new et,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new et,halfWidth:new et,halfHeight:new et};break}return o[e.id]=i,i}}}function SC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let MC=0;function EC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function bC(o){const e=new yC,i=SC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)s.probe.push(new et);const l=new et,f=new $e,h=new $e;function d(x){let v=0,m=0,S=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let M=0,E=0,T=0,y=0,g=0,U=0,L=0,D=0,H=0,z=0,P=0;x.sort(EC);for(let R=0,C=x.length;R<C;R++){const I=x[R],it=I.color,st=I.intensity,pt=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)v+=it.r*st,m+=it.g*st,S+=it.b*st;else if(I.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(I.sh.coefficients[X],st);P++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,Q=i.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,s.directionalShadow[M]=Q,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=I.shadow.matrix,U++}s.directional[M]=X,M++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(it).multiplyScalar(st),X.distance=pt,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,s.spot[T]=X;const rt=I.shadow;if(I.map&&(s.spotLightMap[H]=I.map,H++,rt.updateMatrices(I),I.castShadow&&z++),s.spotLightMatrix[T]=rt.matrix,I.castShadow){const Q=i.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,s.spotShadow[T]=Q,s.spotShadowMap[T]=ct,D++}T++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(it).multiplyScalar(st),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),s.rectArea[y]=X,y++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const rt=I.shadow,Q=i.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,Q.shadowCameraNear=rt.camera.near,Q.shadowCameraFar=rt.camera.far,s.pointShadow[E]=Q,s.pointShadowMap[E]=ct,s.pointShadowMatrix[E]=I.shadow.matrix,L++}s.point[E]=X,E++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(st),X.groundColor.copy(I.groundColor).multiplyScalar(st),s.hemi[g]=X,g++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=S;const F=s.hash;(F.directionalLength!==M||F.pointLength!==E||F.spotLength!==T||F.rectAreaLength!==y||F.hemiLength!==g||F.numDirectionalShadows!==U||F.numPointShadows!==L||F.numSpotShadows!==D||F.numSpotMaps!==H||F.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=y,s.point.length=E,s.hemi.length=g,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=D+H-z,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=P,F.directionalLength=M,F.pointLength=E,F.spotLength=T,F.rectAreaLength=y,F.hemiLength=g,F.numDirectionalShadows=U,F.numPointShadows=L,F.numSpotShadows=D,F.numSpotMaps=H,F.numLightProbes=P,s.version=MC++)}function p(x,v){let m=0,S=0,M=0,E=0,T=0;const y=v.matrixWorldInverse;for(let g=0,U=x.length;g<U;g++){const L=x[g];if(L.isDirectionalLight){const D=s.directional[m];D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),m++}else if(L.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const D=s.point[S];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(y),S++}else if(L.isHemisphereLight){const D=s.hemi[T];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(y),T++}}}return{setup:d,setupView:p,state:s}}function Mx(o){const e=new bC(o),i=[],s=[];function l(v){x.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const x={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:x,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function TC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Mx(o),e.set(l,[d])):f>=h.length?(d=new Mx(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const AC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CC=`uniform sampler2D shadow_pass;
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
}`;function RC(o,e,i){let s=new Qp;const l=new re,f=new re,h=new sn,d=new Kb({depthPacking:ZE}),p=new Qb,x={},v=i.maxTextureSize,m={[_s]:qn,[qn]:_s,[ei]:ei},S=new Da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:AC,fragmentShader:CC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ti;E.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new on(E,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nx;let g=this.type;this.render=function(z,P,F){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||z.length===0)return;const R=o.getRenderTarget(),C=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),it=o.state;it.setBlending(ms),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const st=g!==Ta&&this.type===Ta,pt=g===Ta&&this.type!==Ta;for(let ct=0,X=z.length;ct<X;ct++){const rt=z[ct],Q=rt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const yt=Q.getFrameExtents();if(l.multiply(yt),f.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/yt.x),l.x=f.x*yt.x,Q.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/yt.y),l.y=f.y*yt.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||pt===!0){const Vt=this.type!==Ta?{minFilter:Bi,magFilter:Bi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new nr(l.x,l.y,Vt),Q.map.texture.name=rt.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Vt=0;Vt<St;Vt++){const te=Q.getViewport(Vt);h.set(f.x*te.x,f.y*te.y,f.x*te.z,f.y*te.w),it.viewport(h),Q.updateMatrices(rt,Vt),s=Q.getFrustum(),D(P,F,Q.camera,rt,this.type)}Q.isPointLightShadow!==!0&&this.type===Ta&&U(Q,F),Q.needsUpdate=!1}g=this.type,y.needsUpdate=!1,o.setRenderTarget(R,C,I)};function U(z,P){const F=e.update(T);S.defines.VSM_SAMPLES!==z.blurSamples&&(S.defines.VSM_SAMPLES=z.blurSamples,M.defines.VSM_SAMPLES=z.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new nr(l.x,l.y)),S.uniforms.shadow_pass.value=z.map.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(P,null,F,S,T,null),M.uniforms.shadow_pass.value=z.mapPass.texture,M.uniforms.resolution.value=z.mapSize,M.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(P,null,F,M,T,null)}function L(z,P,F,R){let C=null;const I=F.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(I!==void 0)C=I;else if(C=F.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const it=C.uuid,st=P.uuid;let pt=x[it];pt===void 0&&(pt={},x[it]=pt);let ct=pt[st];ct===void 0&&(ct=C.clone(),pt[st]=ct,P.addEventListener("dispose",H)),C=ct}if(C.visible=P.visible,C.wireframe=P.wireframe,R===Ta?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:m[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,F.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const it=o.properties.get(C);it.light=F}return C}function D(z,P,F,R,C){if(z.visible===!1)return;if(z.layers.test(P.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===Ta)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,z.matrixWorld);const st=e.update(z),pt=z.material;if(Array.isArray(pt)){const ct=st.groups;for(let X=0,rt=ct.length;X<rt;X++){const Q=ct[X],yt=pt[Q.materialIndex];if(yt&&yt.visible){const St=L(z,yt,R,C);z.onBeforeShadow(o,z,P,F,st,St,Q),o.renderBufferDirect(F,null,st,St,z,Q),z.onAfterShadow(o,z,P,F,st,St,Q)}}}else if(pt.visible){const ct=L(z,pt,R,C);z.onBeforeShadow(o,z,P,F,st,ct,null),o.renderBufferDirect(F,null,st,ct,z,null),z.onAfterShadow(o,z,P,F,st,ct,null)}}const it=z.children;for(let st=0,pt=it.length;st<pt;st++)D(it[st],P,F,R,C)}function H(z){z.target.removeEventListener("dispose",H);for(const F in x){const R=x[F],C=z.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const wC={[$d]:tp,[ep]:ap,[np]:sp,[po]:ip,[tp]:$d,[ap]:ep,[sp]:np,[ip]:po};function DC(o,e){function i(){let k=!1;const Bt=new sn;let dt=null;const xt=new sn(0,0,0,0);return{setMask:function(It){dt!==It&&!k&&(o.colorMask(It,It,It,It),dt=It)},setLocked:function(It){k=It},setClear:function(It,Ft,se,Ke,xn){xn===!0&&(It*=Ke,Ft*=Ke,se*=Ke),Bt.set(It,Ft,se,Ke),xt.equals(Bt)===!1&&(o.clearColor(It,Ft,se,Ke),xt.copy(Bt))},reset:function(){k=!1,dt=null,xt.set(-1,0,0,0)}}}function s(){let k=!1,Bt=!1,dt=null,xt=null,It=null;return{setReversed:function(Ft){if(Bt!==Ft){const se=e.get("EXT_clip_control");Bt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Ke=It;It=null,this.setClear(Ke)}Bt=Ft},getReversed:function(){return Bt},setTest:function(Ft){Ft?ht(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Ft){dt!==Ft&&!k&&(o.depthMask(Ft),dt=Ft)},setFunc:function(Ft){if(Bt&&(Ft=wC[Ft]),xt!==Ft){switch(Ft){case $d:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case po:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Ft}},setLocked:function(Ft){k=Ft},setClear:function(Ft){It!==Ft&&(Bt&&(Ft=1-Ft),o.clearDepth(Ft),It=Ft)},reset:function(){k=!1,dt=null,xt=null,It=null,Bt=!1}}}function l(){let k=!1,Bt=null,dt=null,xt=null,It=null,Ft=null,se=null,Ke=null,xn=null;return{setTest:function(Ae){k||(Ae?ht(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){Bt!==Ae&&!k&&(o.stencilMask(Ae),Bt=Ae)},setFunc:function(Ae,We,yn){(dt!==Ae||xt!==We||It!==yn)&&(o.stencilFunc(Ae,We,yn),dt=Ae,xt=We,It=yn)},setOp:function(Ae,We,yn){(Ft!==Ae||se!==We||Ke!==yn)&&(o.stencilOp(Ae,We,yn),Ft=Ae,se=We,Ke=yn)},setLocked:function(Ae){k=Ae},setClear:function(Ae){xn!==Ae&&(o.clearStencil(Ae),xn=Ae)},reset:function(){k=!1,Bt=null,dt=null,xt=null,It=null,Ft=null,se=null,Ke=null,xn=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,x=new WeakMap;let v={},m={},S=new WeakMap,M=[],E=null,T=!1,y=null,g=null,U=null,L=null,D=null,H=null,z=null,P=new De(0,0,0),F=0,R=!1,C=null,I=null,it=null,st=null,pt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,rt=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=rt>=2);let yt=null,St={};const Vt=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),de=new sn().fromArray(Vt),N=new sn().fromArray(te);function W(k,Bt,dt,xt){const It=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(k,Ft),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<dt;se++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Bt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,It):o.texImage2D(Bt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,It);return Ft}const vt={};vt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(po),ne(!1),Zt(_v),ht(o.CULL_FACE),V(ms);function ht(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function Tt(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function Nt(k,Bt){return m[k]!==Bt?(o.bindFramebuffer(k,Bt),m[k]=Bt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Bt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Ht(k,Bt){let dt=M,xt=!1;if(k){dt=S.get(Bt),dt===void 0&&(dt=[],S.set(Bt,dt));const It=k.textures;if(dt.length!==It.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,se=It.length;Ft<se;Ft++)dt[Ft]=o.COLOR_ATTACHMENT0+Ft;dt.length=It.length,xt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,xt=!0);xt&&o.drawBuffers(dt)}function Ct(k){return E!==k?(o.useProgram(k),E=k,!0):!1}const bt={[Ws]:o.FUNC_ADD,[ME]:o.FUNC_SUBTRACT,[EE]:o.FUNC_REVERSE_SUBTRACT};bt[bE]=o.MIN,bt[TE]=o.MAX;const ge={[AE]:o.ZERO,[CE]:o.ONE,[RE]:o.SRC_COLOR,[Qd]:o.SRC_ALPHA,[OE]:o.SRC_ALPHA_SATURATE,[UE]:o.DST_COLOR,[DE]:o.DST_ALPHA,[wE]:o.ONE_MINUS_SRC_COLOR,[Jd]:o.ONE_MINUS_SRC_ALPHA,[LE]:o.ONE_MINUS_DST_COLOR,[NE]:o.ONE_MINUS_DST_ALPHA,[PE]:o.CONSTANT_COLOR,[zE]:o.ONE_MINUS_CONSTANT_COLOR,[BE]:o.CONSTANT_ALPHA,[IE]:o.ONE_MINUS_CONSTANT_ALPHA};function V(k,Bt,dt,xt,It,Ft,se,Ke,xn,Ae){if(k===ms){T===!0&&(Tt(o.BLEND),T=!1);return}if(T===!1&&(ht(o.BLEND),T=!0),k!==SE){if(k!==y||Ae!==R){if((g!==Ws||D!==Ws)&&(o.blendEquation(o.FUNC_ADD),g=Ws,D=Ws),Ae)switch(k){case co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vv:o.blendFunc(o.ONE,o.ONE);break;case xv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case yv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case xv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case yv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,L=null,H=null,z=null,P.set(0,0,0),F=0,y=k,R=Ae}return}It=It||Bt,Ft=Ft||dt,se=se||xt,(Bt!==g||It!==D)&&(o.blendEquationSeparate(bt[Bt],bt[It]),g=Bt,D=It),(dt!==U||xt!==L||Ft!==H||se!==z)&&(o.blendFuncSeparate(ge[dt],ge[xt],ge[Ft],ge[se]),U=dt,L=xt,H=Ft,z=se),(Ke.equals(P)===!1||xn!==F)&&(o.blendColor(Ke.r,Ke.g,Ke.b,xn),P.copy(Ke),F=xn),y=k,R=!1}function tn(k,Bt){k.side===ei?Tt(o.CULL_FACE):ht(o.CULL_FACE);let dt=k.side===qn;Bt&&(dt=!dt),ne(dt),k.blending===co&&k.transparent===!1?V(ms):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const xt=k.stencilWrite;d.setTest(xt),xt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),pe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){C!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),C=k)}function Zt(k){k!==vE?(ht(o.CULL_FACE),k!==I&&(k===_v?o.cullFace(o.BACK):k===xE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),I=k}function wt(k){k!==it&&(X&&o.lineWidth(k),it=k)}function pe(k,Bt,dt){k?(ht(o.POLYGON_OFFSET_FILL),(st!==Bt||pt!==dt)&&(o.polygonOffset(Bt,dt),st=Bt,pt=dt)):Tt(o.POLYGON_OFFSET_FILL)}function Yt(k){k?ht(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function O(k){k===void 0&&(k=o.TEXTURE0+ct-1),yt!==k&&(o.activeTexture(k),yt=k)}function A(k,Bt,dt){dt===void 0&&(yt===null?dt=o.TEXTURE0+ct-1:dt=yt);let xt=St[dt];xt===void 0&&(xt={type:void 0,texture:void 0},St[dt]=xt),(xt.type!==k||xt.texture!==Bt)&&(yt!==dt&&(o.activeTexture(dt),yt=dt),o.bindTexture(k,Bt||vt[k]),xt.type=k,xt.texture=Bt)}function nt(){const k=St[yt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ut(){try{o.compressedTexImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{o.compressedTexImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{o.texSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{o.texSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{o.texStorage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{o.texStorage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{o.texImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(){try{o.texImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(k){de.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function kt(k){N.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),N.copy(k))}function _e(k,Bt){let dt=x.get(Bt);dt===void 0&&(dt=new WeakMap,x.set(Bt,dt));let xt=dt.get(k);xt===void 0&&(xt=o.getUniformBlockIndex(Bt,k.name),dt.set(k,xt))}function oe(k,Bt){const xt=x.get(Bt).get(k);p.get(Bt)!==xt&&(o.uniformBlockBinding(Bt,xt,k.__bindingPointIndex),p.set(Bt,xt))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},m={},S=new WeakMap,M=[],E=null,T=!1,y=null,g=null,U=null,L=null,D=null,H=null,z=null,P=new De(0,0,0),F=0,R=!1,C=null,I=null,it=null,st=null,pt=null,de.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:Tt,bindFramebuffer:Nt,drawBuffers:Ht,useProgram:Ct,setBlending:V,setMaterial:tn,setFlipSided:ne,setCullFace:Zt,setLineWidth:wt,setPolygonOffset:pe,setScissorTest:Yt,activeTexture:O,bindTexture:A,unbindTexture:nt,compressedTexImage2D:ut,compressedTexImage3D:_t,texImage2D:jt,texImage3D:Qt,updateUBOMapping:_e,uniformBlockBinding:oe,texStorage2D:xe,texStorage3D:Et,texSubImage2D:ft,texSubImage3D:At,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Lt,scissor:ee,viewport:kt,reset:Ie}}function NC(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new re,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return M?new OffscreenCanvas(O,A):Uc("canvas")}function T(O,A,nt){let ut=1;const _t=Yt(O);if((_t.width>nt||_t.height>nt)&&(ut=nt/Math.max(_t.width,_t.height)),ut<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ft=Math.floor(ut*_t.width),At=Math.floor(ut*_t.height);m===void 0&&(m=E(ft,At));const Rt=A?E(ft,At):m;return Rt.width=ft,Rt.height=At,Rt.getContext("2d").drawImage(O,0,0,ft,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ft+"x"+At+")."),Rt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),O;return O}function y(O){return O.generateMipmaps}function g(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,A,nt,ut,_t=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ft=A;if(A===o.RED&&(nt===o.FLOAT&&(ft=o.R32F),nt===o.HALF_FLOAT&&(ft=o.R16F),nt===o.UNSIGNED_BYTE&&(ft=o.R8)),A===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ft=o.R8UI),nt===o.UNSIGNED_SHORT&&(ft=o.R16UI),nt===o.UNSIGNED_INT&&(ft=o.R32UI),nt===o.BYTE&&(ft=o.R8I),nt===o.SHORT&&(ft=o.R16I),nt===o.INT&&(ft=o.R32I)),A===o.RG&&(nt===o.FLOAT&&(ft=o.RG32F),nt===o.HALF_FLOAT&&(ft=o.RG16F),nt===o.UNSIGNED_BYTE&&(ft=o.RG8)),A===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ft=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ft=o.RG16UI),nt===o.UNSIGNED_INT&&(ft=o.RG32UI),nt===o.BYTE&&(ft=o.RG8I),nt===o.SHORT&&(ft=o.RG16I),nt===o.INT&&(ft=o.RG32I)),A===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),nt===o.UNSIGNED_INT&&(ft=o.RGB32UI),nt===o.BYTE&&(ft=o.RGB8I),nt===o.SHORT&&(ft=o.RGB16I),nt===o.INT&&(ft=o.RGB32I)),A===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ft=o.RGBA32UI),nt===o.BYTE&&(ft=o.RGBA8I),nt===o.SHORT&&(ft=o.RGBA16I),nt===o.INT&&(ft=o.RGBA32I)),A===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),A===o.RGBA){const At=_t?Dc:Ue.getTransfer(ut);nt===o.FLOAT&&(ft=o.RGBA32F),nt===o.HALF_FLOAT&&(ft=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ft=At===He?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function D(O,A){let nt;return O?A===null||A===er||A===_o?nt=o.DEPTH24_STENCIL8:A===Aa?nt=o.DEPTH32F_STENCIL8:A===bl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===er||A===_o?nt=o.DEPTH_COMPONENT24:A===Aa?nt=o.DEPTH_COMPONENT32F:A===bl&&(nt=o.DEPTH_COMPONENT16),nt}function H(O,A){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bi&&O.minFilter!==$i?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function z(O){const A=O.target;A.removeEventListener("dispose",z),F(A),A.isVideoTexture&&v.delete(A)}function P(O){const A=O.target;A.removeEventListener("dispose",P),C(A)}function F(O){const A=s.get(O);if(A.__webglInit===void 0)return;const nt=O.source,ut=S.get(nt);if(ut){const _t=ut[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&R(O),Object.keys(ut).length===0&&S.delete(nt)}s.remove(O)}function R(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const nt=O.source,ut=S.get(nt);delete ut[A.__cacheKey],h.memory.textures--}function C(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(A.__webglFramebuffer[ut]))for(let _t=0;_t<A.__webglFramebuffer[ut].length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[ut][_t]);else o.deleteFramebuffer(A.__webglFramebuffer[ut]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[ut])}else{if(Array.isArray(A.__webglFramebuffer))for(let ut=0;ut<A.__webglFramebuffer.length;ut++)o.deleteFramebuffer(A.__webglFramebuffer[ut]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ut=0;ut<A.__webglColorRenderbuffer.length;ut++)A.__webglColorRenderbuffer[ut]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[ut]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=O.textures;for(let ut=0,_t=nt.length;ut<_t;ut++){const ft=s.get(nt[ut]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),h.memory.textures--),s.remove(nt[ut])}s.remove(O)}let I=0;function it(){I=0}function st(){const O=I;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),I+=1,O}function pt(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ct(O,A){const nt=s.get(O);if(O.isVideoTexture&&wt(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){const ut=O.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(nt,O,A);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+A)}function X(O,A){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){N(nt,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+A)}function rt(O,A){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){N(nt,O,A);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+A)}function Q(O,A){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){W(nt,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+A)}const yt={[lp]:o.REPEAT,[Js]:o.CLAMP_TO_EDGE,[up]:o.MIRRORED_REPEAT},St={[Bi]:o.NEAREST,[qE]:o.NEAREST_MIPMAP_NEAREST,[Ju]:o.NEAREST_MIPMAP_LINEAR,[$i]:o.LINEAR,[xd]:o.LINEAR_MIPMAP_NEAREST,[$s]:o.LINEAR_MIPMAP_LINEAR},Vt={[QE]:o.NEVER,[ib]:o.ALWAYS,[JE]:o.LESS,[Yx]:o.LEQUAL,[$E]:o.EQUAL,[nb]:o.GEQUAL,[tb]:o.GREATER,[eb]:o.NOTEQUAL};function te(O,A){if(A.type===Aa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$i||A.magFilter===xd||A.magFilter===Ju||A.magFilter===$s||A.minFilter===$i||A.minFilter===xd||A.minFilter===Ju||A.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,yt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,yt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,yt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,St[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bi||A.minFilter!==Ju&&A.minFilter!==$s||A.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function de(O,A){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",z));const ut=A.source;let _t=S.get(ut);_t===void 0&&(_t={},S.set(ut,_t));const ft=pt(A);if(ft!==O.__cacheKey){_t[ft]===void 0&&(_t[ft]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),_t[ft].usedTimes++;const At=_t[O.__cacheKey];At!==void 0&&(_t[O.__cacheKey].usedTimes--,At.usedTimes===0&&R(A)),O.__cacheKey=ft,O.__webglTexture=_t[ft].texture}return nt}function N(O,A,nt){let ut=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=o.TEXTURE_3D);const _t=de(O,A),ft=A.source;i.bindTexture(ut,O.__webglTexture,o.TEXTURE0+nt);const At=s.get(ft);if(ft.version!==At.__version||_t===!0){i.activeTexture(o.TEXTURE0+nt);const Rt=Ue.getPrimaries(Ue.workingColorSpace),Lt=A.colorSpace===hs?null:Ue.getPrimaries(A.colorSpace),xe=A.colorSpace===hs||Rt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Et=T(A.image,!1,l.maxTextureSize);Et=pe(A,Et);const jt=f.convert(A.format,A.colorSpace),Qt=f.convert(A.type);let ee=L(A.internalFormat,jt,Qt,A.colorSpace,A.isVideoTexture);te(ut,A);let kt;const _e=A.mipmaps,oe=A.isVideoTexture!==!0,Ie=At.__version===void 0||_t===!0,k=ft.dataReady,Bt=H(A,Et);if(A.isDepthTexture)ee=D(A.format===vo,A.type),Ie&&(oe?i.texStorage2D(o.TEXTURE_2D,1,ee,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,ee,Et.width,Et.height,0,jt,Qt,null));else if(A.isDataTexture)if(_e.length>0){oe&&Ie&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,_e[0].width,_e[0].height);for(let dt=0,xt=_e.length;dt<xt;dt++)kt=_e[dt],oe?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,kt.width,kt.height,jt,Qt,kt.data):i.texImage2D(o.TEXTURE_2D,dt,ee,kt.width,kt.height,0,jt,Qt,kt.data);A.generateMipmaps=!1}else oe?(Ie&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,Et.width,Et.height),k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,jt,Qt,Et.data)):i.texImage2D(o.TEXTURE_2D,0,ee,Et.width,Et.height,0,jt,Qt,Et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ee,_e[0].width,_e[0].height,Et.depth);for(let dt=0,xt=_e.length;dt<xt;dt++)if(kt=_e[dt],A.format!==zi)if(jt!==null)if(oe){if(k)if(A.layerUpdates.size>0){const It=Jv(kt.width,kt.height,A.format,A.type);for(const Ft of A.layerUpdates){const se=kt.data.subarray(Ft*It/kt.data.BYTES_PER_ELEMENT,(Ft+1)*It/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,Ft,kt.width,kt.height,1,jt,se)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,kt.width,kt.height,Et.depth,jt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,ee,kt.width,kt.height,Et.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,kt.width,kt.height,Et.depth,jt,Qt,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,ee,kt.width,kt.height,Et.depth,0,jt,Qt,kt.data)}else{oe&&Ie&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,_e[0].width,_e[0].height);for(let dt=0,xt=_e.length;dt<xt;dt++)kt=_e[dt],A.format!==zi?jt!==null?oe?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,kt.width,kt.height,jt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,ee,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,kt.width,kt.height,jt,Qt,kt.data):i.texImage2D(o.TEXTURE_2D,dt,ee,kt.width,kt.height,0,jt,Qt,kt.data)}else if(A.isDataArrayTexture)if(oe){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ee,Et.width,Et.height,Et.depth),k)if(A.layerUpdates.size>0){const dt=Jv(Et.width,Et.height,A.format,A.type);for(const xt of A.layerUpdates){const It=Et.data.subarray(xt*dt/Et.data.BYTES_PER_ELEMENT,(xt+1)*dt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Et.width,Et.height,1,jt,Qt,It)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,jt,Qt,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Et.width,Et.height,Et.depth,0,jt,Qt,Et.data);else if(A.isData3DTexture)oe?(Ie&&i.texStorage3D(o.TEXTURE_3D,Bt,ee,Et.width,Et.height,Et.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,jt,Qt,Et.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Et.width,Et.height,Et.depth,0,jt,Qt,Et.data);else if(A.isFramebufferTexture){if(Ie)if(oe)i.texStorage2D(o.TEXTURE_2D,Bt,ee,Et.width,Et.height);else{let dt=Et.width,xt=Et.height;for(let It=0;It<Bt;It++)i.texImage2D(o.TEXTURE_2D,It,ee,dt,xt,0,jt,Qt,null),dt>>=1,xt>>=1}}else if(_e.length>0){if(oe&&Ie){const dt=Yt(_e[0]);i.texStorage2D(o.TEXTURE_2D,Bt,ee,dt.width,dt.height)}for(let dt=0,xt=_e.length;dt<xt;dt++)kt=_e[dt],oe?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,jt,Qt,kt):i.texImage2D(o.TEXTURE_2D,dt,ee,jt,Qt,kt);A.generateMipmaps=!1}else if(oe){if(Ie){const dt=Yt(Et);i.texStorage2D(o.TEXTURE_2D,Bt,ee,dt.width,dt.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,jt,Qt,Et)}else i.texImage2D(o.TEXTURE_2D,0,ee,jt,Qt,Et);y(A)&&g(ut),At.__version=ft.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function W(O,A,nt){if(A.image.length!==6)return;const ut=de(O,A),_t=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+nt);const ft=s.get(_t);if(_t.version!==ft.__version||ut===!0){i.activeTexture(o.TEXTURE0+nt);const At=Ue.getPrimaries(Ue.workingColorSpace),Rt=A.colorSpace===hs?null:Ue.getPrimaries(A.colorSpace),Lt=A.colorSpace===hs||At===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Et=A.image[0]&&A.image[0].isDataTexture,jt=[];for(let xt=0;xt<6;xt++)!xe&&!Et?jt[xt]=T(A.image[xt],!0,l.maxCubemapSize):jt[xt]=Et?A.image[xt].image:A.image[xt],jt[xt]=pe(A,jt[xt]);const Qt=jt[0],ee=f.convert(A.format,A.colorSpace),kt=f.convert(A.type),_e=L(A.internalFormat,ee,kt,A.colorSpace),oe=A.isVideoTexture!==!0,Ie=ft.__version===void 0||ut===!0,k=_t.dataReady;let Bt=H(A,Qt);te(o.TEXTURE_CUBE_MAP,A);let dt;if(xe){oe&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,_e,Qt.width,Qt.height);for(let xt=0;xt<6;xt++){dt=jt[xt].mipmaps;for(let It=0;It<dt.length;It++){const Ft=dt[It];A.format!==zi?ee!==null?oe?k&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Ft.width,Ft.height,ee,Ft.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,_e,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Ft.width,Ft.height,ee,kt,Ft.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,_e,Ft.width,Ft.height,0,ee,kt,Ft.data)}}}else{if(dt=A.mipmaps,oe&&Ie){dt.length>0&&Bt++;const xt=Yt(jt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,_e,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Et){oe?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,jt[xt].width,jt[xt].height,ee,kt,jt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,_e,jt[xt].width,jt[xt].height,0,ee,kt,jt[xt].data);for(let It=0;It<dt.length;It++){const se=dt[It].image[xt].image;oe?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,se.width,se.height,ee,kt,se.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,_e,se.width,se.height,0,ee,kt,se.data)}}else{oe?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ee,kt,jt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,_e,ee,kt,jt[xt]);for(let It=0;It<dt.length;It++){const Ft=dt[It];oe?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,ee,kt,Ft.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,_e,ee,kt,Ft.image[xt])}}}y(A)&&g(o.TEXTURE_CUBE_MAP),ft.__version=_t.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function vt(O,A,nt,ut,_t,ft){const At=f.convert(nt.format,nt.colorSpace),Rt=f.convert(nt.type),Lt=L(nt.internalFormat,At,Rt,nt.colorSpace),xe=s.get(A),Et=s.get(nt);if(Et.__renderTarget=A,!xe.__hasExternalTextures){const jt=Math.max(1,A.width>>ft),Qt=Math.max(1,A.height>>ft);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,ft,Lt,jt,Qt,A.depth,0,At,Rt,null):i.texImage2D(_t,ft,Lt,jt,Qt,0,At,Rt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Zt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ut,_t,Et.__webglTexture,0,ne(A)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ut,_t,Et.__webglTexture,ft),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(O,A,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const ut=A.depthTexture,_t=ut&&ut.isDepthTexture?ut.type:null,ft=D(A.stencilBuffer,_t),At=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=ne(A);Zt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt,ft,A.width,A.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt,ft,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,ft,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,At,o.RENDERBUFFER,O)}else{const ut=A.textures;for(let _t=0;_t<ut.length;_t++){const ft=ut[_t],At=f.convert(ft.format,ft.colorSpace),Rt=f.convert(ft.type),Lt=L(ft.internalFormat,At,Rt,ft.colorSpace),xe=ne(A);nt&&Zt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,xe,Lt,A.width,A.height):Zt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xe,Lt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Lt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ut=s.get(A.depthTexture);ut.__renderTarget=A,(!ut.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct(A.depthTexture,0);const _t=ut.__webglTexture,ft=ne(A);if(A.depthTexture.format===fo)Zt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0);else if(A.depthTexture.format===vo)Zt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function Nt(O){const A=s.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const ut=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",_t)};ut.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=ut}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(A.__webglFramebuffer,O)}else if(nt){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=o.createRenderbuffer(),ht(A.__webglDepthbuffer[ut],O,!1);else{const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer[ut];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,ft)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ht(A.__webglDepthbuffer,O,!1);else{const ut=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,ut,o.RENDERBUFFER,_t)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(O,A,nt){const ut=s.get(O);A!==void 0&&vt(ut.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Nt(O)}function Ct(O){const A=O.texture,nt=s.get(O),ut=s.get(A);O.addEventListener("dispose",P);const _t=O.textures,ft=O.isWebGLCubeRenderTarget===!0,At=_t.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=o.createTexture()),ut.__version=A.version,h.memory.textures++),ft){nt.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Rt]=[];for(let Lt=0;Lt<A.mipmaps.length;Lt++)nt.__webglFramebuffer[Rt][Lt]=o.createFramebuffer()}else nt.__webglFramebuffer[Rt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)nt.__webglFramebuffer[Rt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(At)for(let Rt=0,Lt=_t.length;Rt<Lt;Rt++){const xe=s.get(_t[Rt]);xe.__webglTexture===void 0&&(xe.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Zt(O)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Rt=0;Rt<_t.length;Rt++){const Lt=_t[Rt];nt.__webglColorRenderbuffer[Rt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Rt]);const xe=f.convert(Lt.format,Lt.colorSpace),Et=f.convert(Lt.type),jt=L(Lt.internalFormat,xe,Et,Lt.colorSpace,O.isXRRenderTarget===!0),Qt=ne(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,jt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Rt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Rt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(nt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){i.bindTexture(o.TEXTURE_CUBE_MAP,ut.__webglTexture),te(o.TEXTURE_CUBE_MAP,A);for(let Rt=0;Rt<6;Rt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Lt=0;Lt<A.mipmaps.length;Lt++)vt(nt.__webglFramebuffer[Rt][Lt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Lt);else vt(nt.__webglFramebuffer[Rt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);y(A)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(At){for(let Rt=0,Lt=_t.length;Rt<Lt;Rt++){const xe=_t[Rt],Et=s.get(xe);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),te(o.TEXTURE_2D,xe),vt(nt.__webglFramebuffer,O,xe,o.COLOR_ATTACHMENT0+Rt,o.TEXTURE_2D,0),y(xe)&&g(o.TEXTURE_2D)}i.unbindTexture()}else{let Rt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Rt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,ut.__webglTexture),te(Rt,A),A.mipmaps&&A.mipmaps.length>0)for(let Lt=0;Lt<A.mipmaps.length;Lt++)vt(nt.__webglFramebuffer[Lt],O,A,o.COLOR_ATTACHMENT0,Rt,Lt);else vt(nt.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Rt,0);y(A)&&g(Rt),i.unbindTexture()}O.depthBuffer&&Nt(O)}function bt(O){const A=O.textures;for(let nt=0,ut=A.length;nt<ut;nt++){const _t=A[nt];if(y(_t)){const ft=U(O),At=s.get(_t).__webglTexture;i.bindTexture(ft,At),g(ft),i.unbindTexture()}}}const ge=[],V=[];function tn(O){if(O.samples>0){if(Zt(O)===!1){const A=O.textures,nt=O.width,ut=O.height;let _t=o.COLOR_BUFFER_BIT;const ft=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=s.get(O),Rt=A.length>1;if(Rt)for(let Lt=0;Lt<A.length;Lt++)i.bindFramebuffer(o.FRAMEBUFFER,At.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,At.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Lt=0;Lt<A.length;Lt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),Rt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);const xe=s.get(A[Lt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,xe,0)}o.blitFramebuffer(0,0,nt,ut,0,0,nt,ut,_t,o.NEAREST),p===!0&&(ge.length=0,V.length=0,ge.push(o.COLOR_ATTACHMENT0+Lt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ge.push(ft),V.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ge))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Rt)for(let Lt=0;Lt<A.length;Lt++){i.bindFramebuffer(o.FRAMEBUFFER,At.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);const xe=s.get(A[Lt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,At.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,xe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ne(O){return Math.min(l.maxSamples,O.samples)}function Zt(O){const A=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(O){const A=h.render.frame;v.get(O)!==A&&(v.set(O,A),O.update())}function pe(O,A){const nt=O.colorSpace,ut=O.format,_t=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==xo&&nt!==hs&&(Ue.getTransfer(nt)===He?(ut!==zi||_t!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function Yt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(x.width=O.naturalWidth||O.width,x.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(x.width=O.displayWidth,x.height=O.displayHeight):(x.width=O.width,x.height=O.height),x}this.allocateTextureUnit=st,this.resetTextureUnits=it,this.setTexture2D=ct,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=Q,this.rebindTextures=Ht,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Zt}function UC(o,e){function i(s,l=hs){let f;const h=Ue.getTransfer(l);if(s===wa)return o.UNSIGNED_BYTE;if(s===jp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Xp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Bx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Px)return o.BYTE;if(s===zx)return o.SHORT;if(s===bl)return o.UNSIGNED_SHORT;if(s===kp)return o.INT;if(s===er)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===Al)return o.HALF_FLOAT;if(s===Ix)return o.ALPHA;if(s===Fx)return o.RGB;if(s===zi)return o.RGBA;if(s===Hx)return o.LUMINANCE;if(s===Gx)return o.LUMINANCE_ALPHA;if(s===fo)return o.DEPTH_COMPONENT;if(s===vo)return o.DEPTH_STENCIL;if(s===Vx)return o.RED;if(s===Yp)return o.RED_INTEGER;if(s===kx)return o.RG;if(s===qp)return o.RG_INTEGER;if(s===Wp)return o.RGBA_INTEGER;if(s===Mc||s===Ec||s===bc||s===Tc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===cp||s===fp||s===hp||s===dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===cp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===hp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===pp||s===mp||s===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===pp||s===mp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===_p||s===vp||s===xp||s===yp||s===Sp||s===Mp||s===Ep||s===bp||s===Tp||s===Ap||s===Cp||s===Rp||s===wp||s===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===_p)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===vp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===xp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===yp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ep)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ac||s===Np||s===Up)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Ac)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Up)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===jx||s===Lp||s===Op||s===Pp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Ac)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Lp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Op)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===_o?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const LC={type:"move"};class Wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,x=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(x&&e.hand){h=!0;for(const T of e.hand.values()){const y=i.getJointPose(T,s),g=this._getHandJoint(x,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const v=x.joints["index-finger-tip"],m=x.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,E=.005;x.inputState.pinching&&S>M+E?(x.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!x.inputState.pinching&&S<=M-E&&(x.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(LC)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),x!==null&&(x.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new ds;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const OC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PC=`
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

}`;class zC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Da({vertexShader:OC,fragmentShader:PC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new on(new Ic(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BC extends ar{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,x=null,v=null,m=null,S=null,M=null,E=null;const T=new zC,y=i.getContextAttributes();let g=null,U=null;const L=[],D=[],H=new re;let z=null;const P=new bi;P.viewport=new sn;const F=new bi;F.viewport=new sn;const R=[P,F],C=new e1;let I=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let W=L[N];return W===void 0&&(W=new Wd,L[N]=W),W.getTargetRaySpace()},this.getControllerGrip=function(N){let W=L[N];return W===void 0&&(W=new Wd,L[N]=W),W.getGripSpace()},this.getHand=function(N){let W=L[N];return W===void 0&&(W=new Wd,L[N]=W),W.getHandSpace()};function st(N){const W=D.indexOf(N.inputSource);if(W===-1)return;const vt=L[W];vt!==void 0&&(vt.update(N.inputSource,N.frame,x||h),vt.dispatchEvent({type:N.type,data:N.inputSource}))}function pt(){l.removeEventListener("select",st),l.removeEventListener("selectstart",st),l.removeEventListener("selectend",st),l.removeEventListener("squeeze",st),l.removeEventListener("squeezestart",st),l.removeEventListener("squeezeend",st),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",ct);for(let N=0;N<L.length;N++){const W=D[N];W!==null&&(D[N]=null,L[N].disconnect(W))}I=null,it=null,T.reset(),e.setRenderTarget(g),M=null,S=null,m=null,l=null,U=null,de.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(H.width,H.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){f=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||h},this.setReferenceSpace=function(N){x=N},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(g=e.getRenderTarget(),l.addEventListener("select",st),l.addEventListener("selectstart",st),l.addEventListener("selectend",st),l.addEventListener("squeeze",st),l.addEventListener("squeezestart",st),l.addEventListener("squeezeend",st),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(H),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let vt=null,ht=null,Tt=null;y.depth&&(Tt=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=y.stencil?vo:fo,ht=y.stencil?_o:er);const Nt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};m=new XRWebGLBinding(l,i),S=m.createProjectionLayer(Nt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),U=new nr(S.textureWidth,S.textureHeight,{format:zi,type:wa,depthTexture:new ay(S.textureWidth,S.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}else{const vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,vt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new nr(M.framebufferWidth,M.framebufferHeight,{format:zi,type:wa,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}U.isXRRenderTarget=!0,this.setFoveation(p),x=null,h=await l.requestReferenceSpace(d),de.setContext(l),de.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ct(N){for(let W=0;W<N.removed.length;W++){const vt=N.removed[W],ht=D.indexOf(vt);ht>=0&&(D[ht]=null,L[ht].disconnect(vt))}for(let W=0;W<N.added.length;W++){const vt=N.added[W];let ht=D.indexOf(vt);if(ht===-1){for(let Nt=0;Nt<L.length;Nt++)if(Nt>=D.length){D.push(vt),ht=Nt;break}else if(D[Nt]===null){D[Nt]=vt,ht=Nt;break}if(ht===-1)break}const Tt=L[ht];Tt&&Tt.connect(vt)}}const X=new et,rt=new et;function Q(N,W,vt){X.setFromMatrixPosition(W.matrixWorld),rt.setFromMatrixPosition(vt.matrixWorld);const ht=X.distanceTo(rt),Tt=W.projectionMatrix.elements,Nt=vt.projectionMatrix.elements,Ht=Tt[14]/(Tt[10]-1),Ct=Tt[14]/(Tt[10]+1),bt=(Tt[9]+1)/Tt[5],ge=(Tt[9]-1)/Tt[5],V=(Tt[8]-1)/Tt[0],tn=(Nt[8]+1)/Nt[0],ne=Ht*V,Zt=Ht*tn,wt=ht/(-V+tn),pe=wt*-V;if(W.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(pe),N.translateZ(wt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Tt[10]===-1)N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Yt=Ht+wt,O=Ct+wt,A=ne-pe,nt=Zt+(ht-pe),ut=bt*Ct/O*Yt,_t=ge*Ct/O*Yt;N.projectionMatrix.makePerspective(A,nt,ut,_t,Yt,O),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function yt(N,W){W===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(W.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let W=N.near,vt=N.far;T.texture!==null&&(T.depthNear>0&&(W=T.depthNear),T.depthFar>0&&(vt=T.depthFar)),C.near=F.near=P.near=W,C.far=F.far=P.far=vt,(I!==C.near||it!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,it=C.far),P.layers.mask=N.layers.mask|2,F.layers.mask=N.layers.mask|4,C.layers.mask=P.layers.mask|F.layers.mask;const ht=N.parent,Tt=C.cameras;yt(C,ht);for(let Nt=0;Nt<Tt.length;Nt++)yt(Tt[Nt],ht);Tt.length===2?Q(C,P,F):C.projectionMatrix.copy(P.projectionMatrix),St(N,C,ht)};function St(N,W,vt){vt===null?N.matrix.copy(W.matrixWorld):(N.matrix.copy(vt.matrixWorld),N.matrix.invert(),N.matrix.multiply(W.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Tl*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(N){p=N,S!==null&&(S.fixedFoveation=N),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=N)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let Vt=null;function te(N,W){if(v=W.getViewerPose(x||h),E=W,v!==null){const vt=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let ht=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,ht=!0);for(let Nt=0;Nt<vt.length;Nt++){const Ht=vt[Nt];let Ct=null;if(M!==null)Ct=M.getViewport(Ht);else{const ge=m.getViewSubImage(S,Ht);Ct=ge.viewport,Nt===0&&(e.setRenderTargetTextures(U,ge.colorTexture,S.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(U))}let bt=R[Nt];bt===void 0&&(bt=new bi,bt.layers.enable(Nt),bt.viewport=new sn,R[Nt]=bt),bt.matrix.fromArray(Ht.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Ht.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Nt===0&&(C.matrix.copy(bt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ht===!0&&C.cameras.push(bt)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Nt=m.getDepthInformation(vt[0]);Nt&&Nt.isValid&&Nt.texture&&T.init(e,Nt,l.renderState)}}for(let vt=0;vt<L.length;vt++){const ht=D[vt],Tt=L[vt];ht!==null&&Tt!==void 0&&Tt.update(ht,W,x||h)}Vt&&Vt(N,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),E=null}const de=new oy;de.setAnimationLoop(te),this.setAnimationLoop=function(N){Vt=N},this.dispose=function(){}}}const Ys=new ta,IC=new $e;function FC(o,e){function i(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function s(y,g){g.color.getRGB(y.fogColor.value,ty(o)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function l(y,g,U,L,D){g.isMeshBasicMaterial||g.isMeshLambertMaterial?f(y,g):g.isMeshToonMaterial?(f(y,g),m(y,g)):g.isMeshPhongMaterial?(f(y,g),v(y,g)):g.isMeshStandardMaterial?(f(y,g),S(y,g),g.isMeshPhysicalMaterial&&M(y,g,D)):g.isMeshMatcapMaterial?(f(y,g),E(y,g)):g.isMeshDepthMaterial?f(y,g):g.isMeshDistanceMaterial?(f(y,g),T(y,g)):g.isMeshNormalMaterial?f(y,g):g.isLineBasicMaterial?(h(y,g),g.isLineDashedMaterial&&d(y,g)):g.isPointsMaterial?p(y,g,U,L):g.isSpriteMaterial?x(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function f(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,i(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,i(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===qn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,i(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===qn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,i(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,i(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const U=e.get(g),L=U.envMap,D=U.envMapRotation;L&&(y.envMap.value=L,Ys.copy(D),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),y.envMapRotation.value.setFromMatrix4(IC.makeRotationFromEuler(Ys)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,y.aoMapTransform))}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,i(g.map,y.mapTransform))}function d(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function p(y,g,U,L){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*U,y.scale.value=L*.5,g.map&&(y.map.value=g.map,i(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function x(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,i(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function v(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function m(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function S(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function M(y,g,U){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){const U=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function HC(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,L){const D=L.program;s.uniformBlockBinding(U,D)}function x(U,L){let D=l[U.id];D===void 0&&(E(U),D=v(U),l[U.id]=D,U.addEventListener("dispose",y));const H=L.program;s.updateUBOMapping(U,H);const z=e.render.frame;f[U.id]!==z&&(S(U),f[U.id]=z)}function v(U){const L=m();U.__bindingPointIndex=L;const D=o.createBuffer(),H=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,H,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,D),D}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const L=l[U.id],D=U.uniforms,H=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let z=0,P=D.length;z<P;z++){const F=Array.isArray(D[z])?D[z]:[D[z]];for(let R=0,C=F.length;R<C;R++){const I=F[R];if(M(I,z,R,H)===!0){const it=I.__offset,st=Array.isArray(I.value)?I.value:[I.value];let pt=0;for(let ct=0;ct<st.length;ct++){const X=st[ct],rt=T(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,it+pt,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,pt),pt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,L,D,H){const z=U.value,P=L+"_"+D;if(H[P]===void 0)return typeof z=="number"||typeof z=="boolean"?H[P]=z:H[P]=z.clone(),!0;{const F=H[P];if(typeof z=="number"||typeof z=="boolean"){if(F!==z)return H[P]=z,!0}else if(F.equals(z)===!1)return F.copy(z),!0}return!1}function E(U){const L=U.uniforms;let D=0;const H=16;for(let P=0,F=L.length;P<F;P++){const R=Array.isArray(L[P])?L[P]:[L[P]];for(let C=0,I=R.length;C<I;C++){const it=R[C],st=Array.isArray(it.value)?it.value:[it.value];for(let pt=0,ct=st.length;pt<ct;pt++){const X=st[pt],rt=T(X),Q=D%H,yt=Q%rt.boundary,St=Q+yt;D+=yt,St!==0&&H-St<rt.storage&&(D+=H-St),it.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=D,D+=rt.storage}}}const z=D%H;return z>0&&(D+=H-z),U.__size=D,U.__cache={},this}function T(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function y(U){const L=U.target;L.removeEventListener("dispose",y);const D=h.indexOf(L.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete f[L.id]}function g(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},f={}}return{bind:p,update:x,dispose:g}}class GC{constructor(e={}){const{canvas:i=yb(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:x=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),T=new Int32Array(4);let y=null,g=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=gs,this.toneMappingExposure=1;const D=this;let H=!1,z=0,P=0,F=null,R=-1,C=null;const I=new sn,it=new sn;let st=null;const pt=new De(0);let ct=0,X=i.width,rt=i.height,Q=1,yt=null,St=null;const Vt=new sn(0,0,X,rt),te=new sn(0,0,X,rt);let de=!1;const N=new Qp;let W=!1,vt=!1;this.transmissionResolutionScale=1;const ht=new $e,Tt=new $e,Nt=new et,Ht=new sn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function ge(){return F===null?Q:1}let V=s;function tn(w,K){return i.getContext(w,K)}try{const w={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:x,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Vp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",It,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),V===null){const K="webgl2";if(V=tn(K,w),V===null)throw tn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ne,Zt,wt,pe,Yt,O,A,nt,ut,_t,ft,At,Rt,Lt,xe,Et,jt,Qt,ee,kt,_e,oe,Ie,k;function Bt(){ne=new KA(V),ne.init(),oe=new UC(V,ne),Zt=new jA(V,ne,e,oe),wt=new DC(V,ne),Zt.reverseDepthBuffer&&S&&wt.buffers.depth.setReversed(!0),pe=new $A(V),Yt=new _C,O=new NC(V,ne,wt,Yt,Zt,oe,pe),A=new YA(D),nt=new ZA(D),ut=new r1(V),Ie=new VA(V,ut),_t=new QA(V,ut,pe,Ie),ft=new e2(V,_t,ut,pe),ee=new t2(V,Zt,O),Et=new XA(Yt),At=new gC(D,A,nt,ne,Zt,Ie,Et),Rt=new FC(D,Yt),Lt=new xC,xe=new TC(ne),Qt=new GA(D,A,nt,wt,ft,M,p),jt=new RC(D,ft,Zt),k=new HC(V,pe,Zt,wt),kt=new kA(V,ne,pe),_e=new JA(V,ne,pe),pe.programs=At.programs,D.capabilities=Zt,D.extensions=ne,D.properties=Yt,D.renderLists=Lt,D.shadowMap=jt,D.state=wt,D.info=pe}Bt();const dt=new BC(D,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(X,rt,!1))},this.getSize=function(w){return w.set(X,rt)},this.setSize=function(w,K,ot=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,rt=K,i.width=Math.floor(w*Q),i.height=Math.floor(K*Q),ot===!0&&(i.style.width=w+"px",i.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(X*Q,rt*Q).floor()},this.setDrawingBufferSize=function(w,K,ot){X=w,rt=K,Q=ot,i.width=Math.floor(w*ot),i.height=Math.floor(K*ot),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,K,ot,lt){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,K,ot,lt),wt.viewport(I.copy(Vt).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,K,ot,lt){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,K,ot,lt),wt.scissor(it.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){wt.setScissorTest(de=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(w=!0,K=!0,ot=!0){let lt=0;if(w){let J=!1;if(F!==null){const Mt=F.texture.format;J=Mt===Wp||Mt===qp||Mt===Yp}if(J){const Mt=F.texture.type,Ut=Mt===wa||Mt===er||Mt===bl||Mt===_o||Mt===jp||Mt===Xp,Dt=Qt.getClearColor(),Pt=Qt.getClearAlpha(),Jt=Dt.r,ie=Dt.g,Kt=Dt.b;Ut?(E[0]=Jt,E[1]=ie,E[2]=Kt,E[3]=Pt,V.clearBufferuiv(V.COLOR,0,E)):(T[0]=Jt,T[1]=ie,T[2]=Kt,T[3]=Pt,V.clearBufferiv(V.COLOR,0,T))}else lt|=V.COLOR_BUFFER_BIT}K&&(lt|=V.DEPTH_BUFFER_BIT),ot&&(lt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",It,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),Qt.dispose(),Lt.dispose(),xe.dispose(),Yt.dispose(),A.dispose(),nt.dispose(),ft.dispose(),Ie.dispose(),k.dispose(),At.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Pn),dt.removeEventListener("sessionend",wl),ea.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const w=pe.autoReset,K=jt.enabled,ot=jt.autoUpdate,lt=jt.needsUpdate,J=jt.type;Bt(),pe.autoReset=w,jt.enabled=K,jt.autoUpdate=ot,jt.needsUpdate=lt,jt.type=J}function Ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){const K=w.target;K.removeEventListener("dispose",se),Ke(K)}function Ke(w){xn(w),Yt.remove(w)}function xn(w){const K=Yt.get(w).programs;K!==void 0&&(K.forEach(function(ot){At.releaseProgram(ot)}),w.isShaderMaterial&&At.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,ot,lt,J,Mt){K===null&&(K=Ct);const Ut=J.isMesh&&J.matrixWorld.determinant()<0,Dt=Hc(w,K,ot,lt,J);wt.setMaterial(lt,Ut);let Pt=ot.index,Jt=1;if(lt.wireframe===!0){if(Pt=_t.getWireframeAttribute(ot),Pt===void 0)return;Jt=2}const ie=ot.drawRange,Kt=ot.attributes.position;let Ce=ie.start*Jt,we=(ie.start+ie.count)*Jt;Mt!==null&&(Ce=Math.max(Ce,Mt.start*Jt),we=Math.min(we,(Mt.start+Mt.count)*Jt)),Pt!==null?(Ce=Math.max(Ce,0),we=Math.min(we,Pt.count)):Kt!=null&&(Ce=Math.max(Ce,0),we=Math.min(we,Kt.count));const Xe=we-Ce;if(Xe<0||Xe===1/0)return;Ie.setup(J,lt,Dt,ot,Pt);let Ve,ye=kt;if(Pt!==null&&(Ve=ut.get(Pt),ye=_e,ye.setIndex(Ve)),J.isMesh)lt.wireframe===!0?(wt.setLineWidth(lt.wireframeLinewidth*ge()),ye.setMode(V.LINES)):ye.setMode(V.TRIANGLES);else if(J.isLine){let qt=lt.linewidth;qt===void 0&&(qt=1),wt.setLineWidth(qt*ge()),J.isLineSegments?ye.setMode(V.LINES):J.isLineLoop?ye.setMode(V.LINE_LOOP):ye.setMode(V.LINE_STRIP)}else J.isPoints?ye.setMode(V.POINTS):J.isSprite&&ye.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ye.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ye.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const qt=J._multiDrawStarts,Qe=J._multiDrawCounts,Ee=J._multiDrawCount,Sn=Pt?ut.get(Pt).bytesPerElement:1,Ze=Yt.get(lt).currentProgram.getUniforms();for(let zn=0;zn<Ee;zn++)Ze.setValue(V,"_gl_DrawID",zn),ye.render(qt[zn]/Sn,Qe[zn])}else if(J.isInstancedMesh)ye.renderInstances(Ce,Xe,J.count);else if(ot.isInstancedBufferGeometry){const qt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Qe=Math.min(ot.instanceCount,qt);ye.renderInstances(Ce,Xe,Qe)}else ye.render(Ce,Xe)};function Ae(w,K,ot){w.transparent===!0&&w.side===ei&&w.forceSinglePass===!1?(w.side=qn,w.needsUpdate=!0,ia(w,K,ot),w.side=_s,w.needsUpdate=!0,ia(w,K,ot),w.side=ei):ia(w,K,ot)}this.compile=function(w,K,ot=null){ot===null&&(ot=w),g=xe.get(ot),g.init(K),L.push(g),ot.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),w!==ot&&w.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();const lt=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){const Dt=Mt[Ut];Ae(Dt,ot,J),lt.add(Dt)}else Ae(Mt,ot,J),lt.add(Mt)}),L.pop(),g=null,lt},this.compileAsync=function(w,K,ot=null){const lt=this.compile(w,K,ot);return new Promise(J=>{function Mt(){if(lt.forEach(function(Ut){Yt.get(Ut).currentProgram.isReady()&&lt.delete(Ut)}),lt.size===0){J(w);return}setTimeout(Mt,10)}ne.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let We=null;function yn(w){We&&We(w)}function Pn(){ea.stop()}function wl(){ea.start()}const ea=new oy;ea.setAnimationLoop(yn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(w){We=w,dt.setAnimationLoop(w),w===null?ea.stop():ea.start()},dt.addEventListener("sessionstart",Pn),dt.addEventListener("sessionend",wl),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(K),K=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,K,F),g=xe.get(w,L.length),g.init(K),L.push(g),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N.setFromProjectionMatrix(Tt),vt=this.localClippingEnabled,W=Et.init(this.clippingPlanes,vt),y=Lt.get(w,U.length),y.init(),U.push(y),dt.enabled===!0&&dt.isPresenting===!0){const Mt=D.xr.getDepthSensingMesh();Mt!==null&&bo(Mt,K,-1/0,D.sortObjects)}bo(w,K,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(yt,St),bt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,bt&&Qt.addToRenderList(y,w),this.info.render.frame++,W===!0&&Et.beginShadows();const ot=g.state.shadowsArray;jt.render(ot,w,K),W===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=y.opaque,J=y.transmissive;if(g.setupLights(),K.isArrayCamera){const Mt=K.cameras;if(J.length>0)for(let Ut=0,Dt=Mt.length;Ut<Dt;Ut++){const Pt=Mt[Ut];xs(lt,J,w,Pt)}bt&&Qt.render(w);for(let Ut=0,Dt=Mt.length;Ut<Dt;Ut++){const Pt=Mt[Ut];vs(y,w,Pt,Pt.viewport)}}else J.length>0&&xs(lt,J,w,K),bt&&Qt.render(w),vs(y,w,K);F!==null&&P===0&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(D,w,K),Ie.resetDefaultState(),R=-1,C=null,L.pop(),L.length>0?(g=L[L.length-1],W===!0&&Et.setGlobalState(D.clippingPlanes,g.state.camera)):g=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function bo(w,K,ot,lt){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||N.intersectsSprite(w)){lt&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);const Ut=ft.update(w),Dt=w.material;Dt.visible&&y.push(w,Ut,Dt,ot,Ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||N.intersectsObject(w))){const Ut=ft.update(w),Dt=w.material;if(lt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ht.copy(Ut.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(Dt)){const Pt=Ut.groups;for(let Jt=0,ie=Pt.length;Jt<ie;Jt++){const Kt=Pt[Jt],Ce=Dt[Kt.materialIndex];Ce&&Ce.visible&&y.push(w,Ut,Ce,ot,Ht.z,Kt)}}else Dt.visible&&y.push(w,Ut,Dt,ot,Ht.z,null)}}const Mt=w.children;for(let Ut=0,Dt=Mt.length;Ut<Dt;Ut++)bo(Mt[Ut],K,ot,lt)}function vs(w,K,ot,lt){const J=w.opaque,Mt=w.transmissive,Ut=w.transparent;g.setupLightsView(ot),W===!0&&Et.setGlobalState(D.clippingPlanes,ot),lt&&wt.viewport(I.copy(lt)),J.length>0&&na(J,K,ot),Mt.length>0&&na(Mt,K,ot),Ut.length>0&&na(Ut,K,ot),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function xs(w,K,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[lt.id]===void 0&&(g.state.transmissionRenderTarget[lt.id]=new nr(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Al:wa,minFilter:$s,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Mt=g.state.transmissionRenderTarget[lt.id],Ut=lt.viewport||I;Mt.setSize(Ut.z*D.transmissionResolutionScale,Ut.w*D.transmissionResolutionScale);const Dt=D.getRenderTarget();D.setRenderTarget(Mt),D.getClearColor(pt),ct=D.getClearAlpha(),ct<1&&D.setClearColor(16777215,.5),D.clear(),bt&&Qt.render(ot);const Pt=D.toneMapping;D.toneMapping=gs;const Jt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),g.setupLightsView(lt),W===!0&&Et.setGlobalState(D.clippingPlanes,lt),na(w,ot,lt),O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Kt=0,Ce=K.length;Kt<Ce;Kt++){const we=K[Kt],Xe=we.object,Ve=we.geometry,ye=we.material,qt=we.group;if(ye.side===ei&&Xe.layers.test(lt.layers)){const Qe=ye.side;ye.side=qn,ye.needsUpdate=!0,Fi(Xe,ot,lt,Ve,ye,qt),ye.side=Qe,ye.needsUpdate=!0,ie=!0}}ie===!0&&(O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt))}D.setRenderTarget(Dt),D.setClearColor(pt,ct),Jt!==void 0&&(lt.viewport=Jt),D.toneMapping=Pt}function na(w,K,ot){const lt=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Mt=w.length;J<Mt;J++){const Ut=w[J],Dt=Ut.object,Pt=Ut.geometry,Jt=lt===null?Ut.material:lt,ie=Ut.group;Dt.layers.test(ot.layers)&&Fi(Dt,K,ot,Pt,Jt,ie)}}function Fi(w,K,ot,lt,J,Mt){w.onBeforeRender(D,K,ot,lt,J,Mt),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(D,K,ot,lt,w,Mt),J.transparent===!0&&J.side===ei&&J.forceSinglePass===!1?(J.side=qn,J.needsUpdate=!0,D.renderBufferDirect(ot,K,lt,J,w,Mt),J.side=_s,J.needsUpdate=!0,D.renderBufferDirect(ot,K,lt,J,w,Mt),J.side=ei):D.renderBufferDirect(ot,K,lt,J,w,Mt),w.onAfterRender(D,K,ot,lt,J,Mt)}function ia(w,K,ot){K.isScene!==!0&&(K=Ct);const lt=Yt.get(w),J=g.state.lights,Mt=g.state.shadowsArray,Ut=J.state.version,Dt=At.getParameters(w,J.state,Mt,K,ot),Pt=At.getProgramCacheKey(Dt);let Jt=lt.programs;lt.environment=w.isMeshStandardMaterial?K.environment:null,lt.fog=K.fog,lt.envMap=(w.isMeshStandardMaterial?nt:A).get(w.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,Jt===void 0&&(w.addEventListener("dispose",se),Jt=new Map,lt.programs=Jt);let ie=Jt.get(Pt);if(ie!==void 0){if(lt.currentProgram===ie&&lt.lightsStateVersion===Ut)return To(w,Dt),ie}else Dt.uniforms=At.getUniforms(w),w.onBeforeCompile(Dt,D),ie=At.acquireProgram(Dt,Pt),Jt.set(Pt,ie),lt.uniforms=Dt.uniforms;const Kt=lt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Kt.clippingPlanes=Et.uniform),To(w,Dt),lt.needsLights=Ao(w),lt.lightsStateVersion=Ut,lt.needsLights&&(Kt.ambientLightColor.value=J.state.ambient,Kt.lightProbe.value=J.state.probe,Kt.directionalLights.value=J.state.directional,Kt.directionalLightShadows.value=J.state.directionalShadow,Kt.spotLights.value=J.state.spot,Kt.spotLightShadows.value=J.state.spotShadow,Kt.rectAreaLights.value=J.state.rectArea,Kt.ltc_1.value=J.state.rectAreaLTC1,Kt.ltc_2.value=J.state.rectAreaLTC2,Kt.pointLights.value=J.state.point,Kt.pointLightShadows.value=J.state.pointShadow,Kt.hemisphereLights.value=J.state.hemi,Kt.directionalShadowMap.value=J.state.directionalShadowMap,Kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Kt.spotShadowMap.value=J.state.spotShadowMap,Kt.spotLightMatrix.value=J.state.spotLightMatrix,Kt.spotLightMap.value=J.state.spotLightMap,Kt.pointShadowMap.value=J.state.pointShadowMap,Kt.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=ie,lt.uniformsList=null,ie}function Na(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=Cc.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function To(w,K){const ot=Yt.get(w);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function Hc(w,K,ot,lt,J){K.isScene!==!0&&(K=Ct),O.resetTextureUnits();const Mt=K.fog,Ut=lt.isMeshStandardMaterial?K.environment:null,Dt=F===null?D.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xo,Pt=(lt.isMeshStandardMaterial?nt:A).get(lt.envMap||Ut),Jt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ie=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!ot.morphAttributes.position,Ce=!!ot.morphAttributes.normal,we=!!ot.morphAttributes.color;let Xe=gs;lt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Xe=D.toneMapping);const Ve=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ye=Ve!==void 0?Ve.length:0,qt=Yt.get(lt),Qe=g.state.lights;if(W===!0&&(vt===!0||w!==C)){const An=w===C&&lt.id===R;Et.setState(lt,w,An)}let Ee=!1;lt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Qe.state.version||qt.outputColorSpace!==Dt||J.isBatchedMesh&&qt.batching===!1||!J.isBatchedMesh&&qt.batching===!0||J.isBatchedMesh&&qt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&qt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&qt.instancing===!1||!J.isInstancedMesh&&qt.instancing===!0||J.isSkinnedMesh&&qt.skinning===!1||!J.isSkinnedMesh&&qt.skinning===!0||J.isInstancedMesh&&qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qt.instancingMorph===!1&&J.morphTexture!==null||qt.envMap!==Pt||lt.fog===!0&&qt.fog!==Mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Et.numPlanes||qt.numIntersection!==Et.numIntersection)||qt.vertexAlphas!==Jt||qt.vertexTangents!==ie||qt.morphTargets!==Kt||qt.morphNormals!==Ce||qt.morphColors!==we||qt.toneMapping!==Xe||qt.morphTargetsCount!==ye)&&(Ee=!0):(Ee=!0,qt.__version=lt.version);let Sn=qt.currentProgram;Ee===!0&&(Sn=ia(lt,K,J));let Ze=!1,zn=!1,Ua=!1;const ke=Sn.getUniforms(),ln=qt.uniforms;if(wt.useProgram(Sn.program)&&(Ze=!0,zn=!0,Ua=!0),lt.id!==R&&(R=lt.id,zn=!0),Ze||C!==w){wt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),Mb(ht),Eb(ht),ke.setValue(V,"projectionMatrix",ht)):ke.setValue(V,"projectionMatrix",w.projectionMatrix),ke.setValue(V,"viewMatrix",w.matrixWorldInverse);const Cn=ke.map.cameraPosition;Cn!==void 0&&Cn.setValue(V,Nt.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&ke.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ke.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,zn=!0,Ua=!0)}if(J.isSkinnedMesh){ke.setOptional(V,J,"bindMatrix"),ke.setOptional(V,J,"bindMatrixInverse");const An=J.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),ke.setValue(V,"boneTexture",An.boneTexture,O))}J.isBatchedMesh&&(ke.setOptional(V,J,"batchingTexture"),ke.setValue(V,"batchingTexture",J._matricesTexture,O),ke.setOptional(V,J,"batchingIdTexture"),ke.setValue(V,"batchingIdTexture",J._indirectTexture,O),ke.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&ke.setValue(V,"batchingColorTexture",J._colorsTexture,O));const pn=ot.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ee.update(J,ot,Sn),(zn||qt.receiveShadow!==J.receiveShadow)&&(qt.receiveShadow=J.receiveShadow,ke.setValue(V,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(ln.envMap.value=Pt,ln.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&K.environment!==null&&(ln.envMapIntensity.value=K.environmentIntensity),zn&&(ke.setValue(V,"toneMappingExposure",D.toneMappingExposure),qt.needsLights&&Dl(ln,Ua),Mt&&lt.fog===!0&&Rt.refreshFogUniforms(ln,Mt),Rt.refreshMaterialUniforms(ln,lt,Q,rt,g.state.transmissionRenderTarget[w.id]),Cc.upload(V,Na(qt),ln,O)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Cc.upload(V,Na(qt),ln,O),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ke.setValue(V,"center",J.center),ke.setValue(V,"modelViewMatrix",J.modelViewMatrix),ke.setValue(V,"normalMatrix",J.normalMatrix),ke.setValue(V,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const An=lt.uniformsGroups;for(let Cn=0,sr=An.length;Cn<sr;Cn++){const aa=An[Cn];k.update(aa,Sn),k.bind(aa,Sn)}}return Sn}function Dl(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function Ao(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,K,ot){Yt.get(w.texture).__webglTexture=K,Yt.get(w.depthTexture).__webglTexture=ot;const lt=Yt.get(w);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ot===void 0,lt.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,K){const ot=Yt.get(w);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0};const ys=V.createFramebuffer();this.setRenderTarget=function(w,K=0,ot=0){F=w,z=K,P=ot;let lt=!0,J=null,Mt=!1,Ut=!1;if(w){const Pt=Yt.get(w);if(Pt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(V.FRAMEBUFFER,null),lt=!1;else if(Pt.__webglFramebuffer===void 0)O.setupRenderTarget(w);else if(Pt.__hasExternalTextures)O.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Kt=w.depthTexture;if(Pt.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(w.width!==Kt.image.width||w.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(w)}}const Jt=w.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ut=!0);const ie=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ie[K])?J=ie[K][ot]:J=ie[K],Mt=!0):w.samples>0&&O.useMultisampledRTT(w)===!1?J=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(ie)?J=ie[ot]:J=ie,I.copy(w.viewport),it.copy(w.scissor),st=w.scissorTest}else I.copy(Vt).multiplyScalar(Q).floor(),it.copy(te).multiplyScalar(Q).floor(),st=de;if(ot!==0&&(J=ys),wt.bindFramebuffer(V.FRAMEBUFFER,J)&&lt&&wt.drawBuffers(w,J),wt.viewport(I),wt.scissor(it),wt.setScissorTest(st),Mt){const Pt=Yt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt.__webglTexture,ot)}else if(Ut){const Pt=Yt.get(w.texture),Jt=K;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,ot,Jt)}else if(w!==null&&ot!==0){const Pt=Yt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,ot)}R=-1},this.readRenderTargetPixels=function(w,K,ot,lt,J,Mt,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt){wt.bindFramebuffer(V.FRAMEBUFFER,Dt);try{const Pt=w.texture,Jt=Pt.format,ie=Pt.type;if(!Zt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-lt&&ot>=0&&ot<=w.height-J&&V.readPixels(K,ot,lt,J,oe.convert(Jt),oe.convert(ie),Mt)}finally{const Pt=F!==null?Yt.get(F).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,K,ot,lt,J,Mt,Ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt){const Pt=w.texture,Jt=Pt.format,ie=Pt.type;if(!Zt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=w.width-lt&&ot>=0&&ot<=w.height-J){wt.bindFramebuffer(V.FRAMEBUFFER,Dt);const Kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(K,ot,lt,J,oe.convert(Jt),oe.convert(ie),0);const Ce=F!==null?Yt.get(F).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,Ce);const we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Sb(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.deleteBuffer(Kt),V.deleteSync(we),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,K=null,ot=0){w.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1]);const lt=Math.pow(2,-ot),J=Math.floor(w.image.width*lt),Mt=Math.floor(w.image.height*lt),Ut=K!==null?K.x:0,Dt=K!==null?K.y:0;O.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,ot,0,0,Ut,Dt,J,Mt),wt.unbindTexture()};const Gc=V.createFramebuffer(),Nl=V.createFramebuffer();this.copyTextureToTexture=function(w,K,ot=null,lt=null,J=0,Mt=null){w.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,w=arguments[1],K=arguments[2],Mt=arguments[3]||0,ot=null),Mt===null&&(J!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=J,J=0):Mt=0);let Ut,Dt,Pt,Jt,ie,Kt,Ce,we,Xe;const Ve=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(ot!==null)Ut=ot.max.x-ot.min.x,Dt=ot.max.y-ot.min.y,Pt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,ie=ot.min.y,Kt=ot.isBox3?ot.min.z:0;else{const pn=Math.pow(2,-J);Ut=Math.floor(Ve.width*pn),Dt=Math.floor(Ve.height*pn),w.isDataArrayTexture?Pt=Ve.depth:w.isData3DTexture?Pt=Math.floor(Ve.depth*pn):Pt=1,Jt=0,ie=0,Kt=0}lt!==null?(Ce=lt.x,we=lt.y,Xe=lt.z):(Ce=0,we=0,Xe=0);const ye=oe.convert(K.format),qt=oe.convert(K.type);let Qe;K.isData3DTexture?(O.setTexture3D(K,0),Qe=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(O.setTexture2DArray(K,0),Qe=V.TEXTURE_2D_ARRAY):(O.setTexture2D(K,0),Qe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const Ee=V.getParameter(V.UNPACK_ROW_LENGTH),Sn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ze=V.getParameter(V.UNPACK_SKIP_PIXELS),zn=V.getParameter(V.UNPACK_SKIP_ROWS),Ua=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ve.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ve.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);const ke=w.isDataArrayTexture||w.isData3DTexture,ln=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){const pn=Yt.get(w),An=Yt.get(K),Cn=Yt.get(pn.__renderTarget),sr=Yt.get(An.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,Cn.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let aa=0;aa<Pt;aa++)ke&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,J,Kt+aa),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(K).__webglTexture,Mt,Xe+aa)),V.blitFramebuffer(Jt,ie,Ut,Dt,Ce,we,Ut,Dt,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||Yt.has(w)){const pn=Yt.get(w),An=Yt.get(K);wt.bindFramebuffer(V.READ_FRAMEBUFFER,Gc),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Nl);for(let Cn=0;Cn<Pt;Cn++)ke?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,J,Kt+Cn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,J),ln?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,An.__webglTexture,Mt,Xe+Cn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,An.__webglTexture,Mt),J!==0?V.blitFramebuffer(Jt,ie,Ut,Dt,Ce,we,Ut,Dt,V.COLOR_BUFFER_BIT,V.NEAREST):ln?V.copyTexSubImage3D(Qe,Mt,Ce,we,Xe+Cn,Jt,ie,Ut,Dt):V.copyTexSubImage2D(Qe,Mt,Ce,we,Jt,ie,Ut,Dt);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ln?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Qe,Mt,Ce,we,Xe,Ut,Dt,Pt,ye,qt,Ve.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Qe,Mt,Ce,we,Xe,Ut,Dt,Pt,ye,Ve.data):V.texSubImage3D(Qe,Mt,Ce,we,Xe,Ut,Dt,Pt,ye,qt,Ve):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,Ce,we,Ut,Dt,ye,qt,Ve.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,Ce,we,Ve.width,Ve.height,ye,Ve.data):V.texSubImage2D(V.TEXTURE_2D,Mt,Ce,we,Ut,Dt,ye,qt,Ve);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Sn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,zn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ua),Mt===0&&K.generateMipmaps&&V.generateMipmap(Qe),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,K,ot=null,lt=null,J=0){return w.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,lt=arguments[1]||null,w=arguments[2],K=arguments[3],J=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,K,ot,lt,J)},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&O.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?O.setTextureCube(w,0):w.isData3DTexture?O.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?O.setTexture2DArray(w,0):O.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){z=0,P=0,F=null,wt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const Ex={type:"change"},$p={type:"start"},hy={type:"end"},Sc=new Bc,bx=new fs,VC=Math.cos(70*qx.DEG2RAD),gn=new et,ti=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zd=1e-6;class kC extends a1{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new et,this.cursor=new et,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:uo.ROTATE,MIDDLE:uo.DOLLY,RIGHT:uo.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new et,this._lastQuaternion=new ir,this._lastTargetPosition=new et,this._quat=new ir().setFromUnitVectors(e.up,new et(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qv,this._sphericalDelta=new Qv,this._scale=1,this._panOffset=new et,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new et,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=XC.bind(this),this._onPointerDown=jC.bind(this),this._onPointerUp=YC.bind(this),this._onContextMenu=$C.bind(this),this._onMouseWheel=ZC.bind(this),this._onKeyDown=KC.bind(this),this._onTouchStart=QC.bind(this),this._onTouchMove=JC.bind(this),this._onMouseDown=qC.bind(this),this._onMouseMove=WC.bind(this),this._interceptControlDown=tR.bind(this),this._interceptControlUp=eR.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ex),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new et(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const x=new et(this._mouse.x,this._mouse.y,0);x.unproject(this.object),this.object.position.sub(x).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<VC?this.object.lookAt(this.target):(bx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(bx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zd||this._lastTargetPosition.distanceToSquared(this.target)>Zd?(this.dispatchEvent(Ex),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;gn.copy(l).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new re,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function jC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function XC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function YC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hy),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function qC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case uo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case uo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case uo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent($p)}function WC(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function ZC(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent($p),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(hy))}function KC(o){this.enabled!==!1&&this._handleKeyDown(o)}function QC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent($p)}function JC(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function $C(o){this.enabled!==!1&&o.preventDefault()}function tR(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eR(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Rc=[{regionId:"kuroshio",lat:34,lng:138,rx:14,ry:9,rot:-.4,seed:11,roughness:.35},{regionId:"kuroshio",lat:23,lng:126,rx:9,ry:7,rot:.3,seed:12,roughness:.4},{regionId:"kuroshio",lat:40,lng:148,rx:8,ry:6,rot:-.2,seed:13,roughness:.35},{regionId:"kuroshio",lat:15,lng:118,rx:7,ry:5,rot:.5,seed:14,roughness:.4},{regionId:"kirimine",lat:46,lng:18,rx:24,ry:14,rot:.15,seed:21,roughness:.32},{regionId:"kirimine",lat:38,lng:35,rx:16,ry:10,rot:-.2,seed:22,roughness:.28},{regionId:"kirimine",lat:52,lng:0,rx:12,ry:8,rot:.4,seed:23,roughness:.34},{regionId:"midori",lat:6,lng:86,rx:22,ry:14,rot:-.15,seed:31,roughness:.3},{regionId:"midori",lat:-8,lng:76,rx:14,ry:10,rot:.25,seed:32,roughness:.34},{regionId:"midori",lat:14,lng:100,rx:12,ry:9,rot:-.3,seed:33,roughness:.36},{regionId:"shirasabaku",lat:14,lng:20,rx:24,ry:14,rot:.08,seed:41,roughness:.24},{regionId:"shirasabaku",lat:2,lng:10,rx:14,ry:11,rot:-.25,seed:42,roughness:.28},{regionId:"shirasabaku",lat:20,lng:42,rx:13,ry:9,rot:.2,seed:43,roughness:.25},{regionId:"shiten",lat:20,lng:-92,rx:20,ry:14,rot:-.35,seed:51,roughness:.33},{regionId:"shiten",lat:2,lng:-80,rx:15,ry:12,rot:.2,seed:52,roughness:.35},{regionId:"shiten",lat:-16,lng:-68,rx:14,ry:14,rot:-.15,seed:53,roughness:.32},{regionId:"shiten",lat:34,lng:-108,rx:14,ry:9,rot:.3,seed:54,roughness:.35},{regionId:"hyokan",lat:70,lng:-36,rx:32,ry:10,rot:.05,seed:61,roughness:.36},{regionId:"hyokan",lat:66,lng:64,rx:28,ry:9,rot:-.05,seed:62,roughness:.36},{regionId:"hyokan",lat:72,lng:-130,rx:24,ry:8,rot:.1,seed:63,roughness:.35},{regionId:"shinen",lat:-35,lng:140,rx:16,ry:10,rot:-.2,seed:71,roughness:.42},{regionId:"shinen",lat:-42,lng:122,rx:9,ry:6,rot:.3,seed:72,roughness:.45},{regionId:"shinen",lat:-38,lng:-140,rx:11,ry:7,rot:.15,seed:73,roughness:.42},{regionId:"shinen",lat:-44,lng:-24,rx:10,ry:6,rot:-.3,seed:74,roughness:.42}];function nR(o,e){return Math.sin(o*3+e*1.7)*.45+Math.cos(o*5-e*2.3)*.3+Math.sin(o*9+e*4.1)*.25}function dy(o,e,i){let s=e-i.lng;s>180&&(s-=360),s<-180&&(s+=360);const l=o-i.lat,f=Math.cos(i.rot),h=Math.sin(i.rot),d=s*f-l*h,p=s*h+l*f,x=d/i.rx,v=p/i.ry,m=Math.sqrt(x*x+v*v);if(m>1.6)return 0;const S=Math.atan2(v,x);return 1+nR(S,i.seed)*i.roughness-m}function py(o){let e=-999,i=null;for(const h of Rc){const d=dy(o.lat,o.lng,h);d>e&&(e=d,i=h.regionId)}if(e>.04&&i){const h=ps.find(p=>p.id===i)??gv,d=iR(o,h);return{region:h,isLand:!0,subLocation:d}}let l=ps[0],f=1/0;for(const h of ps){const d=Math.hypot(o.lat-h.center.lat,o.lng-h.center.lng);d<f&&(f=d,l=h)}return{region:gv,isLand:!1,subLocation:`Perairan dekat ${l.name}`}}function iR(o,e){if(e.landmarks.length===0)return e.name;let i=e.landmarks[0],s=1/0;for(const l of e.landmarks){const f=Math.hypot(o.lat-l.lat,o.lng-l.lng);f<s&&(s=f,i=l)}return s<5?`${i.name} (${i.japanese})`:`Sekitar ${i.name} (${i.japanese})`}function aR(o=2048,e=1024){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d"),l=document.createElement("canvas");l.width=o,l.height=e;const f=l.getContext("2d"),h=s.createLinearGradient(0,0,0,e);h.addColorStop(0,"#DFD8C8"),h.addColorStop(.5,"#EAE2D0"),h.addColorStop(1,"#DDD4C0"),s.fillStyle=h,s.fillRect(0,0,o,e),f.fillStyle="#202020",f.fillRect(0,0,o,e),s.fillStyle="rgba(72, 60, 44, 0.025)";for(let M=0;M<6500;M++){const E=Math.sin(M*12.9898)*43758.5453%1,T=Math.sin(M*78.233)*43758.5453%1,y=Math.abs(E)*o,g=Math.abs(T)*e;s.fillRect(y,g,2+M%4,1)}s.strokeStyle="rgba(58, 52, 44, 0.055)",s.lineWidth=1;for(let M=40;M<e;M+=64)for(let E=M%128===0?0:32;E<o;E+=64)s.beginPath(),s.arc(E,M,22,Math.PI*1.15,Math.PI*1.85),s.stroke();s.strokeStyle="rgba(45, 39, 34, 0.11)",s.lineWidth=1;for(let M=-180;M<=180;M+=30){const E=(M+180)/360*o;s.beginPath(),s.moveTo(E,0),s.lineTo(E,e),s.stroke()}for(let M=-60;M<=60;M+=30){const E=(90-M)/180*e;s.beginPath(),s.moveTo(0,E),s.lineTo(o,E),s.stroke()}s.strokeStyle="rgba(180, 70, 50, 0.18)",s.setLineDash([8,6]),s.beginPath(),s.moveTo(0,e/2),s.lineTo(o,e/2),s.stroke(),s.setLineDash([]);const d=[[{lat:33,lng:138},{lat:8,lng:92}],[{lat:8,lng:92},{lat:16,lng:22}],[{lat:16,lng:22},{lat:46,lng:18}],[{lat:46,lng:18},{lat:22,lng:-94}],[{lat:22,lng:-94},{lat:-34,lng:146}],[{lat:48,lng:14},{lat:70,lng:-36}]];s.strokeStyle="rgba(160, 62, 44, 0.24)",s.lineWidth=1.5,s.setLineDash([5,7]);for(const[M,E]of d){const T=(M.lng+180)/360*o,y=(90-M.lat)/180*e,g=(E.lng+180)/360*o,U=(90-E.lat)/180*e;Math.abs(T-g)<o*.55&&(s.beginPath(),s.moveTo(T,y),s.quadraticCurveTo((T+g)/2,(y+U)/2-40,g,U),s.stroke())}s.setLineDash([]);const p=s.getImageData(0,0,o,e),x=f.getImageData(0,0,o,e),v=p.data,m=x.data,S=new Map;for(const M of ps){const E=M.landTint.replace("#","");S.set(M.id,[parseInt(E.slice(0,2),16),parseInt(E.slice(2,4),16),parseInt(E.slice(4,6),16)])}for(let M=0;M<e;M++){const E=90-M/e*180;for(let T=0;T<o;T++){const y=T/o*360-180;let g=-999,U=null;for(let D=0;D<Rc.length;D++){const H=dy(E,y,Rc[D]);H>g&&(g=H,U=Rc[D].regionId)}const L=(M*o+T)*4;if(g>-.05&&g<=.04&&(v[L]=Math.max(0,v[L]-18),v[L+1]=Math.max(0,v[L+1]-16),v[L+2]=Math.max(0,v[L+2]-12)),g>.04&&g<=.075)v[L]=44,v[L+1]=39,v[L+2]=35,m[L]=110,m[L+1]=110,m[L+2]=110;else if(g>.075&&U){const D=S.get(U)??[210,200,180];if(g>.22&&g<.24||g>.42&&g<.44||g>.62&&g<.64)v[L]=Math.max(0,D[0]-48),v[L+1]=Math.max(0,D[1]-45),v[L+2]=Math.max(0,D[2]-40);else{const P=Math.min(20,g*26);v[L]=Math.min(255,D[0]+P),v[L+1]=Math.min(255,D[1]+P),v[L+2]=Math.min(255,D[2]+P*.8)}const z=Math.min(255,Math.floor(125+g*150));m[L]=z,m[L+1]=z,m[L+2]=z}}}s.putImageData(p,0,0),f.putImageData(x,0,0),s.textAlign="center";for(const M of ps){const E=(M.center.lng+180)/360*o,T=(90-M.center.lat)/180*e;s.strokeStyle="rgba(44, 39, 35, 0.38)",s.lineWidth=1.6;for(let y=-1;y<=1;y++){const g=E+y*22,U=T-18+Math.abs(y)*6;s.beginPath(),s.moveTo(g-10,U+8),s.lineTo(g,U),s.lineTo(g+10,U+8),s.stroke()}s.font='600 20px "Noto Serif JP", serif',s.fillStyle="rgba(38, 32, 28, 0.72)",s.fillText(M.japaneseName,E,T+16),s.font='500 11px "Zen Kaku Gothic New", sans-serif',s.fillStyle="rgba(65, 55, 45, 0.65)",s.fillText(M.romaji.toUpperCase(),E,T+32);for(const y of M.landmarks){const g=(y.lng+180)/360*o,U=(90-y.lat)/180*e;s.fillStyle="rgba(180, 65, 45, 0.75)",s.beginPath(),s.arc(g,U,3.2,0,Math.PI*2),s.fill(),s.font='400 11px "Noto Serif JP", serif',s.fillStyle="rgba(42, 36, 30, 0.65)",s.fillText(y.japanese,g,U-8)}}return{colorCanvas:i,bumpCanvas:l}}const ba=2.2;function Kd(o,e,i){const s=(90-o)*(Math.PI/180),l=(e+180)*(Math.PI/180),f=-i*Math.sin(s)*Math.cos(l),h=i*Math.sin(s)*Math.sin(l),d=i*Math.cos(s);return new et(f,d,h)}function Tx(o){const e=o.clone().normalize(),i=90-Math.acos(qx.clamp(e.y,-1,1))*(180/Math.PI);let l=Math.atan2(e.z,-e.x)*(180/Math.PI)-180;return l<-180&&(l+=360),l>180&&(l-=360),{lat:Number(i.toFixed(2)),lng:Number(l.toFixed(2))}}const sR=({stories:o,selectedStoryId:e,draftCoordinates:i,isPinningMode:s,focusCoordinates:l,autoRotate:f,onSelectStory:h,onHoverCoordinates:d,onPickCoordinates:p})=>{const x=fe.useRef(null),v=fe.useRef({onSelectStory:h,onHoverCoordinates:d,onPickCoordinates:p});v.current={onSelectStory:h,onHoverCoordinates:d,onPickCoordinates:p};const m=fe.useRef(s);m.current=s;const S=fe.useRef(f);S.current=f;const M=fe.useRef(o);M.current=o;const E=fe.useRef(null);return fe.useEffect(()=>{const T=x.current;if(!T)return;const y=T.clientWidth,g=T.clientHeight,U=new Yb;U.background=new De("#14161B");const L=new bi(42,y/g,.1,100);L.position.set(0,1.4,5.6);const D=new GC({antialias:!0,powerPreference:"high-performance"});D.setSize(y,g),D.setPixelRatio(Math.min(window.devicePixelRatio,2)),D.toneMapping=Lx,D.toneMappingExposure=1.05,T.appendChild(D.domElement);const H=new kC(L,D.domElement);H.enableDamping=!0,H.dampingFactor=.06,H.enablePan=!1,H.minDistance=3.05,H.maxDistance=7.8,H.rotateSpeed=.65,H.zoomSpeed=.85;const z=new t1("#FFF7EA",1.35);U.add(z);const P=new qv("#FFF0D6",1.25);P.position.set(6,5,6),U.add(P);const F=new qv("#93A8C4",.55);F.position.set(-6,-3,-5),U.add(F);const{colorCanvas:R,bumpCanvas:C}=aR(2048,1024),I=new jv(R);I.colorSpace=di,I.anisotropy=8;const it=new jv(C),st=new Ks(ba,96,64),pt=new Hd({map:I,bumpMap:it,bumpScale:.032,roughness:.88,metalness:.04}),ct=new on(st,pt);U.add(ct);const X=new Ks(ba*1.045,64,48),rt=new Da({transparent:!0,side:qn,depthWrite:!1,vertexShader:`
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
          gl_FragColor = vec4(0.88, 0.78, 0.60, 0.35) * intensity;
        }
      `});U.add(new on(X,rt));const Q=new Zs(ba*1.26,ba*1.264,128),yt=new Qi({color:"#B68D40",transparent:!0,opacity:.22,side:ei}),St=new on(Q,yt);St.rotation.x=Math.PI/2.25,St.rotation.y=.2,U.add(St);const Vt=new Zs(ba*1.34,ba*1.343,128),te=new Qi({color:"#C84B31",transparent:!0,opacity:.14,side:ei}),de=new on(Vt,te);de.rotation.x=Math.PI/1.75,de.rotation.y=-.35,U.add(de);const N=650,W=new Float32Array(N*3);for(let ut=0;ut<N;ut++){const _t=14+Math.random()*20,ft=Math.random()*Math.PI*2,At=Math.acos(2*Math.random()-1);W[ut*3]=_t*Math.sin(At)*Math.cos(ft),W[ut*3+1]=_t*Math.sin(At)*Math.sin(ft),W[ut*3+2]=_t*Math.cos(At)}const vt=new Ti;vt.setAttribute("position",new Ii(W,3));const ht=new iy({color:"#E8DEC8",size:.055,transparent:!0,opacity:.45});U.add(new Zb(vt,ht));const Tt=new ds;U.add(Tt);const Nt=new ds;U.add(Nt);const Ht=new Zs(.032,.048,32),Ct=new Qi({color:"#C84B31",side:ei,transparent:!0,opacity:.85}),bt=new on(Ht,Ct);bt.visible=!1,U.add(bt),E.current={scene:U,camera:L,controls:H,globeMesh:ct,pinsGroup:Tt,draftPinGroup:Nt,reticleMesh:bt,flyTarget:null};const ge=new i1,V=new re;let tn={x:0,y:0};const ne=ut=>{const _t=D.domElement.getBoundingClientRect();V.x=(ut.clientX-_t.left)/_t.width*2-1,V.y=-((ut.clientY-_t.top)/_t.height)*2+1},Zt=ut=>{tn={x:ut.clientX,y:ut.clientY},E.current&&(E.current.flyTarget=null)},wt=ut=>{if(ne(ut),ge.setFromCamera(V,L),ge.intersectObjects(Tt.children,!0).length>0){D.domElement.style.cursor="pointer",bt.visible=!1;return}const ft=ge.intersectObject(ct);if(ft.length>0){const At=ft[0].point,Rt=Tx(At);v.current.onHoverCoordinates(Rt);const Lt=At.clone().normalize();bt.position.copy(Lt.multiplyScalar(ba+.012)),bt.lookAt(At.clone().multiplyScalar(2)),bt.visible=!0,D.domElement.style.cursor=m.current?"crosshair":"grab"}else bt.visible=!1,v.current.onHoverCoordinates(null),D.domElement.style.cursor="default"},pe=ut=>{if(Math.hypot(ut.clientX-tn.x,ut.clientY-tn.y)>6)return;ne(ut),ge.setFromCamera(V,L);const ft=ge.intersectObjects(Tt.children,!0);if(ft.length>0){let At=ft[0].object;for(;At&&!At.userData.storyId;)At=At.parent;if(At!=null&&At.userData.storyId){const Rt=M.current.find(Lt=>Lt.id===(At==null?void 0:At.userData.storyId));if(Rt){v.current.onSelectStory(Rt);return}}}if(m.current){const At=ge.intersectObject(ct);if(At.length>0){const Rt=Tx(At[0].point);v.current.onPickCoordinates(Rt)}}};D.domElement.addEventListener("pointerdown",Zt),D.domElement.addEventListener("pointermove",wt),D.domElement.addEventListener("pointerup",pe);const Yt=()=>{if(!T)return;const ut=T.clientWidth,_t=T.clientHeight;L.aspect=ut/_t,L.updateProjectionMatrix(),D.setSize(ut,_t)};window.addEventListener("resize",Yt);let O=0;const A=new n1,nt=()=>{var _t;O=requestAnimationFrame(nt);const ut=A.getElapsedTime();if((_t=E.current)!=null&&_t.flyTarget?(L.position.lerp(E.current.flyTarget,.065),L.position.distanceTo(E.current.flyTarget)<.04&&(E.current.flyTarget=null)):S.current?(H.autoRotate=!0,H.autoRotateSpeed=.45):H.autoRotate=!1,Tt.children.forEach((ft,At)=>{const Rt=ft.getObjectByName("pin-halo");if(Rt){const Lt=1+Math.sin(ut*2.4+At)*.16;Rt.scale.set(Lt,Lt,Lt)}}),Nt.children.length>0){const ft=Nt.getObjectByName("draft-ring");if(ft){const At=1+Math.sin(ut*4)*.25;ft.scale.set(At,At,At)}}H.update(),D.render(U,L)};return nt(),()=>{cancelAnimationFrame(O),window.removeEventListener("resize",Yt),D.domElement.removeEventListener("pointerdown",Zt),D.domElement.removeEventListener("pointermove",wt),D.domElement.removeEventListener("pointerup",pe),H.dispose(),D.dispose(),I.dispose(),it.dispose(),T.contains(D.domElement)&&T.removeChild(D.domElement)}},[]),fe.useEffect(()=>{const T=E.current;if(!T)return;const{pinsGroup:y}=T;for(;y.children.length>0;)y.remove(y.children[0]);o.forEach(g=>{const U=g.id===e,L=tr[g.mood].color,D=Kd(g.coordinates.lat,g.coordinates.lng,ba),H=D.clone().normalize(),z=new ds;z.position.copy(D),z.lookAt(D.clone().multiplyScalar(2)),z.userData={storyId:g.id};const P=new Zs(U?.045:.025,U?.068:.038,24),F=new Qi({color:U?"#C84B31":L,side:ei,transparent:!0,opacity:U?.95:.7}),R=new on(P,F);R.name="pin-halo",R.position.z=.008,z.add(R);const C=U?.17:.11,I=new Lc(.004,.004,C,8);I.rotateX(Math.PI/2);const it=new Qi({color:"#2B2520"}),st=new on(I,it);st.position.z=C/2,z.add(st);const pt=new Ks(U?.044:.03,16,16),ct=new Hd({color:U?"#C84B31":L,emissive:U?"#E05A3C":L,emissiveIntensity:U?1.1:.55,roughness:.3}),X=new on(pt,ct);X.position.z=C+.015,z.add(X);const rt=new Ks(.08,8,8),Q=new Qi({visible:!1}),yt=new on(rt,Q);yt.position.z=C*.7,z.add(yt),z.position.addScaledVector(H,.002),y.add(z)})},[o,e]),fe.useEffect(()=>{const T=E.current;if(!T)return;const{draftPinGroup:y}=T;for(;y.children.length>0;)y.remove(y.children[0]);if(!i)return;const g=Kd(i.lat,i.lng,ba),U=new ds;U.position.copy(g),U.lookAt(g.clone().multiplyScalar(2));const L=new Zs(.04,.068,32),D=new Qi({color:"#C84B31",side:ei,transparent:!0,opacity:.9}),H=new on(L,D);H.name="draft-ring",H.position.z=.01,U.add(H);const z=new Ks(.038,16,16),P=new Hd({color:"#E5A93C",emissive:"#C84B31",emissiveIntensity:.9}),F=new on(z,P);F.position.z=.14,U.add(F);const R=new Lc(.005,.005,.14,8);R.rotateX(Math.PI/2);const C=new on(R,new Qi({color:"#C84B31"}));C.position.z=.07,U.add(C),y.add(U)},[i]),fe.useEffect(()=>{const T=E.current;if(!T||!l)return;const y=T.camera.position.length(),g=Math.min(y,4.3);T.flyTarget=Kd(l.lat,l.lng,g)},[l]),j.jsx("div",{ref:x,className:"w-full h-full relative select-none","aria-label":"Peta Dunia 3D Sanctum"})},rR=["心","風","月","花","海","星","夢","旅","光","森"],oR=["Haru (春)","Natsu (夏)","Aki (秋)","Fuyu (冬)"],lR=({coordinates:o,onCancel:e,onSubmit:i})=>{const s=py(o),[l,f]=fe.useState(""),[h,d]=fe.useState(""),[p,x]=fe.useState("心"),[v,m]=fe.useState(""),[S,M]=fe.useState("tenang"),[E,T]=fe.useState("Haru (春)"),[y,g]=fe.useState(""),[U,L]=fe.useState(s.subLocation),D=l.trim().length>2&&h.trim().length>1&&y.trim().length>10,H=z=>{if(z.preventDefault(),!D)return;const P=y.trim(),F=P.length>125?`${P.slice(0,122)}...`:P,R={id:`sanctum-${Date.now()}`,title:l.trim(),author:h.trim(),authorSeal:p,content:P,excerpt:F,coordinates:o,regionId:s.region.id,regionName:s.region.name,subLocation:U.trim()||s.subLocation,mood:S,season:E,createdAt:new Date().toISOString(),ageOrChapter:v.trim()||void 0,blessings:1};i(R)};return j.jsx("div",{className:"fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#14161B]/65 backdrop-blur-sm",children:j.jsxs("form",{onSubmit:H,className:"washi-panel w-full max-w-xl rounded-lg overflow-hidden flex flex-col max-h-[90vh]",children:[j.jsx("div",{className:"h-1 w-full bg-gradient-to-r from-[#C84B31] via-[#B68D40] to-[#4A6B5D]"}),j.jsxs("div",{className:"px-6 py-4 border-b border-[#342C24]/15 flex items-center justify-between",children:[j.jsxs("div",{className:"flex items-center gap-2.5",children:[j.jsx(wx,{className:"w-4 h-4 text-[#C84B31]"}),j.jsxs("div",{children:[j.jsx("h2",{className:"font-mincho text-lg font-semibold text-[#231F1B]",children:"Catat Kisah di Sanctum"}),j.jsx("p",{className:"text-[11px] text-[#786E62]",children:"聖域に記す · Mengabadikan jejak kehidupan pada koordinat dunia"})]})]}),j.jsx("button",{type:"button",onClick:e,className:"p-1.5 rounded hover:bg-[#231F1B]/10 text-[#6C6358] cursor-pointer",children:j.jsx(Dx,{className:"w-4 h-4"})})]}),j.jsxs("div",{className:"px-6 py-3 bg-[#E8DFCE]/70 border-b border-[#342C24]/10 flex flex-wrap items-center justify-between gap-2 text-xs",children:[j.jsxs("div",{className:"flex items-center gap-2",children:[j.jsx(Hp,{className:"w-4 h-4 text-[#C84B31]"}),j.jsxs("div",{children:[j.jsx("span",{className:"font-semibold text-[#231F1B]",children:s.region.name}),j.jsxs("span",{className:"text-[#786E62] ml-1.5 font-mincho",children:["(",s.region.japaneseName,")"]})]})]}),j.jsxs("div",{className:"font-mono-coord text-[11px] text-[#4A433B] bg-[#F8F3E8] px-2.5 py-1 rounded border border-[#342C24]/15",children:[Oc(o)," · ",Gp(o)]})]}),j.jsxs("div",{className:"p-6 space-y-4 overflow-y-auto text-sm",children:[j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1",children:"Judul Catatan / Kisah *"}),j.jsx("input",{type:"text",value:l,onChange:z=>f(z.target.value),placeholder:"Contoh: Pagi Pertama Setelah Hujan Reda...",className:"w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31] font-mincho text-base",required:!0})]}),j.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1",children:"Nama Penulis / Pejalan *"}),j.jsx("input",{type:"text",value:h,onChange:z=>d(z.target.value),placeholder:"Nama atau nama pena",className:"w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31]",required:!0})]}),j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1",children:"Babak Hidup (Opsional)"}),j.jsx("input",{type:"text",value:v,onChange:z=>m(z.target.value),placeholder:"Mis. Tahun ke-27 · Perjalanan",className:"w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31]"})]})]}),j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1",children:"Nama Lokasi Spesifik di Wilayah Ini"}),j.jsx("input",{type:"text",value:U,onChange:z=>L(z.target.value),className:"w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31] text-xs"})]}),j.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1.5",children:"Nuansa Perasaan (情)"}),j.jsx("div",{className:"flex flex-wrap gap-1.5",children:Object.keys(tr).map(z=>{const P=tr[z],F=S===z;return j.jsxs("button",{type:"button",onClick:()=>M(z),className:`px-2.5 py-1 rounded text-xs border transition-colors cursor-pointer ${F?"text-white border-transparent":"bg-[#FAF6EE] text-[#4A433B] border-[#342C24]/15 hover:border-[#342C24]/40"}`,style:F?{backgroundColor:P.color}:void 0,children:[P.kanji," ",P.label]},z)})})]}),j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1.5",children:"Musim Kisah (季節)"}),j.jsx("div",{className:"flex flex-wrap gap-1.5",children:oR.map(z=>j.jsx("button",{type:"button",onClick:()=>T(z),className:`px-2.5 py-1 rounded text-xs border transition-colors cursor-pointer ${E===z?"bg-[#231F1B] text-[#F3EDE0] border-[#231F1B]":"bg-[#FAF6EE] text-[#4A433B] border-[#342C24]/15 hover:border-[#342C24]/40"}`,children:z},z))})]})]}),j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1.5",children:"Pilih Cap Hanko Pribadi (印鑑)"}),j.jsx("div",{className:"flex flex-wrap gap-2",children:rR.map(z=>j.jsx("button",{type:"button",onClick:()=>x(z),className:`w-9 h-9 rounded flex items-center justify-center font-mincho text-base border transition-all cursor-pointer ${p===z?"border-2 border-[#C84B31] text-[#C84B31] bg-[#C84B31]/10 font-bold scale-105":"border-[#342C24]/20 text-[#4A433B] bg-[#FAF6EE] hover:border-[#C84B31]/50"}`,children:z},z))})]}),j.jsxs("div",{children:[j.jsx("label",{className:"block text-xs font-medium text-[#4A433B] mb-1",children:"Isi Cerita Kehidupan *"}),j.jsx("textarea",{rows:5,value:y,onChange:z=>g(z.target.value),placeholder:"Tuliskan kenangan, pelajaran hidup, atau surat yang ingin Anda titipkan di titik dunia ini...",className:"w-full px-3 py-2.5 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31] font-mincho text-[15px] leading-relaxed resize-y",required:!0})]})]}),j.jsxs("div",{className:"px-6 py-4 border-t border-[#342C24]/15 bg-[#E8DFCE]/50 flex items-center justify-end gap-3",children:[j.jsx("button",{type:"button",onClick:e,className:"px-4 py-2 rounded text-xs font-medium text-[#4A433B] hover:bg-[#231F1B]/10 cursor-pointer",children:"Batal"}),j.jsx("button",{type:"submit",disabled:!D,className:"px-5 py-2 rounded text-xs font-medium bg-[#C84B31] text-[#FAF6EE] hover:bg-[#A53720] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-sm",children:"Sematkan ke Dunia Sanctum"})]})]})})},uR=({story:o,hasBlessed:e,onBless:i,onClose:s,onFocusLocation:l})=>{const f=tr[o.mood],h=new Date(o.createdAt).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});return j.jsxs("aside",{className:"washi-panel fixed right-4 top-20 bottom-20 w-[min(430px,calc(100vw-2rem))] rounded-lg z-30 flex flex-col overflow-hidden",style:{borderColor:"rgba(52, 44, 36, 0.22)"},children:[j.jsx("div",{className:"h-1 w-full bg-gradient-to-r from-[#C84B31] via-[#B68D40] to-[#4A6B5D]"}),j.jsxs("div",{className:"px-6 pt-5 pb-4 border-b border-[#342C24]/15 flex items-start justify-between gap-4",children:[j.jsxs("div",{className:"min-w-0",children:[j.jsxs("div",{className:"flex items-center gap-2 text-xs text-[#786E62] mb-1.5",children:[j.jsxs("span",{className:"px-2 py-0.5 rounded-sm text-[11px] font-medium tracking-wide border",style:{color:f.color,borderColor:`${f.color}40`,backgroundColor:`${f.color}12`},children:[f.kanji," · ",f.label]}),j.jsx("span",{children:"·"}),j.jsx("span",{children:o.season})]}),j.jsx("h2",{className:"font-mincho text-xl font-semibold text-[#231F1B] leading-snug",children:o.title})]}),j.jsx("button",{onClick:s,className:"p-1.5 rounded hover:bg-[#231F1B]/10 text-[#6C6358] transition-colors shrink-0 cursor-pointer","aria-label":"Tutup cerita",children:j.jsx(Dx,{className:"w-4 h-4"})})]}),j.jsxs("div",{className:"px-6 py-3 bg-[#E8DFCE]/55 border-b border-[#342C24]/10 flex items-center justify-between gap-2 text-xs",children:[j.jsxs("div",{className:"space-y-0.5 min-w-0",children:[j.jsxs("div",{className:"flex items-center gap-1.5 font-medium text-[#231F1B] truncate",children:[j.jsx(Hp,{className:"w-3.5 h-3.5 text-[#C84B31] shrink-0"}),j.jsx("span",{className:"truncate",children:o.regionName})]}),j.jsx("div",{className:"text-[#6C6358] pl-5 truncate",children:o.subLocation})]}),j.jsxs("button",{onClick:l,className:"shrink-0 text-right group cursor-pointer px-2 py-1 rounded hover:bg-[#231F1B]/5 transition-colors",title:"Pusatkan kamera ke koordinat ini",children:[j.jsxs("div",{className:"font-mono-coord text-[11px] text-[#231F1B] flex items-center justify-end gap-1",children:[j.jsx(wc,{className:"w-3 h-3 text-[#C84B31] group-hover:rotate-45 transition-transform"}),Oc(o.coordinates)]}),j.jsx("div",{className:"font-mincho text-[10px] text-[#786E62]",children:Gp(o.coordinates)})]})]}),j.jsxs("div",{className:"flex-1 overflow-y-auto px-6 py-5 relative",children:[j.jsx("div",{className:"vertical-jp absolute right-4 top-5 text-[11px] tracking-[0.35em] text-[#231F1B]/15 font-mincho select-none pointer-events-none",children:"聖域の記憶"}),j.jsx("div",{className:"space-y-4 pr-5 font-mincho text-[15px] leading-[1.9] text-[#2B2520] whitespace-pre-line",children:o.content})]}),j.jsxs("div",{className:"px-6 py-4 border-t border-[#342C24]/15 bg-[#F4EDE0]/80 flex items-center justify-between gap-3",children:[j.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[j.jsx("div",{className:"hanko-seal w-10 h-10 text-lg shrink-0",title:`Cap Hanko: ${o.author}`,children:o.authorSeal}),j.jsxs("div",{className:"min-w-0",children:[j.jsx("div",{className:"text-sm font-semibold text-[#231F1B] truncate",children:o.author}),j.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] text-[#786E62]",children:[j.jsx(lE,{className:"w-3 h-3"}),j.jsx("span",{children:h}),o.ageOrChapter&&j.jsxs(j.Fragment,{children:[j.jsx("span",{children:"·"}),j.jsx("span",{className:"truncate",children:o.ageOrChapter})]})]})]})]}),j.jsxs("button",{onClick:()=>i(o.id),className:`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all cursor-pointer border ${e?"bg-[#C84B31] text-[#FAF6EE] border-[#C84B31]":"bg-transparent text-[#C84B31] border-[#C84B31]/40 hover:bg-[#C84B31]/10"}`,title:"Nyalakan lentera penghormatan untuk kisah ini",children:[j.jsx(fE,{className:"w-3.5 h-3.5"}),j.jsx("span",{children:o.blessings}),j.jsx("span",{className:"hidden sm:inline",children:"灯"})]})]})]})},cR=[{id:"sanctum-01",title:"Lentera Pertama di Pelabuhan Akatsuki",author:"Renji Takahashi",authorSeal:"蓮",content:`Setiap pukul lima pagi sebelum kapal nelayan bertolak, kabut dari laut Kuroshio selalu menyelimuti dermaga kayu tua ini. Aku baru saja pindah dari kota besar yang tak pernah tidur, meninggalkan pekerjaan yang membuatku lupa bagaimana rasanya mendengar hujan.

Pagi ini, seorang kakek penjual teh hangat memberiku cangkir tanah liat yang retak tapi ditambal emas. Ia berkata bahwa bekas retakan bukanlah akhir dari sebuah benda, melainkan tempat di mana kisahnya mulai berharga. Untuk pertama kalinya dalam tiga tahun, aku menarik napas tanpa terburu-buru.`,excerpt:"Seorang kakek penjual teh memberiku cangkir retak yang ditambal emas, mengingatkanku bahwa retakan adalah tempat kisah mulai berharga.",coordinates:{lat:33.4,lng:138.2},regionId:"kuroshio",regionName:"Kepulauan Kuroshio",subLocation:"Dekat Pelabuhan Akatsuki (暁港)",mood:"tenang",season:"Haru (春)",createdAt:"2026-11-18T05:40:00.000Z",ageOrChapter:"Babak 28 · Awal Baru",blessings:42},{id:"sanctum-02",title:"Surat yang Tak Pernah Kukirim dari Biara Hakuun",author:"Ayu Lestari",authorSeal:"桜",content:`Aku mendaki seratus dua puluh anak tangga batu menuju Biara Hakuun saat salju pertama mulai turun di puncak Kirimine. Di dalam kotak kayu cedar, aku menuliskan nama seseorang yang pernah berjanji akan melihat musim gugur bersamaku di lembah ini.

Waktu membawa kami ke arah yang berbeda. Tidak ada kemarahan yang tersisa, hanya rasa hangat setiap kali angin pegunungan berdesir melewati pohon pinus. Aku tidak mengirim surat itu; aku meninggalkannya di Sanctum agar dunia mengingat bahwa kami pernah saling menjaga.`,excerpt:"Aku meninggalkan surat ini di ketinggian Kirimine, agar dunia mengingat bahwa pernah ada dua orang yang saling menjaga.",coordinates:{lat:47.6,lng:14.8},regionId:"kirimine",regionName:"Dataran Tinggi Kirimine",subLocation:"Sekitar Biara Hakuun (白雲寺)",mood:"rindu",season:"Fuyu (冬)",createdAt:"2026-11-24T16:15:00.000Z",ageOrChapter:"Tahun ke-31",blessings:67},{id:"sanctum-03",title:"Hujan Sore di Tengah Hutan Bambu Sasa",author:"Kenji & Nadia",authorSeal:"緑",content:`Kami berteduh di bawah atap jerami kecil tepat di tepi sungai Lembah Midori ketika hujan deras turun tiba-tiba. Suara rintik air yang menghantam ribuan batang bambu terdengar seperti ribuan tabuh kayu yang menenangkan.

Di sini kami memutuskan untuk berhenti mengejar peta orang lain dan mulai menggambar peta hidup kami sendiri—kecil, sederhana, tapi penuh ruang untuk bernapas.`,excerpt:"Di tengah derasnya hujan Lembah Midori, kami memutuskan berhenti mengejar peta orang lain dan mulai menggambar peta kami sendiri.",coordinates:{lat:7.8,lng:91.5},regionId:"midori",regionName:"Lembah Zamrud Midori",subLocation:"Hutan Bambu Sasa (笹林)",mood:"harapan",season:"Natsu (夏)",createdAt:"2026-11-29T14:20:00.000Z",ageOrChapter:"Musim Hujan Pertama",blessings:38},{id:"sanctum-04",title:"Malam Tanpa Bayangan di Oasis Tsukimi",author:"Faris Al-Mansoor",authorSeal:"月",content:`Di Gurun Shirahama, pasir putih memantulkan cahaya bulan purnama sehingga gurun tampak seperti lautan perak yang membeku. Setelah kehilangan usaha yang kubangun selama tujuh tahun, aku datang ke sini hanya membawa satu buku catatan kosong.

Malam ini aku menyadari sesuatu: kehilangan segalanya juga berarti aku bebas memulai dari titik mana pun tanpa beban nama lama. Di bawah langit yang bersih dari awan, aku menulis halaman pertama lagi.`,excerpt:"Kehilangan segalanya juga berarti bebas memulai dari titik mana pun. Di bawah bulan Shirahama, aku menulis halaman pertama lagi.",coordinates:{lat:16.2,lng:22.4},regionId:"shirasabaku",regionName:"Gurun Pasir Putih Shirahama",subLocation:"Oasis Tsukimi (月見泉)",mood:"harapan",season:"Aki (秋)",createdAt:"2026-12-01T22:10:00.000Z",ageOrChapter:"Babak 35 · Kebangkitan",blessings:54},{id:"sanctum-05",title:"Senja Paling Lambat di Tanjung Yuugure",author:"Sora Watanabe",authorSeal:"夕",content:`Orang-orang bilang matahari terbenam paling lama di Pesisir Shiten. Aku duduk di bangku batu menghadap samudra barat, memandangi warna jingga yang perlahan berubah menjadi nila.

Hari ini adalah hari terakhirku merawat ibuku sebelum ia pergi dengan tenang. Rumah terasa terlalu luas, namun melihat laut yang tak pernah berhenti bernapas membuatku mengerti bahwa kepergian adalah bagian dari pasang surut yang sama.`,excerpt:"Melihat laut Shiten yang tak pernah berhenti bernapas membuatku mengerti bahwa kepergian adalah bagian dari pasang surut yang sama.",coordinates:{lat:4.5,lng:-82.3},regionId:"shiten",regionName:"Pesisir Titik Balik Shiten",subLocation:"Tanjung Yuugure (夕暮岬)",mood:"melankolis",season:"Aki (秋)",createdAt:"2026-12-04T18:05:00.000Z",ageOrChapter:"Tahun ke-40",blessings:89},{id:"sanctum-06",title:"Cahaya Hijau di Atas Observatorium Hokuto",author:"Elena Lindqvist",authorSeal:"星",content:`Suhu di luar minus dua belas derajat, tetapi di dalam ruang kayu observatorium ini, ketel besi terus mendesis pelan. Jam menunjukkan pukul dua dini hari ketika tirai aurora hijau membentang di langit Hyokan.

Aku menghabiskan sepuluh tahun meneliti bintang-bintang yang jauh, sampai lupa berterima kasih pada hal-hal kecil di bumi: secangkir cokelat hangat, sarung tangan wol rajutan nenek, dan kesunyian yang tidak menuntut apa-apa.`,excerpt:"Meneliti bintang selama sepuluh tahun membuatku hampir lupa berterima kasih pada hal-hal kecil: secangkir cokelat hangat dan kesunyian.",coordinates:{lat:71.8,lng:-41.5},regionId:"hyokan",regionName:"Mahkota Es Hyokan",subLocation:"Observatorium Hokuto (北斗台)",mood:"syukur",season:"Fuyu (冬)",createdAt:"2026-12-06T02:30:00.000Z",ageOrChapter:"Musim Dingin ke-10",blessings:61},{id:"sanctum-07",title:"Laut yang Menyimpan Cahaya di Laguna Hoshi",author:"Dimas Prakoso",authorSeal:"海",content:`Saat dayung menyentuh permukaan air Laguna Hoshi di selatan, ribuan titik cahaya biru menyala seperti gugusan bintang yang jatuh ke laut. Aku mengayuh perahu sendirian setelah berbulan-bulan merasa tersesat dalam kebisingan hidup.

Ternyata tidak semua kegelapan itu kosong. Kadang kita hanya perlu berhenti mengaduk airnya agar cahaya di dalamnya terlihat.`,excerpt:"Tidak semua kegelapan itu kosong. Di Laguna Hoshi, aku belajar bahwa kita hanya perlu tenang agar cahaya di dalamnya terlihat.",coordinates:{lat:-34.2,lng:145.8},regionId:"shinen",regionName:"Atol Samudra Shinen",subLocation:"Laguna Hoshi (星礁)",mood:"tenang",season:"Natsu (夏)",createdAt:"2026-12-08T21:15:00.000Z",ageOrChapter:"Babak 25",blessings:47}],Ax="sanctum_world_stories_v1",Cx="sanctum_blessed_ids_v1";function fR(){const[o,e]=fe.useState(()=>{try{const R=localStorage.getItem(Ax);if(R){const C=JSON.parse(R);if(Array.isArray(C)&&C.length>0)return C}}catch{}return cR}),[i,s]=fe.useState(()=>{try{const R=localStorage.getItem(Cx);return R?JSON.parse(R):[]}catch{return[]}}),[l,f]=fe.useState(null),[h,d]=fe.useState(!0),[p,x]=fe.useState(!1),[v,m]=fe.useState(null),[S,M]=fe.useState(null),[E,T]=fe.useState(null),[y,g]=fe.useState(!0);fe.useEffect(()=>{try{localStorage.setItem(Ax,JSON.stringify(o))}catch{}},[o]),fe.useEffect(()=>{try{localStorage.setItem(Cx,JSON.stringify(i))}catch{}},[i]);const U=fe.useMemo(()=>S?py(S):null,[S]),L=R=>{x(!1),f(R),T({...R.coordinates}),g(!1)},D=R=>{T({...R}),g(!1)},H=R=>{m(R),x(!1),g(!1)},z=R=>{e(C=>[R,...C]),m(null),f(R),T({...R.coordinates})},P=R=>{const C=i.includes(R);s(I=>C?I.filter(it=>it!==R):[...I,R]),e(I=>I.map(it=>it.id===R?{...it,blessings:Math.max(0,it.blessings+(C?-1:1))}:it)),f(I=>I&&I.id===R?{...I,blessings:Math.max(0,I.blessings+(C?-1:1))}:I)},F=()=>{const R=!p;x(R),R&&(f(null),g(!1))};return j.jsxs("div",{className:"relative w-screen h-screen overflow-hidden bg-[#14161B]",children:[j.jsx(sR,{stories:o,selectedStoryId:(l==null?void 0:l.id)??null,draftCoordinates:v,isPinningMode:p,focusCoordinates:E,autoRotate:y&&!l&&!p&&!v,onSelectStory:L,onHoverCoordinates:M,onPickCoordinates:H}),j.jsxs("header",{className:"fixed top-4 left-4 right-4 z-20 flex items-center justify-between gap-3 pointer-events-none",children:[j.jsxs("div",{className:"washi-panel px-4 py-2.5 rounded-lg flex items-center gap-3 pointer-events-auto",children:[j.jsx("div",{className:"hanko-seal w-9 h-9 text-sm",children:"聖域"}),j.jsx("div",{children:j.jsxs("div",{className:"flex items-baseline gap-2",children:[j.jsx("h1",{className:"font-mincho text-lg font-bold tracking-wider text-[#231F1B]",children:"SANCTUM"}),j.jsx("span",{className:"text-[11px] text-[#786E62] font-mincho hidden sm:inline",children:"世界記憶録 · Arsip Kehidupan Dunia"})]})})]}),j.jsxs("div",{className:"flex items-center gap-2 pointer-events-auto",children:[j.jsxs("button",{onClick:()=>g(R=>!R),className:"washi-panel px-3 py-2.5 rounded-lg flex items-center gap-1.5 text-xs text-[#231F1B] hover:bg-[#FAF6EE] transition-colors cursor-pointer",title:y?"Jeda rotasi dunia":"Putar dunia perlahan",children:[y?j.jsx(dE,{className:"w-3.5 h-3.5 text-[#C84B31]"}):j.jsx(pE,{className:"w-3.5 h-3.5 text-[#4A6B5D]"}),j.jsx("span",{className:"hidden md:inline",children:y?"Rotasi Aktif":"Rotasi Dijeda"})]}),j.jsxs("button",{onClick:F,className:`px-4 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium transition-all cursor-pointer shadow-md border ${p?"bg-[#231F1B] text-[#F3EDE0] border-[#B68D40]":"bg-[#C84B31] text-[#FAF6EE] border-[#C84B31] hover:bg-[#A53720]"}`,children:[j.jsx(wx,{className:"w-3.5 h-3.5"}),j.jsx("span",{children:p?"Batal Pilih Titik":"Tulis Catatan di Dunia"})]})]})]}),p&&j.jsxs("div",{className:"fixed top-20 left-1/2 -translate-x-1/2 z-30 washi-panel px-5 py-2.5 rounded-full flex items-center gap-2.5 text-xs text-[#231F1B] border-[#C84B31]/50 shadow-lg",children:[j.jsx(gE,{className:"w-4 h-4 text-[#C84B31] animate-pulse-soft"}),j.jsx("span",{className:"font-medium",children:"Klik titik mana saja di bola dunia 3D untuk menyematkan kisah Anda pada koordinat tersebut."})]}),j.jsx(_E,{stories:o,selectedStoryId:(l==null?void 0:l.id)??null,isOpen:h,onToggle:()=>d(R=>!R),onSelectStory:L,onFocusRegion:D}),l&&j.jsx(uR,{story:l,hasBlessed:i.includes(l.id),onBless:P,onClose:()=>f(null),onFocusLocation:()=>T({...l.coordinates})}),v&&j.jsx(lR,{coordinates:v,onCancel:()=>m(null),onSubmit:z}),j.jsx("footer",{className:"fixed bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none",children:j.jsx("div",{className:"washi-panel px-4 py-2 rounded-full flex items-center gap-3 text-xs text-[#231F1B] pointer-events-auto",children:S&&U?j.jsxs(j.Fragment,{children:[j.jsxs("div",{className:"flex items-center gap-1.5",children:[j.jsx(Hp,{className:"w-3.5 h-3.5 text-[#C84B31]"}),j.jsx("span",{className:"font-semibold",children:U.region.name}),j.jsxs("span",{className:"text-[#786E62] font-mincho hidden sm:inline",children:["(",U.region.japaneseName,")"]})]}),j.jsx("span",{className:"text-[#342C24]/25",children:"|"}),j.jsx("span",{className:"text-[#6C6358] hidden md:inline",children:U.subLocation}),j.jsx("span",{className:"text-[#342C24]/25 hidden md:inline",children:"|"}),j.jsxs("div",{className:"flex items-center gap-1.5 font-mono-coord text-[11px] text-[#4A433B]",children:[j.jsx(wc,{className:"w-3 h-3 text-[#B68D40]"}),j.jsx("span",{children:Oc(S)}),j.jsxs("span",{className:"text-[#786E62] hidden sm:inline",children:["· ",Gp(S)]})]})]}):j.jsxs("div",{className:"flex items-center gap-2 text-[#6C6358]",children:[j.jsx(wc,{className:"w-3.5 h-3.5 text-[#C84B31]"}),j.jsx("span",{children:"Seret untuk memutar dunia · Scroll untuk zoom · Arahkan kursor untuk melihat daerah & koordinat"})]})})})]})}aE.createRoot(document.getElementById("root")).render(j.jsx(fe.StrictMode,{children:j.jsx(fR,{})}));
