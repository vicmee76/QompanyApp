/*! For license information please see main.b8bedcb1.js.LICENSE.txt */
(()=>{var e={43:(e,t,n)=>{"use strict";e.exports=n(202)},153:(e,t,n)=>{"use strict";var r=n(43),i=Symbol.for("react.element"),a=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,s=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(e,t,n){var r,a={},c=null,d=null;for(r in void 0!==n&&(c=""+n),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(d=t.ref),t)o.call(t,r)&&!l.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps)void 0===a[r]&&(a[r]=t[r]);return{$$typeof:i,type:e,key:c,ref:d,props:a,_owner:s.current}}t.Fragment=a,t.jsx=c,t.jsxs=c},202:(e,t)=>{"use strict";var n=Symbol.for("react.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),u=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),f=Symbol.iterator;var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m=Object.assign,x={};function g(e,t,n){this.props=e,this.context=t,this.refs=x,this.updater=n||h}function b(){}function y(e,t,n){this.props=e,this.context=t,this.refs=x,this.updater=n||h}g.prototype.isReactComponent={},g.prototype.setState=function(e,t){if("object"!==typeof e&&"function"!==typeof e&&null!=e)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")},g.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")},b.prototype=g.prototype;var v=y.prototype=new b;v.constructor=y,m(v,g.prototype),v.isPureReactComponent=!0;var _=Array.isArray,w=Object.prototype.hasOwnProperty,P={current:null},A={key:!0,ref:!0,__self:!0,__source:!0};function S(e,t,r){var i,a={},o=null,s=null;if(null!=t)for(i in void 0!==t.ref&&(s=t.ref),void 0!==t.key&&(o=""+t.key),t)w.call(t,i)&&!A.hasOwnProperty(i)&&(a[i]=t[i]);var l=arguments.length-2;if(1===l)a.children=r;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];a.children=c}if(e&&e.defaultProps)for(i in l=e.defaultProps)void 0===a[i]&&(a[i]=l[i]);return{$$typeof:n,type:e,key:o,ref:s,props:a,_owner:P.current}}function C(e){return"object"===typeof e&&null!==e&&e.$$typeof===n}var E=/\/+/g;function T(e,t){return"object"===typeof e&&null!==e&&null!=e.key?function(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(e){return t[e]})}(""+e.key):t.toString(36)}function k(e,t,i,a,o){var s=typeof e;"undefined"!==s&&"boolean"!==s||(e=null);var l=!1;if(null===e)l=!0;else switch(s){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case n:case r:l=!0}}if(l)return o=o(l=e),e=""===a?"."+T(l,0):a,_(o)?(i="",null!=e&&(i=e.replace(E,"$&/")+"/"),k(o,t,i,"",function(e){return e})):null!=o&&(C(o)&&(o=function(e,t){return{$$typeof:n,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}(o,i+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(E,"$&/")+"/")+e)),t.push(o)),1;if(l=0,a=""===a?".":a+":",_(e))for(var c=0;c<e.length;c++){var d=a+T(s=e[c],c);l+=k(s,t,i,d,o)}else if(d=function(e){return null===e||"object"!==typeof e?null:"function"===typeof(e=f&&e[f]||e["@@iterator"])?e:null}(e),"function"===typeof d)for(e=d.call(e),c=0;!(s=e.next()).done;)l+=k(s=s.value,t,i,d=a+T(s,c++),o);else if("object"===s)throw t=String(e),Error("Objects are not valid as a React child (found: "+("[object Object]"===t?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function j(e,t,n){if(null==e)return e;var r=[],i=0;return k(e,r,"","",function(e){return t.call(n,e,i++)}),r}function R(e){if(-1===e._status){var t=e._result;(t=t()).then(function(t){0!==e._status&&-1!==e._status||(e._status=1,e._result=t)},function(t){0!==e._status&&-1!==e._status||(e._status=2,e._result=t)}),-1===e._status&&(e._status=0,e._result=t)}if(1===e._status)return e._result.default;throw e._result}var N={current:null},I={transition:null},O={ReactCurrentDispatcher:N,ReactCurrentBatchConfig:I,ReactCurrentOwner:P};function z(){throw Error("act(...) is not supported in production builds of React.")}t.Children={map:j,forEach:function(e,t,n){j(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return j(e,function(){t++}),t},toArray:function(e){return j(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error("React.Children.only expected to receive a single React element child.");return e}},t.Component=g,t.Fragment=i,t.Profiler=o,t.PureComponent=y,t.StrictMode=a,t.Suspense=d,t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=O,t.act=z,t.cloneElement=function(e,t,r){if(null===e||void 0===e)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var i=m({},e.props),a=e.key,o=e.ref,s=e._owner;if(null!=t){if(void 0!==t.ref&&(o=t.ref,s=P.current),void 0!==t.key&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in t)w.call(t,c)&&!A.hasOwnProperty(c)&&(i[c]=void 0===t[c]&&void 0!==l?l[c]:t[c])}var c=arguments.length-2;if(1===c)i.children=r;else if(1<c){l=Array(c);for(var d=0;d<c;d++)l[d]=arguments[d+2];i.children=l}return{$$typeof:n,type:e.type,key:a,ref:o,props:i,_owner:s}},t.createContext=function(e){return(e={$$typeof:l,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null}).Provider={$$typeof:s,_context:e},e.Consumer=e},t.createElement=S,t.createFactory=function(e){var t=S.bind(null,e);return t.type=e,t},t.createRef=function(){return{current:null}},t.forwardRef=function(e){return{$$typeof:c,render:e}},t.isValidElement=C,t.lazy=function(e){return{$$typeof:p,_payload:{_status:-1,_result:e},_init:R}},t.memo=function(e,t){return{$$typeof:u,type:e,compare:void 0===t?null:t}},t.startTransition=function(e){var t=I.transition;I.transition={};try{e()}finally{I.transition=t}},t.unstable_act=z,t.useCallback=function(e,t){return N.current.useCallback(e,t)},t.useContext=function(e){return N.current.useContext(e)},t.useDebugValue=function(){},t.useDeferredValue=function(e){return N.current.useDeferredValue(e)},t.useEffect=function(e,t){return N.current.useEffect(e,t)},t.useId=function(){return N.current.useId()},t.useImperativeHandle=function(e,t,n){return N.current.useImperativeHandle(e,t,n)},t.useInsertionEffect=function(e,t){return N.current.useInsertionEffect(e,t)},t.useLayoutEffect=function(e,t){return N.current.useLayoutEffect(e,t)},t.useMemo=function(e,t){return N.current.useMemo(e,t)},t.useReducer=function(e,t,n){return N.current.useReducer(e,t,n)},t.useRef=function(e){return N.current.useRef(e)},t.useState=function(e){return N.current.useState(e)},t.useSyncExternalStore=function(e,t,n){return N.current.useSyncExternalStore(e,t,n)},t.useTransition=function(){return N.current.useTransition()},t.version="18.3.1"},219:(e,t,n)=>{"use strict";var r=n(763),i={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},a={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};function l(e){return r.isMemo(e)?o:s[e.$$typeof]||i}s[r.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},s[r.Memo]=o;var c=Object.defineProperty,d=Object.getOwnPropertyNames,u=Object.getOwnPropertySymbols,p=Object.getOwnPropertyDescriptor,f=Object.getPrototypeOf,h=Object.prototype;e.exports=function e(t,n,r){if("string"!==typeof n){if(h){var i=f(n);i&&i!==h&&e(t,i,r)}var o=d(n);u&&(o=o.concat(u(n)));for(var s=l(t),m=l(n),x=0;x<o.length;++x){var g=o[x];if(!a[g]&&(!r||!r[g])&&(!m||!m[g])&&(!s||!s[g])){var b=p(n,g);try{c(t,g,b)}catch(y){}}}}return t}},234:(e,t)=>{"use strict";function n(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,i=e[r];if(!(0<a(i,t)))break e;e[r]=t,e[n]=i,n=r}}function r(e){return 0===e.length?null:e[0]}function i(e){if(0===e.length)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,i=e.length,o=i>>>1;r<o;){var s=2*(r+1)-1,l=e[s],c=s+1,d=e[c];if(0>a(l,n))c<i&&0>a(d,l)?(e[r]=d,e[c]=n,r=c):(e[r]=l,e[s]=n,r=s);else{if(!(c<i&&0>a(d,n)))break e;e[r]=d,e[c]=n,r=c}}}return t}function a(e,t){var n=e.sortIndex-t.sortIndex;return 0!==n?n:e.id-t.id}if("object"===typeof performance&&"function"===typeof performance.now){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,l=s.now();t.unstable_now=function(){return s.now()-l}}var c=[],d=[],u=1,p=null,f=3,h=!1,m=!1,x=!1,g="function"===typeof setTimeout?setTimeout:null,b="function"===typeof clearTimeout?clearTimeout:null,y="undefined"!==typeof setImmediate?setImmediate:null;function v(e){for(var t=r(d);null!==t;){if(null===t.callback)i(d);else{if(!(t.startTime<=e))break;i(d),t.sortIndex=t.expirationTime,n(c,t)}t=r(d)}}function _(e){if(x=!1,v(e),!m)if(null!==r(c))m=!0,I(w);else{var t=r(d);null!==t&&O(_,t.startTime-e)}}function w(e,n){m=!1,x&&(x=!1,b(C),C=-1),h=!0;var a=f;try{for(v(n),p=r(c);null!==p&&(!(p.expirationTime>n)||e&&!k());){var o=p.callback;if("function"===typeof o){p.callback=null,f=p.priorityLevel;var s=o(p.expirationTime<=n);n=t.unstable_now(),"function"===typeof s?p.callback=s:p===r(c)&&i(c),v(n)}else i(c);p=r(c)}if(null!==p)var l=!0;else{var u=r(d);null!==u&&O(_,u.startTime-n),l=!1}return l}finally{p=null,f=a,h=!1}}"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);var P,A=!1,S=null,C=-1,E=5,T=-1;function k(){return!(t.unstable_now()-T<E)}function j(){if(null!==S){var e=t.unstable_now();T=e;var n=!0;try{n=S(!0,e)}finally{n?P():(A=!1,S=null)}}else A=!1}if("function"===typeof y)P=function(){y(j)};else if("undefined"!==typeof MessageChannel){var R=new MessageChannel,N=R.port2;R.port1.onmessage=j,P=function(){N.postMessage(null)}}else P=function(){g(j,0)};function I(e){S=e,A||(A=!0,P())}function O(e,n){C=g(function(){e(t.unstable_now())},n)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,I(w))},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return r(c)},t.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},t.unstable_scheduleCallback=function(e,i,a){var o=t.unstable_now();switch("object"===typeof a&&null!==a?a="number"===typeof(a=a.delay)&&0<a?o+a:o:a=o,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return e={id:u++,callback:i,priorityLevel:e,startTime:a,expirationTime:s=a+s,sortIndex:-1},a>o?(e.sortIndex=a,n(d,e),null===r(c)&&e===r(d)&&(x?(b(C),C=-1):x=!0,O(_,a-o))):(e.sortIndex=s,n(c,e),m||h||(m=!0,I(w))),e},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}},324:e=>{e.exports=function(e,t,n,r){var i=n?n.call(r,e,t):void 0;if(void 0!==i)return!!i;if(e===t)return!0;if("object"!==typeof e||!e||"object"!==typeof t||!t)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(var s=Object.prototype.hasOwnProperty.bind(t),l=0;l<a.length;l++){var c=a[l];if(!s(c))return!1;var d=e[c],u=t[c];if(!1===(i=n?n.call(r,d,u,c):void 0)||void 0===i&&d!==u)return!1}return!0}},391:(e,t,n)=>{"use strict";var r=n(950);t.createRoot=r.createRoot,t.hydrateRoot=r.hydrateRoot},528:(e,t)=>{"use strict";var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler");Symbol.for("react.provider");var s=Symbol.for("react.consumer"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),u=Symbol.for("react.suspense_list"),p=Symbol.for("react.memo"),f=Symbol.for("react.lazy"),h=Symbol.for("react.view_transition"),m=Symbol.for("react.client.reference");function x(e){if("object"===typeof e&&null!==e){var t=e.$$typeof;switch(t){case n:switch(e=e.type){case i:case o:case a:case d:case u:case h:return e;default:switch(e=e&&e.$$typeof){case l:case c:case f:case p:case s:return e;default:return t}}case r:return t}}}t.Hy=function(e){return"string"===typeof e||"function"===typeof e||e===i||e===o||e===a||e===d||e===u||"object"===typeof e&&null!==e&&(e.$$typeof===f||e.$$typeof===p||e.$$typeof===l||e.$$typeof===s||e.$$typeof===c||e.$$typeof===m||void 0!==e.getModuleId)},t.QP=x},579:(e,t,n)=>{"use strict";e.exports=n(153)},730:(e,t,n)=>{"use strict";var r=n(43),i=n(853);function a(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var o=new Set,s={};function l(e,t){c(e,t),c(e+"Capture",t)}function c(e,t){for(s[e]=t,e=0;e<t.length;e++)o.add(t[e])}var d=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),u=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,f={},h={};function m(e,t,n,r,i,a,o){this.acceptsBooleans=2===t||3===t||4===t,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){x[e]=new m(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];x[t]=new m(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){x[e]=new m(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){x[e]=new m(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){x[e]=new m(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){x[e]=new m(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){x[e]=new m(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){x[e]=new m(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){x[e]=new m(e,5,!1,e.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function b(e){return e[1].toUpperCase()}function y(e,t,n,r){var i=x.hasOwnProperty(t)?x[t]:null;(null!==i?0!==i.type:r||!(2<t.length)||"o"!==t[0]&&"O"!==t[0]||"n"!==t[1]&&"N"!==t[1])&&(function(e,t,n,r){if(null===t||"undefined"===typeof t||function(e,t,n,r){if(null!==n&&0===n.type)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return!r&&(null!==n?!n.acceptsBooleans:"data-"!==(e=e.toLowerCase().slice(0,5))&&"aria-"!==e);default:return!1}}(e,t,n,r))return!0;if(r)return!1;if(null!==n)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}(t,n,i,r)&&(n=null),r||null===i?function(e){return!!u.call(h,e)||!u.call(f,e)&&(p.test(e)?h[e]=!0:(f[e]=!0,!1))}(t)&&(null===n?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=null===n?3!==i.type&&"":n:(t=i.attributeName,r=i.attributeNamespace,null===n?e.removeAttribute(t):(n=3===(i=i.type)||4===i&&!0===n?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(g,b);x[t]=new m(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(g,b);x[t]=new m(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(g,b);x[t]=new m(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){x[e]=new m(e,1,!1,e.toLowerCase(),null,!1,!1)}),x.xlinkHref=new m("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){x[e]=new m(e,1,!1,e.toLowerCase(),null,!0,!0)});var v=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_=Symbol.for("react.element"),w=Symbol.for("react.portal"),P=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),E=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),R=Symbol.for("react.memo"),N=Symbol.for("react.lazy");Symbol.for("react.scope"),Symbol.for("react.debug_trace_mode");var I=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden"),Symbol.for("react.cache"),Symbol.for("react.tracing_marker");var O=Symbol.iterator;function z(e){return null===e||"object"!==typeof e?null:"function"===typeof(e=O&&e[O]||e["@@iterator"])?e:null}var L,U=Object.assign;function M(e){if(void 0===L)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);L=t&&t[1]||""}return"\n"+L+e}var D=!1;function Y(e,t){if(!e||D)return"";D=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&"string"===typeof c.stack){for(var i=c.stack.split("\n"),a=r.stack.split("\n"),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(1!==o||1!==s)do{if(o--,0>--s||i[o]!==a[s]){var l="\n"+i[o].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}}while(1<=o&&0<=s);break}}}finally{D=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?M(e):""}function B(e){switch(e.tag){case 5:return M(e.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return e=Y(e.type,!1);case 11:return e=Y(e.type.render,!1);case 1:return e=Y(e.type,!0);default:return""}}function H(e){if(null==e)return null;if("function"===typeof e)return e.displayName||e.name||null;if("string"===typeof e)return e;switch(e){case P:return"Fragment";case w:return"Portal";case S:return"Profiler";case A:return"StrictMode";case k:return"Suspense";case j:return"SuspenseList"}if("object"===typeof e)switch(e.$$typeof){case E:return(e.displayName||"Context")+".Consumer";case C:return(e._context.displayName||"Context")+".Provider";case T:var t=e.render;return(e=e.displayName)||(e=""!==(e=t.displayName||t.name||"")?"ForwardRef("+e+")":"ForwardRef"),e;case R:return null!==(t=e.displayName||null)?t:H(e.type)||"Memo";case N:t=e._payload,e=e._init;try{return H(e(t))}catch(n){}}return null}function F(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=(e=t.render).displayName||e.name||"",t.displayName||(""!==e?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return H(t);case 8:return t===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof t)return t.displayName||t.name||null;if("string"===typeof t)return t}return null}function Q(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":case"object":return e;default:return""}}function $(e){var t=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function W(e){e._valueTracker||(e._valueTracker=function(e){var t=$(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&"undefined"!==typeof n&&"function"===typeof n.get&&"function"===typeof n.set){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=""+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e))}function V(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=$(e)?e.checked?"true":"false":e.value),(e=r)!==n&&(t.setValue(e),!0)}function G(e){if("undefined"===typeof(e=e||("undefined"!==typeof document?document:void 0)))return null;try{return e.activeElement||e.body}catch(t){return e.body}}function K(e,t){var n=t.checked;return U({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=n?n:e._wrapperState.initialChecked})}function q(e,t){var n=null==t.defaultValue?"":t.defaultValue,r=null!=t.checked?t.checked:t.defaultChecked;n=Q(null!=t.value?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:"checkbox"===t.type||"radio"===t.type?null!=t.checked:null!=t.value}}function X(e,t){null!=(t=t.checked)&&y(e,"checked",t,!1)}function J(e,t){X(e,t);var n=Q(t.value),r=t.type;if(null!=n)"number"===r?(0===n&&""===e.value||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if("submit"===r||"reset"===r)return void e.removeAttribute("value");t.hasOwnProperty("value")?ee(e,t.type,n):t.hasOwnProperty("defaultValue")&&ee(e,t.type,Q(t.defaultValue)),null==t.checked&&null!=t.defaultChecked&&(e.defaultChecked=!!t.defaultChecked)}function Z(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!("submit"!==r&&"reset"!==r||void 0!==t.value&&null!==t.value))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}""!==(n=e.name)&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,""!==n&&(e.name=n)}function ee(e,t,n){"number"===t&&G(e.ownerDocument)===e||(null==n?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var te=Array.isArray;function ne(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Q(n),t=null,i=0;i<e.length;i++){if(e[i].value===n)return e[i].selected=!0,void(r&&(e[i].defaultSelected=!0));null!==t||e[i].disabled||(t=e[i])}null!==t&&(t.selected=!0)}}function re(e,t){if(null!=t.dangerouslySetInnerHTML)throw Error(a(91));return U({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ie(e,t){var n=t.value;if(null==n){if(n=t.children,t=t.defaultValue,null!=n){if(null!=t)throw Error(a(92));if(te(n)){if(1<n.length)throw Error(a(93));n=n[0]}t=n}null==t&&(t=""),n=t}e._wrapperState={initialValue:Q(n)}}function ae(e,t){var n=Q(t.value),r=Q(t.defaultValue);null!=n&&((n=""+n)!==e.value&&(e.value=n),null==t.defaultValue&&e.defaultValue!==n&&(e.defaultValue=n)),null!=r&&(e.defaultValue=""+r)}function oe(e){var t=e.textContent;t===e._wrapperState.initialValue&&""!==t&&null!==t&&(e.value=t)}function se(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function le(e,t){return null==e||"http://www.w3.org/1999/xhtml"===e?se(t):"http://www.w3.org/2000/svg"===e&&"foreignObject"===t?"http://www.w3.org/1999/xhtml":e}var ce,de,ue=(de=function(e,t){if("http://www.w3.org/2000/svg"!==e.namespaceURI||"innerHTML"in e)e.innerHTML=t;else{for((ce=ce||document.createElement("div")).innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ce.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}},"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(e,t,n,r){MSApp.execUnsafeLocalFunction(function(){return de(e,t)})}:de);function pe(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&3===n.nodeType)return void(n.nodeValue=t)}e.textContent=t}var fe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},he=["Webkit","ms","Moz","O"];function me(e,t,n){return null==t||"boolean"===typeof t||""===t?"":n||"number"!==typeof t||0===t||fe.hasOwnProperty(e)&&fe[e]?(""+t).trim():t+"px"}function xe(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=0===n.indexOf("--"),i=me(n,t[n],r);"float"===n&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}Object.keys(fe).forEach(function(e){he.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),fe[t]=fe[e]})});var ge=U({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function be(e,t){if(t){if(ge[e]&&(null!=t.children||null!=t.dangerouslySetInnerHTML))throw Error(a(137,e));if(null!=t.dangerouslySetInnerHTML){if(null!=t.children)throw Error(a(60));if("object"!==typeof t.dangerouslySetInnerHTML||!("__html"in t.dangerouslySetInnerHTML))throw Error(a(61))}if(null!=t.style&&"object"!==typeof t.style)throw Error(a(62))}}function ye(e,t){if(-1===e.indexOf("-"))return"string"===typeof t.is;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ve=null;function _e(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}var we=null,Pe=null,Ae=null;function Se(e){if(e=yi(e)){if("function"!==typeof we)throw Error(a(280));var t=e.stateNode;t&&(t=_i(t),we(e.stateNode,e.type,t))}}function Ce(e){Pe?Ae?Ae.push(e):Ae=[e]:Pe=e}function Ee(){if(Pe){var e=Pe,t=Ae;if(Ae=Pe=null,Se(e),t)for(e=0;e<t.length;e++)Se(t[e])}}function Te(e,t){return e(t)}function ke(){}var je=!1;function Re(e,t,n){if(je)return e(t,n);je=!0;try{return Te(e,t,n)}finally{je=!1,(null!==Pe||null!==Ae)&&(ke(),Ee())}}function Ne(e,t){var n=e.stateNode;if(null===n)return null;var r=_i(n);if(null===r)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(r=!("button"===(e=e.type)||"input"===e||"select"===e||"textarea"===e)),e=!r;break e;default:e=!1}if(e)return null;if(n&&"function"!==typeof n)throw Error(a(231,t,typeof n));return n}var Ie=!1;if(d)try{var Oe={};Object.defineProperty(Oe,"passive",{get:function(){Ie=!0}}),window.addEventListener("test",Oe,Oe),window.removeEventListener("test",Oe,Oe)}catch(de){Ie=!1}function ze(e,t,n,r,i,a,o,s,l){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(d){this.onError(d)}}var Le=!1,Ue=null,Me=!1,De=null,Ye={onError:function(e){Le=!0,Ue=e}};function Be(e,t,n,r,i,a,o,s,l){Le=!1,Ue=null,ze.apply(Ye,arguments)}function He(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do{0!==(4098&(t=e).flags)&&(n=t.return),e=t.return}while(e)}return 3===t.tag?n:null}function Fe(e){if(13===e.tag){var t=e.memoizedState;if(null===t&&(null!==(e=e.alternate)&&(t=e.memoizedState)),null!==t)return t.dehydrated}return null}function Qe(e){if(He(e)!==e)throw Error(a(188))}function $e(e){return null!==(e=function(e){var t=e.alternate;if(!t){if(null===(t=He(e)))throw Error(a(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(null===i)break;var o=i.alternate;if(null===o){if(null!==(r=i.return)){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Qe(i),e;if(o===r)return Qe(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,l=i.child;l;){if(l===n){s=!0,n=i,r=o;break}if(l===r){s=!0,r=i,n=o;break}l=l.sibling}if(!s){for(l=o.child;l;){if(l===n){s=!0,n=o,r=i;break}if(l===r){s=!0,r=o,n=i;break}l=l.sibling}if(!s)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(3!==n.tag)throw Error(a(188));return n.stateNode.current===n?e:t}(e))?We(e):null}function We(e){if(5===e.tag||6===e.tag)return e;for(e=e.child;null!==e;){var t=We(e);if(null!==t)return t;e=e.sibling}return null}var Ve=i.unstable_scheduleCallback,Ge=i.unstable_cancelCallback,Ke=i.unstable_shouldYield,qe=i.unstable_requestPaint,Xe=i.unstable_now,Je=i.unstable_getCurrentPriorityLevel,Ze=i.unstable_ImmediatePriority,et=i.unstable_UserBlockingPriority,tt=i.unstable_NormalPriority,nt=i.unstable_LowPriority,rt=i.unstable_IdlePriority,it=null,at=null;var ot=Math.clz32?Math.clz32:function(e){return e>>>=0,0===e?32:31-(st(e)/lt|0)|0},st=Math.log,lt=Math.LN2;var ct=64,dt=4194304;function ut(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return 4194240&e;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return 130023424&e;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function pt(e,t){var n=e.pendingLanes;if(0===n)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=268435455&n;if(0!==o){var s=o&~i;0!==s?r=ut(s):0!==(a&=o)&&(r=ut(a))}else 0!==(o=n&~i)?r=ut(o):0!==a&&(r=ut(a));if(0===r)return 0;if(0!==t&&t!==r&&0===(t&i)&&((i=r&-r)>=(a=t&-t)||16===i&&0!==(4194240&a)))return t;if(0!==(4&r)&&(r|=16&n),0!==(t=e.entangledLanes))for(e=e.entanglements,t&=r;0<t;)i=1<<(n=31-ot(t)),r|=e[n],t&=~i;return r}function ft(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ht(e){return 0!==(e=-1073741825&e.pendingLanes)?e:1073741824&e?1073741824:0}function mt(){var e=ct;return 0===(4194240&(ct<<=1))&&(ct=64),e}function xt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gt(e,t,n){e.pendingLanes|=t,536870912!==t&&(e.suspendedLanes=0,e.pingedLanes=0),(e=e.eventTimes)[t=31-ot(t)]=n}function bt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ot(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var yt=0;function vt(e){return 1<(e&=-e)?4<e?0!==(268435455&e)?16:536870912:4:1}var _t,wt,Pt,At,St,Ct=!1,Et=[],Tt=null,kt=null,jt=null,Rt=new Map,Nt=new Map,It=[],Ot="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zt(e,t){switch(e){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":kt=null;break;case"mouseover":case"mouseout":jt=null;break;case"pointerover":case"pointerout":Rt.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nt.delete(t.pointerId)}}function Lt(e,t,n,r,i,a){return null===e||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},null!==t&&(null!==(t=yi(t))&&wt(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,null!==i&&-1===t.indexOf(i)&&t.push(i),e)}function Ut(e){var t=bi(e.target);if(null!==t){var n=He(t);if(null!==n)if(13===(t=n.tag)){if(null!==(t=Fe(n)))return e.blockedOn=t,void St(e.priority,function(){Pt(n)})}else if(3===t&&n.stateNode.current.memoizedState.isDehydrated)return void(e.blockedOn=3===n.tag?n.stateNode.containerInfo:null)}e.blockedOn=null}function Mt(e){if(null!==e.blockedOn)return!1;for(var t=e.targetContainers;0<t.length;){var n=Kt(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(null!==n)return null!==(t=yi(n))&&wt(t),e.blockedOn=n,!1;var r=new(n=e.nativeEvent).constructor(n.type,n);ve=r,n.target.dispatchEvent(r),ve=null,t.shift()}return!0}function Dt(e,t,n){Mt(e)&&n.delete(t)}function Yt(){Ct=!1,null!==Tt&&Mt(Tt)&&(Tt=null),null!==kt&&Mt(kt)&&(kt=null),null!==jt&&Mt(jt)&&(jt=null),Rt.forEach(Dt),Nt.forEach(Dt)}function Bt(e,t){e.blockedOn===t&&(e.blockedOn=null,Ct||(Ct=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Yt)))}function Ht(e){function t(t){return Bt(t,e)}if(0<Et.length){Bt(Et[0],e);for(var n=1;n<Et.length;n++){var r=Et[n];r.blockedOn===e&&(r.blockedOn=null)}}for(null!==Tt&&Bt(Tt,e),null!==kt&&Bt(kt,e),null!==jt&&Bt(jt,e),Rt.forEach(t),Nt.forEach(t),n=0;n<It.length;n++)(r=It[n]).blockedOn===e&&(r.blockedOn=null);for(;0<It.length&&null===(n=It[0]).blockedOn;)Ut(n),null===n.blockedOn&&It.shift()}var Ft=v.ReactCurrentBatchConfig,Qt=!0;function $t(e,t,n,r){var i=yt,a=Ft.transition;Ft.transition=null;try{yt=1,Vt(e,t,n,r)}finally{yt=i,Ft.transition=a}}function Wt(e,t,n,r){var i=yt,a=Ft.transition;Ft.transition=null;try{yt=4,Vt(e,t,n,r)}finally{yt=i,Ft.transition=a}}function Vt(e,t,n,r){if(Qt){var i=Kt(e,t,n,r);if(null===i)Qr(e,t,r,Gt,n),zt(e,r);else if(function(e,t,n,r,i){switch(t){case"focusin":return Tt=Lt(Tt,e,t,n,r,i),!0;case"dragenter":return kt=Lt(kt,e,t,n,r,i),!0;case"mouseover":return jt=Lt(jt,e,t,n,r,i),!0;case"pointerover":var a=i.pointerId;return Rt.set(a,Lt(Rt.get(a)||null,e,t,n,r,i)),!0;case"gotpointercapture":return a=i.pointerId,Nt.set(a,Lt(Nt.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(zt(e,r),4&t&&-1<Ot.indexOf(e)){for(;null!==i;){var a=yi(i);if(null!==a&&_t(a),null===(a=Kt(e,t,n,r))&&Qr(e,t,r,Gt,n),a===i)break;i=a}null!==i&&r.stopPropagation()}else Qr(e,t,r,null,n)}}var Gt=null;function Kt(e,t,n,r){if(Gt=null,null!==(e=bi(e=_e(r))))if(null===(t=He(e)))e=null;else if(13===(n=t.tag)){if(null!==(e=Fe(t)))return e;e=null}else if(3===n){if(t.stateNode.current.memoizedState.isDehydrated)return 3===t.tag?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Gt=e,null}function qt(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Je()){case Ze:return 1;case et:return 4;case tt:case nt:return 16;case rt:return 536870912;default:return 16}default:return 16}}var Xt=null,Jt=null,Zt=null;function en(){if(Zt)return Zt;var e,t,n=Jt,r=n.length,i="value"in Xt?Xt.value:Xt.textContent,a=i.length;for(e=0;e<r&&n[e]===i[e];e++);var o=r-e;for(t=1;t<=o&&n[r-t]===i[a-t];t++);return Zt=i.slice(e,1<t?1-t:void 0)}function tn(e){var t=e.keyCode;return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function nn(){return!0}function rn(){return!1}function an(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(null!=i.defaultPrevented?i.defaultPrevented:!1===i.returnValue)?nn:rn,this.isPropagationStopped=rn,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!==typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=nn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!==typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=nn)},persist:function(){},isPersistent:nn}),t}var on,sn,ln,cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dn=an(cn),un=U({},cn,{view:0,detail:0}),pn=an(un),fn=U({},un,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sn,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ln&&(ln&&"mousemove"===e.type?(on=e.screenX-ln.screenX,sn=e.screenY-ln.screenY):sn=on=0,ln=e),on)},movementY:function(e){return"movementY"in e?e.movementY:sn}}),hn=an(fn),mn=an(U({},fn,{dataTransfer:0})),xn=an(U({},un,{relatedTarget:0})),gn=an(U({},cn,{animationName:0,elapsedTime:0,pseudoElement:0})),bn=U({},cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yn=an(bn),vn=an(U({},cn,{data:0})),_n={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pn={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function An(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):!!(e=Pn[e])&&!!t[e]}function Sn(){return An}var Cn=U({},un,{key:function(e){if(e.key){var t=_n[e.key]||e.key;if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=tn(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?wn[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sn,charCode:function(e){return"keypress"===e.type?tn(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?tn(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}}),En=an(Cn),Tn=an(U({},fn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),kn=an(U({},un,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sn})),jn=an(U({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Rn=U({},fn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Nn=an(Rn),In=[9,13,27,32],On=d&&"CompositionEvent"in window,zn=null;d&&"documentMode"in document&&(zn=document.documentMode);var Ln=d&&"TextEvent"in window&&!zn,Un=d&&(!On||zn&&8<zn&&11>=zn),Mn=String.fromCharCode(32),Dn=!1;function Yn(e,t){switch(e){case"keyup":return-1!==In.indexOf(t.keyCode);case"keydown":return 229!==t.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bn(e){return"object"===typeof(e=e.detail)&&"data"in e?e.data:null}var Hn=!1;var Fn={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qn(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===t?!!Fn[e.type]:"textarea"===t}function $n(e,t,n,r){Ce(r),0<(t=Wr(t,"onChange")).length&&(n=new dn("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Wn=null,Vn=null;function Gn(e){Mr(e,0)}function Kn(e){if(V(vi(e)))return e}function qn(e,t){if("change"===e)return t}var Xn=!1;if(d){var Jn;if(d){var Zn="oninput"in document;if(!Zn){var er=document.createElement("div");er.setAttribute("oninput","return;"),Zn="function"===typeof er.oninput}Jn=Zn}else Jn=!1;Xn=Jn&&(!document.documentMode||9<document.documentMode)}function tr(){Wn&&(Wn.detachEvent("onpropertychange",nr),Vn=Wn=null)}function nr(e){if("value"===e.propertyName&&Kn(Vn)){var t=[];$n(t,Vn,e,_e(e)),Re(Gn,t)}}function rr(e,t,n){"focusin"===e?(tr(),Vn=n,(Wn=t).attachEvent("onpropertychange",nr)):"focusout"===e&&tr()}function ir(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return Kn(Vn)}function ar(e,t){if("click"===e)return Kn(t)}function or(e,t){if("input"===e||"change"===e)return Kn(t)}var sr="function"===typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e===1/t)||e!==e&&t!==t};function lr(e,t){if(sr(e,t))return!0;if("object"!==typeof e||null===e||"object"!==typeof t||null===t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!u.call(t,i)||!sr(e[i],t[i]))return!1}return!0}function cr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function dr(e,t){var n,r=cr(e);for(e=0;r;){if(3===r.nodeType){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=cr(r)}}function ur(e,t){return!(!e||!t)&&(e===t||(!e||3!==e.nodeType)&&(t&&3===t.nodeType?ur(e,t.parentNode):"contains"in e?e.contains(t):!!e.compareDocumentPosition&&!!(16&e.compareDocumentPosition(t))))}function pr(){for(var e=window,t=G();t instanceof e.HTMLIFrameElement;){try{var n="string"===typeof t.contentWindow.location.href}catch(r){n=!1}if(!n)break;t=G((e=t.contentWindow).document)}return t}function fr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}function hr(e){var t=pr(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ur(n.ownerDocument.documentElement,n)){if(null!==r&&fr(n))if(t=r.start,void 0===(e=r.end)&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if((e=(t=n.ownerDocument||document)&&t.defaultView||window).getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=void 0===r.end?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=dr(n,a);var o=dr(n,r);i&&o&&(1!==e.rangeCount||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&((t=t.createRange()).setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}for(t=[],e=n;e=e.parentNode;)1===e.nodeType&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for("function"===typeof n.focus&&n.focus(),n=0;n<t.length;n++)(e=t[n]).element.scrollLeft=e.left,e.element.scrollTop=e.top}}var mr=d&&"documentMode"in document&&11>=document.documentMode,xr=null,gr=null,br=null,yr=!1;function vr(e,t,n){var r=n.window===n?n.document:9===n.nodeType?n:n.ownerDocument;yr||null==xr||xr!==G(r)||("selectionStart"in(r=xr)&&fr(r)?r={start:r.selectionStart,end:r.selectionEnd}:r={anchorNode:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset},br&&lr(br,r)||(br=r,0<(r=Wr(gr,"onSelect")).length&&(t=new dn("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=xr)))}function _r(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var wr={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionend:_r("Transition","TransitionEnd")},Pr={},Ar={};function Sr(e){if(Pr[e])return Pr[e];if(!wr[e])return e;var t,n=wr[e];for(t in n)if(n.hasOwnProperty(t)&&t in Ar)return Pr[e]=n[t];return e}d&&(Ar=document.createElement("div").style,"AnimationEvent"in window||(delete wr.animationend.animation,delete wr.animationiteration.animation,delete wr.animationstart.animation),"TransitionEvent"in window||delete wr.transitionend.transition);var Cr=Sr("animationend"),Er=Sr("animationiteration"),Tr=Sr("animationstart"),kr=Sr("transitionend"),jr=new Map,Rr="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Nr(e,t){jr.set(e,t),l(t,[e])}for(var Ir=0;Ir<Rr.length;Ir++){var Or=Rr[Ir];Nr(Or.toLowerCase(),"on"+(Or[0].toUpperCase()+Or.slice(1)))}Nr(Cr,"onAnimationEnd"),Nr(Er,"onAnimationIteration"),Nr(Tr,"onAnimationStart"),Nr("dblclick","onDoubleClick"),Nr("focusin","onFocus"),Nr("focusout","onBlur"),Nr(kr,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lr=new Set("cancel close invalid load scroll toggle".split(" ").concat(zr));function Ur(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,function(e,t,n,r,i,o,s,l,c){if(Be.apply(this,arguments),Le){if(!Le)throw Error(a(198));var d=Ue;Le=!1,Ue=null,Me||(Me=!0,De=d)}}(r,t,void 0,e),e.currentTarget=null}function Mr(e,t){t=0!==(4&t);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],l=s.instance,c=s.currentTarget;if(s=s.listener,l!==a&&i.isPropagationStopped())break e;Ur(i,s,c),a=l}else for(o=0;o<r.length;o++){if(l=(s=r[o]).instance,c=s.currentTarget,s=s.listener,l!==a&&i.isPropagationStopped())break e;Ur(i,s,c),a=l}}}if(Me)throw e=De,Me=!1,De=null,e}function Dr(e,t){var n=t[mi];void 0===n&&(n=t[mi]=new Set);var r=e+"__bubble";n.has(r)||(Fr(t,e,2,!1),n.add(r))}function Yr(e,t,n){var r=0;t&&(r|=4),Fr(n,e,r,t)}var Br="_reactListening"+Math.random().toString(36).slice(2);function Hr(e){if(!e[Br]){e[Br]=!0,o.forEach(function(t){"selectionchange"!==t&&(Lr.has(t)||Yr(t,!1,e),Yr(t,!0,e))});var t=9===e.nodeType?e:e.ownerDocument;null===t||t[Br]||(t[Br]=!0,Yr("selectionchange",!1,t))}}function Fr(e,t,n,r){switch(qt(t)){case 1:var i=$t;break;case 4:i=Wt;break;default:i=Vt}n=i.bind(null,t,n,e),i=void 0,!Ie||"touchstart"!==t&&"touchmove"!==t&&"wheel"!==t||(i=!0),r?void 0!==i?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):void 0!==i?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Qr(e,t,n,r,i){var a=r;if(0===(1&t)&&0===(2&t)&&null!==r)e:for(;;){if(null===r)return;var o=r.tag;if(3===o||4===o){var s=r.stateNode.containerInfo;if(s===i||8===s.nodeType&&s.parentNode===i)break;if(4===o)for(o=r.return;null!==o;){var l=o.tag;if((3===l||4===l)&&((l=o.stateNode.containerInfo)===i||8===l.nodeType&&l.parentNode===i))return;o=o.return}for(;null!==s;){if(null===(o=bi(s)))return;if(5===(l=o.tag)||6===l){r=a=o;continue e}s=s.parentNode}}r=r.return}Re(function(){var r=a,i=_e(n),o=[];e:{var s=jr.get(e);if(void 0!==s){var l=dn,c=e;switch(e){case"keypress":if(0===tn(n))break e;case"keydown":case"keyup":l=En;break;case"focusin":c="focus",l=xn;break;case"focusout":c="blur",l=xn;break;case"beforeblur":case"afterblur":l=xn;break;case"click":if(2===n.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":l=hn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":l=mn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":l=kn;break;case Cr:case Er:case Tr:l=gn;break;case kr:l=jn;break;case"scroll":l=pn;break;case"wheel":l=Nn;break;case"copy":case"cut":case"paste":l=yn;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":l=Tn}var d=0!==(4&t),u=!d&&"scroll"===e,p=d?null!==s?s+"Capture":null:s;d=[];for(var f,h=r;null!==h;){var m=(f=h).stateNode;if(5===f.tag&&null!==m&&(f=m,null!==p&&(null!=(m=Ne(h,p))&&d.push($r(h,m,f)))),u)break;h=h.return}0<d.length&&(s=new l(s,c,null,n,i),o.push({event:s,listeners:d}))}}if(0===(7&t)){if(l="mouseout"===e||"pointerout"===e,(!(s="mouseover"===e||"pointerover"===e)||n===ve||!(c=n.relatedTarget||n.fromElement)||!bi(c)&&!c[hi])&&(l||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,l?(l=r,null!==(c=(c=n.relatedTarget||n.toElement)?bi(c):null)&&(c!==(u=He(c))||5!==c.tag&&6!==c.tag)&&(c=null)):(l=null,c=r),l!==c)){if(d=hn,m="onMouseLeave",p="onMouseEnter",h="mouse","pointerout"!==e&&"pointerover"!==e||(d=Tn,m="onPointerLeave",p="onPointerEnter",h="pointer"),u=null==l?s:vi(l),f=null==c?s:vi(c),(s=new d(m,h+"leave",l,n,i)).target=u,s.relatedTarget=f,m=null,bi(i)===r&&((d=new d(p,h+"enter",c,n,i)).target=f,d.relatedTarget=u,m=d),u=m,l&&c)e:{for(p=c,h=0,f=d=l;f;f=Vr(f))h++;for(f=0,m=p;m;m=Vr(m))f++;for(;0<h-f;)d=Vr(d),h--;for(;0<f-h;)p=Vr(p),f--;for(;h--;){if(d===p||null!==p&&d===p.alternate)break e;d=Vr(d),p=Vr(p)}d=null}else d=null;null!==l&&Gr(o,s,l,d,!1),null!==c&&null!==u&&Gr(o,u,c,d,!0)}if("select"===(l=(s=r?vi(r):window).nodeName&&s.nodeName.toLowerCase())||"input"===l&&"file"===s.type)var x=qn;else if(Qn(s))if(Xn)x=or;else{x=ir;var g=rr}else(l=s.nodeName)&&"input"===l.toLowerCase()&&("checkbox"===s.type||"radio"===s.type)&&(x=ar);switch(x&&(x=x(e,r))?$n(o,x,n,i):(g&&g(e,s,r),"focusout"===e&&(g=s._wrapperState)&&g.controlled&&"number"===s.type&&ee(s,"number",s.value)),g=r?vi(r):window,e){case"focusin":(Qn(g)||"true"===g.contentEditable)&&(xr=g,gr=r,br=null);break;case"focusout":br=gr=xr=null;break;case"mousedown":yr=!0;break;case"contextmenu":case"mouseup":case"dragend":yr=!1,vr(o,n,i);break;case"selectionchange":if(mr)break;case"keydown":case"keyup":vr(o,n,i)}var b;if(On)e:{switch(e){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Hn?Yn(e,n)&&(y="onCompositionEnd"):"keydown"===e&&229===n.keyCode&&(y="onCompositionStart");y&&(Un&&"ko"!==n.locale&&(Hn||"onCompositionStart"!==y?"onCompositionEnd"===y&&Hn&&(b=en()):(Jt="value"in(Xt=i)?Xt.value:Xt.textContent,Hn=!0)),0<(g=Wr(r,y)).length&&(y=new vn(y,e,null,n,i),o.push({event:y,listeners:g}),b?y.data=b:null!==(b=Bn(n))&&(y.data=b))),(b=Ln?function(e,t){switch(e){case"compositionend":return Bn(t);case"keypress":return 32!==t.which?null:(Dn=!0,Mn);case"textInput":return(e=t.data)===Mn&&Dn?null:e;default:return null}}(e,n):function(e,t){if(Hn)return"compositionend"===e||!On&&Yn(e,t)?(e=en(),Zt=Jt=Xt=null,Hn=!1,e):null;switch(e){case"paste":default:return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Un&&"ko"!==t.locale?null:t.data}}(e,n))&&(0<(r=Wr(r,"onBeforeInput")).length&&(i=new vn("onBeforeInput","beforeinput",null,n,i),o.push({event:i,listeners:r}),i.data=b))}Mr(o,t)})}function $r(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wr(e,t){for(var n=t+"Capture",r=[];null!==e;){var i=e,a=i.stateNode;5===i.tag&&null!==a&&(i=a,null!=(a=Ne(e,n))&&r.unshift($r(e,a,i)),null!=(a=Ne(e,t))&&r.push($r(e,a,i))),e=e.return}return r}function Vr(e){if(null===e)return null;do{e=e.return}while(e&&5!==e.tag);return e||null}function Gr(e,t,n,r,i){for(var a=t._reactName,o=[];null!==n&&n!==r;){var s=n,l=s.alternate,c=s.stateNode;if(null!==l&&l===r)break;5===s.tag&&null!==c&&(s=c,i?null!=(l=Ne(n,a))&&o.unshift($r(n,l,s)):i||null!=(l=Ne(n,a))&&o.push($r(n,l,s))),n=n.return}0!==o.length&&e.push({event:t,listeners:o})}var Kr=/\r\n?/g,qr=/\u0000|\uFFFD/g;function Xr(e){return("string"===typeof e?e:""+e).replace(Kr,"\n").replace(qr,"")}function Jr(e,t,n){if(t=Xr(t),Xr(e)!==t&&n)throw Error(a(425))}function Zr(){}var ei=null,ti=null;function ni(e,t){return"textarea"===e||"noscript"===e||"string"===typeof t.children||"number"===typeof t.children||"object"===typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}var ri="function"===typeof setTimeout?setTimeout:void 0,ii="function"===typeof clearTimeout?clearTimeout:void 0,ai="function"===typeof Promise?Promise:void 0,oi="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof ai?function(e){return ai.resolve(null).then(e).catch(si)}:ri;function si(e){setTimeout(function(){throw e})}function li(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&8===i.nodeType)if("/$"===(n=i.data)){if(0===r)return e.removeChild(i),void Ht(t);r--}else"$"!==n&&"$?"!==n&&"$!"!==n||r++;n=i}while(n);Ht(t)}function ci(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType;if(1===t||3===t)break;if(8===t){if("$"===(t=e.data)||"$!"===t||"$?"===t)break;if("/$"===t)return null}}return e}function di(e){e=e.previousSibling;for(var t=0;e;){if(8===e.nodeType){var n=e.data;if("$"===n||"$!"===n||"$?"===n){if(0===t)return e;t--}else"/$"===n&&t++}e=e.previousSibling}return null}var ui=Math.random().toString(36).slice(2),pi="__reactFiber$"+ui,fi="__reactProps$"+ui,hi="__reactContainer$"+ui,mi="__reactEvents$"+ui,xi="__reactListeners$"+ui,gi="__reactHandles$"+ui;function bi(e){var t=e[pi];if(t)return t;for(var n=e.parentNode;n;){if(t=n[hi]||n[pi]){if(n=t.alternate,null!==t.child||null!==n&&null!==n.child)for(e=di(e);null!==e;){if(n=e[pi])return n;e=di(e)}return t}n=(e=n).parentNode}return null}function yi(e){return!(e=e[pi]||e[hi])||5!==e.tag&&6!==e.tag&&13!==e.tag&&3!==e.tag?null:e}function vi(e){if(5===e.tag||6===e.tag)return e.stateNode;throw Error(a(33))}function _i(e){return e[fi]||null}var wi=[],Pi=-1;function Ai(e){return{current:e}}function Si(e){0>Pi||(e.current=wi[Pi],wi[Pi]=null,Pi--)}function Ci(e,t){Pi++,wi[Pi]=e.current,e.current=t}var Ei={},Ti=Ai(Ei),ki=Ai(!1),ji=Ei;function Ri(e,t){var n=e.type.contextTypes;if(!n)return Ei;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i,a={};for(i in n)a[i]=t[i];return r&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Ni(e){return null!==(e=e.childContextTypes)&&void 0!==e}function Ii(){Si(ki),Si(Ti)}function Oi(e,t,n){if(Ti.current!==Ei)throw Error(a(168));Ci(Ti,t),Ci(ki,n)}function zi(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,"function"!==typeof r.getChildContext)return n;for(var i in r=r.getChildContext())if(!(i in t))throw Error(a(108,F(e)||"Unknown",i));return U({},n,r)}function Li(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ei,ji=Ti.current,Ci(Ti,e),Ci(ki,ki.current),!0}function Ui(e,t,n){var r=e.stateNode;if(!r)throw Error(a(169));n?(e=zi(e,t,ji),r.__reactInternalMemoizedMergedChildContext=e,Si(ki),Si(Ti),Ci(Ti,e)):Si(ki),Ci(ki,n)}var Mi=null,Di=!1,Yi=!1;function Bi(e){null===Mi?Mi=[e]:Mi.push(e)}function Hi(){if(!Yi&&null!==Mi){Yi=!0;var e=0,t=yt;try{var n=Mi;for(yt=1;e<n.length;e++){var r=n[e];do{r=r(!0)}while(null!==r)}Mi=null,Di=!1}catch(i){throw null!==Mi&&(Mi=Mi.slice(e+1)),Ve(Ze,Hi),i}finally{yt=t,Yi=!1}}return null}var Fi=[],Qi=0,$i=null,Wi=0,Vi=[],Gi=0,Ki=null,qi=1,Xi="";function Ji(e,t){Fi[Qi++]=Wi,Fi[Qi++]=$i,$i=e,Wi=t}function Zi(e,t,n){Vi[Gi++]=qi,Vi[Gi++]=Xi,Vi[Gi++]=Ki,Ki=e;var r=qi;e=Xi;var i=32-ot(r)-1;r&=~(1<<i),n+=1;var a=32-ot(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,qi=1<<32-ot(t)+i|n<<i|r,Xi=a+e}else qi=1<<a|n<<i|r,Xi=e}function ea(e){null!==e.return&&(Ji(e,1),Zi(e,1,0))}function ta(e){for(;e===$i;)$i=Fi[--Qi],Fi[Qi]=null,Wi=Fi[--Qi],Fi[Qi]=null;for(;e===Ki;)Ki=Vi[--Gi],Vi[Gi]=null,Xi=Vi[--Gi],Vi[Gi]=null,qi=Vi[--Gi],Vi[Gi]=null}var na=null,ra=null,ia=!1,aa=null;function oa(e,t){var n=Rc(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,null===(t=e.deletions)?(e.deletions=[n],e.flags|=16):t.push(n)}function sa(e,t){switch(e.tag){case 5:var n=e.type;return null!==(t=1!==t.nodeType||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t)&&(e.stateNode=t,na=e,ra=ci(t.firstChild),!0);case 6:return null!==(t=""===e.pendingProps||3!==t.nodeType?null:t)&&(e.stateNode=t,na=e,ra=null,!0);case 13:return null!==(t=8!==t.nodeType?null:t)&&(n=null!==Ki?{id:qi,overflow:Xi}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},(n=Rc(18,null,null,0)).stateNode=t,n.return=e,e.child=n,na=e,ra=null,!0);default:return!1}}function la(e){return 0!==(1&e.mode)&&0===(128&e.flags)}function ca(e){if(ia){var t=ra;if(t){var n=t;if(!sa(e,t)){if(la(e))throw Error(a(418));t=ci(n.nextSibling);var r=na;t&&sa(e,t)?oa(r,n):(e.flags=-4097&e.flags|2,ia=!1,na=e)}}else{if(la(e))throw Error(a(418));e.flags=-4097&e.flags|2,ia=!1,na=e}}}function da(e){for(e=e.return;null!==e&&5!==e.tag&&3!==e.tag&&13!==e.tag;)e=e.return;na=e}function ua(e){if(e!==na)return!1;if(!ia)return da(e),ia=!0,!1;var t;if((t=3!==e.tag)&&!(t=5!==e.tag)&&(t="head"!==(t=e.type)&&"body"!==t&&!ni(e.type,e.memoizedProps)),t&&(t=ra)){if(la(e))throw pa(),Error(a(418));for(;t;)oa(e,t),t=ci(t.nextSibling)}if(da(e),13===e.tag){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(a(317));e:{for(e=e.nextSibling,t=0;e;){if(8===e.nodeType){var n=e.data;if("/$"===n){if(0===t){ra=ci(e.nextSibling);break e}t--}else"$"!==n&&"$!"!==n&&"$?"!==n||t++}e=e.nextSibling}ra=null}}else ra=na?ci(e.stateNode.nextSibling):null;return!0}function pa(){for(var e=ra;e;)e=ci(e.nextSibling)}function fa(){ra=na=null,ia=!1}function ha(e){null===aa?aa=[e]:aa.push(e)}var ma=v.ReactCurrentBatchConfig;function xa(e,t,n){if(null!==(e=n.ref)&&"function"!==typeof e&&"object"!==typeof e){if(n._owner){if(n=n._owner){if(1!==n.tag)throw Error(a(309));var r=n.stateNode}if(!r)throw Error(a(147,e));var i=r,o=""+e;return null!==t&&null!==t.ref&&"function"===typeof t.ref&&t.ref._stringRef===o?t.ref:(t=function(e){var t=i.refs;null===e?delete t[o]:t[o]=e},t._stringRef=o,t)}if("string"!==typeof e)throw Error(a(284));if(!n._owner)throw Error(a(290,e))}return e}function ga(e,t){throw e=Object.prototype.toString.call(t),Error(a(31,"[object Object]"===e?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ba(e){return(0,e._init)(e._payload)}function ya(e){function t(t,n){if(e){var r=t.deletions;null===r?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;null!==r;)t(n,r),r=r.sibling;return null}function r(e,t){for(e=new Map;null!==t;)null!==t.key?e.set(t.key,t):e.set(t.index,t),t=t.sibling;return e}function i(e,t){return(e=Ic(e,t)).index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?null!==(r=t.alternate)?(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=2,n):(t.flags|=1048576,n)}function s(t){return e&&null===t.alternate&&(t.flags|=2),t}function l(e,t,n,r){return null===t||6!==t.tag?((t=Uc(n,e.mode,r)).return=e,t):((t=i(t,n)).return=e,t)}function c(e,t,n,r){var a=n.type;return a===P?u(e,t,n.props.children,r,n.key):null!==t&&(t.elementType===a||"object"===typeof a&&null!==a&&a.$$typeof===N&&ba(a)===t.type)?((r=i(t,n.props)).ref=xa(e,t,n),r.return=e,r):((r=Oc(n.type,n.key,n.props,null,e.mode,r)).ref=xa(e,t,n),r.return=e,r)}function d(e,t,n,r){return null===t||4!==t.tag||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?((t=Mc(n,e.mode,r)).return=e,t):((t=i(t,n.children||[])).return=e,t)}function u(e,t,n,r,a){return null===t||7!==t.tag?((t=zc(n,e.mode,r,a)).return=e,t):((t=i(t,n)).return=e,t)}function p(e,t,n){if("string"===typeof t&&""!==t||"number"===typeof t)return(t=Uc(""+t,e.mode,n)).return=e,t;if("object"===typeof t&&null!==t){switch(t.$$typeof){case _:return(n=Oc(t.type,t.key,t.props,null,e.mode,n)).ref=xa(e,null,t),n.return=e,n;case w:return(t=Mc(t,e.mode,n)).return=e,t;case N:return p(e,(0,t._init)(t._payload),n)}if(te(t)||z(t))return(t=zc(t,e.mode,n,null)).return=e,t;ga(e,t)}return null}function f(e,t,n,r){var i=null!==t?t.key:null;if("string"===typeof n&&""!==n||"number"===typeof n)return null!==i?null:l(e,t,""+n,r);if("object"===typeof n&&null!==n){switch(n.$$typeof){case _:return n.key===i?c(e,t,n,r):null;case w:return n.key===i?d(e,t,n,r):null;case N:return f(e,t,(i=n._init)(n._payload),r)}if(te(n)||z(n))return null!==i?null:u(e,t,n,r,null);ga(e,n)}return null}function h(e,t,n,r,i){if("string"===typeof r&&""!==r||"number"===typeof r)return l(t,e=e.get(n)||null,""+r,i);if("object"===typeof r&&null!==r){switch(r.$$typeof){case _:return c(t,e=e.get(null===r.key?n:r.key)||null,r,i);case w:return d(t,e=e.get(null===r.key?n:r.key)||null,r,i);case N:return h(e,t,n,(0,r._init)(r._payload),i)}if(te(r)||z(r))return u(t,e=e.get(n)||null,r,i,null);ga(t,r)}return null}function m(i,a,s,l){for(var c=null,d=null,u=a,m=a=0,x=null;null!==u&&m<s.length;m++){u.index>m?(x=u,u=null):x=u.sibling;var g=f(i,u,s[m],l);if(null===g){null===u&&(u=x);break}e&&u&&null===g.alternate&&t(i,u),a=o(g,a,m),null===d?c=g:d.sibling=g,d=g,u=x}if(m===s.length)return n(i,u),ia&&Ji(i,m),c;if(null===u){for(;m<s.length;m++)null!==(u=p(i,s[m],l))&&(a=o(u,a,m),null===d?c=u:d.sibling=u,d=u);return ia&&Ji(i,m),c}for(u=r(i,u);m<s.length;m++)null!==(x=h(u,i,m,s[m],l))&&(e&&null!==x.alternate&&u.delete(null===x.key?m:x.key),a=o(x,a,m),null===d?c=x:d.sibling=x,d=x);return e&&u.forEach(function(e){return t(i,e)}),ia&&Ji(i,m),c}function x(i,s,l,c){var d=z(l);if("function"!==typeof d)throw Error(a(150));if(null==(l=d.call(l)))throw Error(a(151));for(var u=d=null,m=s,x=s=0,g=null,b=l.next();null!==m&&!b.done;x++,b=l.next()){m.index>x?(g=m,m=null):g=m.sibling;var y=f(i,m,b.value,c);if(null===y){null===m&&(m=g);break}e&&m&&null===y.alternate&&t(i,m),s=o(y,s,x),null===u?d=y:u.sibling=y,u=y,m=g}if(b.done)return n(i,m),ia&&Ji(i,x),d;if(null===m){for(;!b.done;x++,b=l.next())null!==(b=p(i,b.value,c))&&(s=o(b,s,x),null===u?d=b:u.sibling=b,u=b);return ia&&Ji(i,x),d}for(m=r(i,m);!b.done;x++,b=l.next())null!==(b=h(m,i,x,b.value,c))&&(e&&null!==b.alternate&&m.delete(null===b.key?x:b.key),s=o(b,s,x),null===u?d=b:u.sibling=b,u=b);return e&&m.forEach(function(e){return t(i,e)}),ia&&Ji(i,x),d}return function e(r,a,o,l){if("object"===typeof o&&null!==o&&o.type===P&&null===o.key&&(o=o.props.children),"object"===typeof o&&null!==o){switch(o.$$typeof){case _:e:{for(var c=o.key,d=a;null!==d;){if(d.key===c){if((c=o.type)===P){if(7===d.tag){n(r,d.sibling),(a=i(d,o.props.children)).return=r,r=a;break e}}else if(d.elementType===c||"object"===typeof c&&null!==c&&c.$$typeof===N&&ba(c)===d.type){n(r,d.sibling),(a=i(d,o.props)).ref=xa(r,d,o),a.return=r,r=a;break e}n(r,d);break}t(r,d),d=d.sibling}o.type===P?((a=zc(o.props.children,r.mode,l,o.key)).return=r,r=a):((l=Oc(o.type,o.key,o.props,null,r.mode,l)).ref=xa(r,a,o),l.return=r,r=l)}return s(r);case w:e:{for(d=o.key;null!==a;){if(a.key===d){if(4===a.tag&&a.stateNode.containerInfo===o.containerInfo&&a.stateNode.implementation===o.implementation){n(r,a.sibling),(a=i(a,o.children||[])).return=r,r=a;break e}n(r,a);break}t(r,a),a=a.sibling}(a=Mc(o,r.mode,l)).return=r,r=a}return s(r);case N:return e(r,a,(d=o._init)(o._payload),l)}if(te(o))return m(r,a,o,l);if(z(o))return x(r,a,o,l);ga(r,o)}return"string"===typeof o&&""!==o||"number"===typeof o?(o=""+o,null!==a&&6===a.tag?(n(r,a.sibling),(a=i(a,o)).return=r,r=a):(n(r,a),(a=Uc(o,r.mode,l)).return=r,r=a),s(r)):n(r,a)}}var va=ya(!0),_a=ya(!1),wa=Ai(null),Pa=null,Aa=null,Sa=null;function Ca(){Sa=Aa=Pa=null}function Ea(e){var t=wa.current;Si(wa),e._currentValue=t}function Ta(e,t,n){for(;null!==e;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,null!==r&&(r.childLanes|=t)):null!==r&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function ka(e,t){Pa=e,Sa=Aa=null,null!==(e=e.dependencies)&&null!==e.firstContext&&(0!==(e.lanes&t)&&(ys=!0),e.firstContext=null)}function ja(e){var t=e._currentValue;if(Sa!==e)if(e={context:e,memoizedValue:t,next:null},null===Aa){if(null===Pa)throw Error(a(308));Aa=e,Pa.dependencies={lanes:0,firstContext:e}}else Aa=Aa.next=e;return t}var Ra=null;function Na(e){null===Ra?Ra=[e]:Ra.push(e)}function Ia(e,t,n,r){var i=t.interleaved;return null===i?(n.next=n,Na(t)):(n.next=i.next,i.next=n),t.interleaved=n,Oa(e,r)}function Oa(e,t){e.lanes|=t;var n=e.alternate;for(null!==n&&(n.lanes|=t),n=e,e=e.return;null!==e;)e.childLanes|=t,null!==(n=e.alternate)&&(n.childLanes|=t),n=e,e=e.return;return 3===n.tag?n.stateNode:null}var za=!1;function La(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ua(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ma(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Da(e,t,n){var r=e.updateQueue;if(null===r)return null;if(r=r.shared,0!==(2&Tl)){var i=r.pending;return null===i?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Oa(e,n)}return null===(i=r.interleaved)?(t.next=t,Na(r)):(t.next=i.next,i.next=t),r.interleaved=t,Oa(e,n)}function Ya(e,t,n){if(null!==(t=t.updateQueue)&&(t=t.shared,0!==(4194240&n))){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,bt(e,n)}}function Ba(e,t){var n=e.updateQueue,r=e.alternate;if(null!==r&&n===(r=r.updateQueue)){var i=null,a=null;if(null!==(n=n.firstBaseUpdate)){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};null===a?i=a=o:a=a.next=o,n=n.next}while(null!==n);null===a?i=a=t:a=a.next=t}else i=a=t;return n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},void(e.updateQueue=n)}null===(e=n.lastBaseUpdate)?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ha(e,t,n,r){var i=e.updateQueue;za=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(null!==s){i.shared.pending=null;var l=s,c=l.next;l.next=null,null===o?a=c:o.next=c,o=l;var d=e.alternate;null!==d&&((s=(d=d.updateQueue).lastBaseUpdate)!==o&&(null===s?d.firstBaseUpdate=c:s.next=c,d.lastBaseUpdate=l))}if(null!==a){var u=i.baseState;for(o=0,d=c=l=null,s=a;;){var p=s.lane,f=s.eventTime;if((r&p)===p){null!==d&&(d=d.next={eventTime:f,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var h=e,m=s;switch(p=t,f=n,m.tag){case 1:if("function"===typeof(h=m.payload)){u=h.call(f,u,p);break e}u=h;break e;case 3:h.flags=-65537&h.flags|128;case 0:if(null===(p="function"===typeof(h=m.payload)?h.call(f,u,p):h)||void 0===p)break e;u=U({},u,p);break e;case 2:za=!0}}null!==s.callback&&0!==s.lane&&(e.flags|=64,null===(p=i.effects)?i.effects=[s]:p.push(s))}else f={eventTime:f,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},null===d?(c=d=f,l=u):d=d.next=f,o|=p;if(null===(s=s.next)){if(null===(s=i.shared.pending))break;s=(p=s).next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}if(null===d&&(l=u),i.baseState=l,i.firstBaseUpdate=c,i.lastBaseUpdate=d,null!==(t=i.shared.interleaved)){i=t;do{o|=i.lane,i=i.next}while(i!==t)}else null===a&&(i.shared.lanes=0);Ll|=o,e.lanes=o,e.memoizedState=u}}function Fa(e,t,n){if(e=t.effects,t.effects=null,null!==e)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(null!==i){if(r.callback=null,r=n,"function"!==typeof i)throw Error(a(191,i));i.call(r)}}}var Qa={},$a=Ai(Qa),Wa=Ai(Qa),Va=Ai(Qa);function Ga(e){if(e===Qa)throw Error(a(174));return e}function Ka(e,t){switch(Ci(Va,t),Ci(Wa,e),Ci($a,Qa),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:le(null,"");break;default:t=le(t=(e=8===e?t.parentNode:t).namespaceURI||null,e=e.tagName)}Si($a),Ci($a,t)}function qa(){Si($a),Si(Wa),Si(Va)}function Xa(e){Ga(Va.current);var t=Ga($a.current),n=le(t,e.type);t!==n&&(Ci(Wa,e),Ci($a,n))}function Ja(e){Wa.current===e&&(Si($a),Si(Wa))}var Za=Ai(0);function eo(e){for(var t=e;null!==t;){if(13===t.tag){var n=t.memoizedState;if(null!==n&&(null===(n=n.dehydrated)||"$?"===n.data||"$!"===n.data))return t}else if(19===t.tag&&void 0!==t.memoizedProps.revealOrder){if(0!==(128&t.flags))return t}else if(null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var to=[];function no(){for(var e=0;e<to.length;e++)to[e]._workInProgressVersionPrimary=null;to.length=0}var ro=v.ReactCurrentDispatcher,io=v.ReactCurrentBatchConfig,ao=0,oo=null,so=null,lo=null,co=!1,uo=!1,po=0,fo=0;function ho(){throw Error(a(321))}function mo(e,t){if(null===t)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!sr(e[n],t[n]))return!1;return!0}function xo(e,t,n,r,i,o){if(ao=o,oo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ro.current=null===e||null===e.memoizedState?Zo:es,e=n(r,i),uo){o=0;do{if(uo=!1,po=0,25<=o)throw Error(a(301));o+=1,lo=so=null,t.updateQueue=null,ro.current=ts,e=n(r,i)}while(uo)}if(ro.current=Jo,t=null!==so&&null!==so.next,ao=0,lo=so=oo=null,co=!1,t)throw Error(a(300));return e}function go(){var e=0!==po;return po=0,e}function bo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return null===lo?oo.memoizedState=lo=e:lo=lo.next=e,lo}function yo(){if(null===so){var e=oo.alternate;e=null!==e?e.memoizedState:null}else e=so.next;var t=null===lo?oo.memoizedState:lo.next;if(null!==t)lo=t,so=e;else{if(null===e)throw Error(a(310));e={memoizedState:(so=e).memoizedState,baseState:so.baseState,baseQueue:so.baseQueue,queue:so.queue,next:null},null===lo?oo.memoizedState=lo=e:lo=lo.next=e}return lo}function vo(e,t){return"function"===typeof t?t(e):t}function _o(e){var t=yo(),n=t.queue;if(null===n)throw Error(a(311));n.lastRenderedReducer=e;var r=so,i=r.baseQueue,o=n.pending;if(null!==o){if(null!==i){var s=i.next;i.next=o.next,o.next=s}r.baseQueue=i=o,n.pending=null}if(null!==i){o=i.next,r=r.baseState;var l=s=null,c=null,d=o;do{var u=d.lane;if((ao&u)===u)null!==c&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var p={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};null===c?(l=c=p,s=r):c=c.next=p,oo.lanes|=u,Ll|=u}d=d.next}while(null!==d&&d!==o);null===c?s=r:c.next=l,sr(r,t.memoizedState)||(ys=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=c,n.lastRenderedState=r}if(null!==(e=n.interleaved)){i=e;do{o=i.lane,oo.lanes|=o,Ll|=o,i=i.next}while(i!==e)}else null===i&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function wo(e){var t=yo(),n=t.queue;if(null===n)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(null!==i){n.pending=null;var s=i=i.next;do{o=e(o,s.action),s=s.next}while(s!==i);sr(o,t.memoizedState)||(ys=!0),t.memoizedState=o,null===t.baseQueue&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Po(){}function Ao(e,t){var n=oo,r=yo(),i=t(),o=!sr(r.memoizedState,i);if(o&&(r.memoizedState=i,ys=!0),r=r.queue,Lo(Eo.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||null!==lo&&1&lo.memoizedState.tag){if(n.flags|=2048,Ro(9,Co.bind(null,n,r,i,t),void 0,null),null===kl)throw Error(a(349));0!==(30&ao)||So(n,t,i)}return i}function So(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},null===(t=oo.updateQueue)?(t={lastEffect:null,stores:null},oo.updateQueue=t,t.stores=[e]):null===(n=t.stores)?t.stores=[e]:n.push(e)}function Co(e,t,n,r){t.value=n,t.getSnapshot=r,To(t)&&ko(e)}function Eo(e,t,n){return n(function(){To(t)&&ko(e)})}function To(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!sr(e,n)}catch(r){return!0}}function ko(e){var t=Oa(e,1);null!==t&&nc(t,e,1,-1)}function jo(e){var t=bo();return"function"===typeof e&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vo,lastRenderedState:e},t.queue=e,e=e.dispatch=Go.bind(null,oo,e),[t.memoizedState,e]}function Ro(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},null===(t=oo.updateQueue)?(t={lastEffect:null,stores:null},oo.updateQueue=t,t.lastEffect=e.next=e):null===(n=t.lastEffect)?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function No(){return yo().memoizedState}function Io(e,t,n,r){var i=bo();oo.flags|=e,i.memoizedState=Ro(1|t,n,void 0,void 0===r?null:r)}function Oo(e,t,n,r){var i=yo();r=void 0===r?null:r;var a=void 0;if(null!==so){var o=so.memoizedState;if(a=o.destroy,null!==r&&mo(r,o.deps))return void(i.memoizedState=Ro(t,n,a,r))}oo.flags|=e,i.memoizedState=Ro(1|t,n,a,r)}function zo(e,t){return Io(8390656,8,e,t)}function Lo(e,t){return Oo(2048,8,e,t)}function Uo(e,t){return Oo(4,2,e,t)}function Mo(e,t){return Oo(4,4,e,t)}function Do(e,t){return"function"===typeof t?(e=e(),t(e),function(){t(null)}):null!==t&&void 0!==t?(e=e(),t.current=e,function(){t.current=null}):void 0}function Yo(e,t,n){return n=null!==n&&void 0!==n?n.concat([e]):null,Oo(4,4,Do.bind(null,t,e),n)}function Bo(){}function Ho(e,t){var n=yo();t=void 0===t?null:t;var r=n.memoizedState;return null!==r&&null!==t&&mo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Fo(e,t){var n=yo();t=void 0===t?null:t;var r=n.memoizedState;return null!==r&&null!==t&&mo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Qo(e,t,n){return 0===(21&ao)?(e.baseState&&(e.baseState=!1,ys=!0),e.memoizedState=n):(sr(n,t)||(n=mt(),oo.lanes|=n,Ll|=n,e.baseState=!0),t)}function $o(e,t){var n=yt;yt=0!==n&&4>n?n:4,e(!0);var r=io.transition;io.transition={};try{e(!1),t()}finally{yt=n,io.transition=r}}function Wo(){return yo().memoizedState}function Vo(e,t,n){var r=tc(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ko(e))qo(t,n);else if(null!==(n=Ia(e,t,n,r))){nc(n,e,r,ec()),Xo(n,t,r)}}function Go(e,t,n){var r=tc(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ko(e))qo(t,i);else{var a=e.alternate;if(0===e.lanes&&(null===a||0===a.lanes)&&null!==(a=t.lastRenderedReducer))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,sr(s,o)){var l=t.interleaved;return null===l?(i.next=i,Na(t)):(i.next=l.next,l.next=i),void(t.interleaved=i)}}catch(c){}null!==(n=Ia(e,t,i,r))&&(nc(n,e,r,i=ec()),Xo(n,t,r))}}function Ko(e){var t=e.alternate;return e===oo||null!==t&&t===oo}function qo(e,t){uo=co=!0;var n=e.pending;null===n?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Xo(e,t,n){if(0!==(4194240&n)){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,bt(e,n)}}var Jo={readContext:ja,useCallback:ho,useContext:ho,useEffect:ho,useImperativeHandle:ho,useInsertionEffect:ho,useLayoutEffect:ho,useMemo:ho,useReducer:ho,useRef:ho,useState:ho,useDebugValue:ho,useDeferredValue:ho,useTransition:ho,useMutableSource:ho,useSyncExternalStore:ho,useId:ho,unstable_isNewReconciler:!1},Zo={readContext:ja,useCallback:function(e,t){return bo().memoizedState=[e,void 0===t?null:t],e},useContext:ja,useEffect:zo,useImperativeHandle:function(e,t,n){return n=null!==n&&void 0!==n?n.concat([e]):null,Io(4194308,4,Do.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Io(4194308,4,e,t)},useInsertionEffect:function(e,t){return Io(4,2,e,t)},useMemo:function(e,t){var n=bo();return t=void 0===t?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=bo();return t=void 0!==n?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Vo.bind(null,oo,e),[r.memoizedState,e]},useRef:function(e){return e={current:e},bo().memoizedState=e},useState:jo,useDebugValue:Bo,useDeferredValue:function(e){return bo().memoizedState=e},useTransition:function(){var e=jo(!1),t=e[0];return e=$o.bind(null,e[1]),bo().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=oo,i=bo();if(ia){if(void 0===n)throw Error(a(407));n=n()}else{if(n=t(),null===kl)throw Error(a(349));0!==(30&ao)||So(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,zo(Eo.bind(null,r,o,e),[e]),r.flags|=2048,Ro(9,Co.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=bo(),t=kl.identifierPrefix;if(ia){var n=Xi;t=":"+t+"R"+(n=(qi&~(1<<32-ot(qi)-1)).toString(32)+n),0<(n=po++)&&(t+="H"+n.toString(32)),t+=":"}else t=":"+t+"r"+(n=fo++).toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},es={readContext:ja,useCallback:Ho,useContext:ja,useEffect:Lo,useImperativeHandle:Yo,useInsertionEffect:Uo,useLayoutEffect:Mo,useMemo:Fo,useReducer:_o,useRef:No,useState:function(){return _o(vo)},useDebugValue:Bo,useDeferredValue:function(e){return Qo(yo(),so.memoizedState,e)},useTransition:function(){return[_o(vo)[0],yo().memoizedState]},useMutableSource:Po,useSyncExternalStore:Ao,useId:Wo,unstable_isNewReconciler:!1},ts={readContext:ja,useCallback:Ho,useContext:ja,useEffect:Lo,useImperativeHandle:Yo,useInsertionEffect:Uo,useLayoutEffect:Mo,useMemo:Fo,useReducer:wo,useRef:No,useState:function(){return wo(vo)},useDebugValue:Bo,useDeferredValue:function(e){var t=yo();return null===so?t.memoizedState=e:Qo(t,so.memoizedState,e)},useTransition:function(){return[wo(vo)[0],yo().memoizedState]},useMutableSource:Po,useSyncExternalStore:Ao,useId:Wo,unstable_isNewReconciler:!1};function ns(e,t){if(e&&e.defaultProps){for(var n in t=U({},t),e=e.defaultProps)void 0===t[n]&&(t[n]=e[n]);return t}return t}function rs(e,t,n,r){n=null===(n=n(r,t=e.memoizedState))||void 0===n?t:U({},t,n),e.memoizedState=n,0===e.lanes&&(e.updateQueue.baseState=n)}var is={isMounted:function(e){return!!(e=e._reactInternals)&&He(e)===e},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ec(),i=tc(e),a=Ma(r,i);a.payload=t,void 0!==n&&null!==n&&(a.callback=n),null!==(t=Da(e,a,i))&&(nc(t,e,i,r),Ya(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ec(),i=tc(e),a=Ma(r,i);a.tag=1,a.payload=t,void 0!==n&&null!==n&&(a.callback=n),null!==(t=Da(e,a,i))&&(nc(t,e,i,r),Ya(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ec(),r=tc(e),i=Ma(n,r);i.tag=2,void 0!==t&&null!==t&&(i.callback=t),null!==(t=Da(e,i,r))&&(nc(t,e,r,n),Ya(t,e,r))}};function as(e,t,n,r,i,a,o){return"function"===typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(r,a,o):!t.prototype||!t.prototype.isPureReactComponent||(!lr(n,r)||!lr(i,a))}function os(e,t,n){var r=!1,i=Ei,a=t.contextType;return"object"===typeof a&&null!==a?a=ja(a):(i=Ni(t)?ji:Ti.current,a=(r=null!==(r=t.contextTypes)&&void 0!==r)?Ri(e,i):Ei),t=new t(n,a),e.memoizedState=null!==t.state&&void 0!==t.state?t.state:null,t.updater=is,e.stateNode=t,t._reactInternals=e,r&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function ss(e,t,n,r){e=t.state,"function"===typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(n,r),"function"===typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&is.enqueueReplaceState(t,t.state,null)}function ls(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},La(e);var a=t.contextType;"object"===typeof a&&null!==a?i.context=ja(a):(a=Ni(t)?ji:Ti.current,i.context=Ri(e,a)),i.state=e.memoizedState,"function"===typeof(a=t.getDerivedStateFromProps)&&(rs(e,t,a,n),i.state=e.memoizedState),"function"===typeof t.getDerivedStateFromProps||"function"===typeof i.getSnapshotBeforeUpdate||"function"!==typeof i.UNSAFE_componentWillMount&&"function"!==typeof i.componentWillMount||(t=i.state,"function"===typeof i.componentWillMount&&i.componentWillMount(),"function"===typeof i.UNSAFE_componentWillMount&&i.UNSAFE_componentWillMount(),t!==i.state&&is.enqueueReplaceState(i,i.state,null),Ha(e,n,i,r),i.state=e.memoizedState),"function"===typeof i.componentDidMount&&(e.flags|=4194308)}function cs(e,t){try{var n="",r=t;do{n+=B(r),r=r.return}while(r);var i=n}catch(a){i="\nError generating stack: "+a.message+"\n"+a.stack}return{value:e,source:t,stack:i,digest:null}}function ds(e,t,n){return{value:e,source:null,stack:null!=n?n:null,digest:null!=t?t:null}}function us(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var ps="function"===typeof WeakMap?WeakMap:Map;function fs(e,t,n){(n=Ma(-1,n)).tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ql||(Ql=!0,$l=r),us(0,t)},n}function hs(e,t,n){(n=Ma(-1,n)).tag=3;var r=e.type.getDerivedStateFromError;if("function"===typeof r){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){us(0,t)}}var a=e.stateNode;return null!==a&&"function"===typeof a.componentDidCatch&&(n.callback=function(){us(0,t),"function"!==typeof r&&(null===Wl?Wl=new Set([this]):Wl.add(this));var e=t.stack;this.componentDidCatch(t.value,{componentStack:null!==e?e:""})}),n}function ms(e,t,n){var r=e.pingCache;if(null===r){r=e.pingCache=new ps;var i=new Set;r.set(t,i)}else void 0===(i=r.get(t))&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Sc.bind(null,e,t,n),t.then(e,e))}function xs(e){do{var t;if((t=13===e.tag)&&(t=null===(t=e.memoizedState)||null!==t.dehydrated),t)return e;e=e.return}while(null!==e);return null}function gs(e,t,n,r,i){return 0===(1&e.mode)?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,1===n.tag&&(null===n.alternate?n.tag=17:((t=Ma(-1,1)).tag=2,Da(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var bs=v.ReactCurrentOwner,ys=!1;function vs(e,t,n,r){t.child=null===e?_a(t,null,n,r):va(t,e.child,n,r)}function _s(e,t,n,r,i){n=n.render;var a=t.ref;return ka(t,i),r=xo(e,t,n,r,a,i),n=go(),null===e||ys?(ia&&n&&ea(t),t.flags|=1,vs(e,t,r,i),t.child):(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Qs(e,t,i))}function ws(e,t,n,r,i){if(null===e){var a=n.type;return"function"!==typeof a||Nc(a)||void 0!==a.defaultProps||null!==n.compare||void 0!==n.defaultProps?((e=Oc(n.type,null,r,t,t.mode,i)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=a,Ps(e,t,a,r,i))}if(a=e.child,0===(e.lanes&i)){var o=a.memoizedProps;if((n=null!==(n=n.compare)?n:lr)(o,r)&&e.ref===t.ref)return Qs(e,t,i)}return t.flags|=1,(e=Ic(a,r)).ref=t.ref,e.return=t,t.child=e}function Ps(e,t,n,r,i){if(null!==e){var a=e.memoizedProps;if(lr(a,r)&&e.ref===t.ref){if(ys=!1,t.pendingProps=r=a,0===(e.lanes&i))return t.lanes=e.lanes,Qs(e,t,i);0!==(131072&e.flags)&&(ys=!0)}}return Cs(e,t,n,r,i)}function As(e,t,n){var r=t.pendingProps,i=r.children,a=null!==e?e.memoizedState:null;if("hidden"===r.mode)if(0===(1&t.mode))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ci(Il,Nl),Nl|=n;else{if(0===(1073741824&n))return e=null!==a?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ci(Il,Nl),Nl|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=null!==a?a.baseLanes:n,Ci(Il,Nl),Nl|=r}else null!==a?(r=a.baseLanes|n,t.memoizedState=null):r=n,Ci(Il,Nl),Nl|=r;return vs(e,t,i,n),t.child}function Ss(e,t){var n=t.ref;(null===e&&null!==n||null!==e&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Cs(e,t,n,r,i){var a=Ni(n)?ji:Ti.current;return a=Ri(t,a),ka(t,i),n=xo(e,t,n,r,a,i),r=go(),null===e||ys?(ia&&r&&ea(t),t.flags|=1,vs(e,t,n,i),t.child):(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Qs(e,t,i))}function Es(e,t,n,r,i){if(Ni(n)){var a=!0;Li(t)}else a=!1;if(ka(t,i),null===t.stateNode)Fs(e,t),os(t,n,r),ls(t,n,r,i),r=!0;else if(null===e){var o=t.stateNode,s=t.memoizedProps;o.props=s;var l=o.context,c=n.contextType;"object"===typeof c&&null!==c?c=ja(c):c=Ri(t,c=Ni(n)?ji:Ti.current);var d=n.getDerivedStateFromProps,u="function"===typeof d||"function"===typeof o.getSnapshotBeforeUpdate;u||"function"!==typeof o.UNSAFE_componentWillReceiveProps&&"function"!==typeof o.componentWillReceiveProps||(s!==r||l!==c)&&ss(t,o,r,c),za=!1;var p=t.memoizedState;o.state=p,Ha(t,r,o,i),l=t.memoizedState,s!==r||p!==l||ki.current||za?("function"===typeof d&&(rs(t,n,d,r),l=t.memoizedState),(s=za||as(t,n,s,r,p,l,c))?(u||"function"!==typeof o.UNSAFE_componentWillMount&&"function"!==typeof o.componentWillMount||("function"===typeof o.componentWillMount&&o.componentWillMount(),"function"===typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount()),"function"===typeof o.componentDidMount&&(t.flags|=4194308)):("function"===typeof o.componentDidMount&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),o.props=r,o.state=l,o.context=c,r=s):("function"===typeof o.componentDidMount&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Ua(e,t),s=t.memoizedProps,c=t.type===t.elementType?s:ns(t.type,s),o.props=c,u=t.pendingProps,p=o.context,"object"===typeof(l=n.contextType)&&null!==l?l=ja(l):l=Ri(t,l=Ni(n)?ji:Ti.current);var f=n.getDerivedStateFromProps;(d="function"===typeof f||"function"===typeof o.getSnapshotBeforeUpdate)||"function"!==typeof o.UNSAFE_componentWillReceiveProps&&"function"!==typeof o.componentWillReceiveProps||(s!==u||p!==l)&&ss(t,o,r,l),za=!1,p=t.memoizedState,o.state=p,Ha(t,r,o,i);var h=t.memoizedState;s!==u||p!==h||ki.current||za?("function"===typeof f&&(rs(t,n,f,r),h=t.memoizedState),(c=za||as(t,n,c,r,p,h,l)||!1)?(d||"function"!==typeof o.UNSAFE_componentWillUpdate&&"function"!==typeof o.componentWillUpdate||("function"===typeof o.componentWillUpdate&&o.componentWillUpdate(r,h,l),"function"===typeof o.UNSAFE_componentWillUpdate&&o.UNSAFE_componentWillUpdate(r,h,l)),"function"===typeof o.componentDidUpdate&&(t.flags|=4),"function"===typeof o.getSnapshotBeforeUpdate&&(t.flags|=1024)):("function"!==typeof o.componentDidUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),"function"!==typeof o.getSnapshotBeforeUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=h),o.props=r,o.state=h,o.context=l,r=c):("function"!==typeof o.componentDidUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),"function"!==typeof o.getSnapshotBeforeUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return Ts(e,t,n,r,a,i)}function Ts(e,t,n,r,i,a){Ss(e,t);var o=0!==(128&t.flags);if(!r&&!o)return i&&Ui(t,n,!1),Qs(e,t,a);r=t.stateNode,bs.current=t;var s=o&&"function"!==typeof n.getDerivedStateFromError?null:r.render();return t.flags|=1,null!==e&&o?(t.child=va(t,e.child,null,a),t.child=va(t,null,s,a)):vs(e,t,s,a),t.memoizedState=r.state,i&&Ui(t,n,!0),t.child}function ks(e){var t=e.stateNode;t.pendingContext?Oi(0,t.pendingContext,t.pendingContext!==t.context):t.context&&Oi(0,t.context,!1),Ka(e,t.containerInfo)}function js(e,t,n,r,i){return fa(),ha(i),t.flags|=256,vs(e,t,n,r),t.child}var Rs,Ns,Is,Os,zs={dehydrated:null,treeContext:null,retryLane:0};function Ls(e){return{baseLanes:e,cachePool:null,transitions:null}}function Us(e,t,n){var r,i=t.pendingProps,o=Za.current,s=!1,l=0!==(128&t.flags);if((r=l)||(r=(null===e||null!==e.memoizedState)&&0!==(2&o)),r?(s=!0,t.flags&=-129):null!==e&&null===e.memoizedState||(o|=1),Ci(Za,1&o),null===e)return ca(t),null!==(e=t.memoizedState)&&null!==(e=e.dehydrated)?(0===(1&t.mode)?t.lanes=1:"$!"===e.data?t.lanes=8:t.lanes=1073741824,null):(l=i.children,e=i.fallback,s?(i=t.mode,s=t.child,l={mode:"hidden",children:l},0===(1&i)&&null!==s?(s.childLanes=0,s.pendingProps=l):s=Lc(l,i,0,null),e=zc(e,i,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=Ls(n),t.memoizedState=zs,e):Ms(t,l));if(null!==(o=e.memoizedState)&&null!==(r=o.dehydrated))return function(e,t,n,r,i,o,s){if(n)return 256&t.flags?(t.flags&=-257,Ds(e,t,s,r=ds(Error(a(422))))):null!==t.memoizedState?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=Lc({mode:"visible",children:r.children},i,0,null),(o=zc(o,i,s,null)).flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,0!==(1&t.mode)&&va(t,e.child,null,s),t.child.memoizedState=Ls(s),t.memoizedState=zs,o);if(0===(1&t.mode))return Ds(e,t,s,null);if("$!"===i.data){if(r=i.nextSibling&&i.nextSibling.dataset)var l=r.dgst;return r=l,Ds(e,t,s,r=ds(o=Error(a(419)),r,void 0))}if(l=0!==(s&e.childLanes),ys||l){if(null!==(r=kl)){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}0!==(i=0!==(i&(r.suspendedLanes|s))?0:i)&&i!==o.retryLane&&(o.retryLane=i,Oa(e,i),nc(r,e,i,-1))}return mc(),Ds(e,t,s,r=ds(Error(a(421))))}return"$?"===i.data?(t.flags|=128,t.child=e.child,t=Ec.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,ra=ci(i.nextSibling),na=t,ia=!0,aa=null,null!==e&&(Vi[Gi++]=qi,Vi[Gi++]=Xi,Vi[Gi++]=Ki,qi=e.id,Xi=e.overflow,Ki=t),t=Ms(t,r.children),t.flags|=4096,t)}(e,t,l,i,r,o,n);if(s){s=i.fallback,l=t.mode,r=(o=e.child).sibling;var c={mode:"hidden",children:i.children};return 0===(1&l)&&t.child!==o?((i=t.child).childLanes=0,i.pendingProps=c,t.deletions=null):(i=Ic(o,c)).subtreeFlags=14680064&o.subtreeFlags,null!==r?s=Ic(r,s):(s=zc(s,l,n,null)).flags|=2,s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,l=null===(l=e.child.memoizedState)?Ls(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},s.memoizedState=l,s.childLanes=e.childLanes&~n,t.memoizedState=zs,i}return e=(s=e.child).sibling,i=Ic(s,{mode:"visible",children:i.children}),0===(1&t.mode)&&(i.lanes=n),i.return=t,i.sibling=null,null!==e&&(null===(n=t.deletions)?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=i,t.memoizedState=null,i}function Ms(e,t){return(t=Lc({mode:"visible",children:t},e.mode,0,null)).return=e,e.child=t}function Ds(e,t,n,r){return null!==r&&ha(r),va(t,e.child,null,n),(e=Ms(t,t.pendingProps.children)).flags|=2,t.memoizedState=null,e}function Ys(e,t,n){e.lanes|=t;var r=e.alternate;null!==r&&(r.lanes|=t),Ta(e.return,t,n)}function Bs(e,t,n,r,i){var a=e.memoizedState;null===a?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function Hs(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(vs(e,t,r.children,n),0!==(2&(r=Za.current)))r=1&r|2,t.flags|=128;else{if(null!==e&&0!==(128&e.flags))e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&Ys(e,n,t);else if(19===e.tag)Ys(e,n,t);else if(null!==e.child){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;null===e.sibling;){if(null===e.return||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Ci(Za,r),0===(1&t.mode))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;null!==n;)null!==(e=n.alternate)&&null===eo(e)&&(i=n),n=n.sibling;null===(n=i)?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Bs(t,!1,i,n,a);break;case"backwards":for(n=null,i=t.child,t.child=null;null!==i;){if(null!==(e=i.alternate)&&null===eo(e)){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Bs(t,!0,n,null,a);break;case"together":Bs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Fs(e,t){0===(1&t.mode)&&null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qs(e,t,n){if(null!==e&&(t.dependencies=e.dependencies),Ll|=t.lanes,0===(n&t.childLanes))return null;if(null!==e&&t.child!==e.child)throw Error(a(153));if(null!==t.child){for(n=Ic(e=t.child,e.pendingProps),t.child=n,n.return=t;null!==e.sibling;)e=e.sibling,(n=n.sibling=Ic(e,e.pendingProps)).return=t;n.sibling=null}return t.child}function $s(e,t){if(!ia)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;null!==t;)null!==t.alternate&&(n=t),t=t.sibling;null===n?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;null!==n;)null!==n.alternate&&(r=n),n=n.sibling;null===r?t||null===e.tail?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ws(e){var t=null!==e.alternate&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;null!==i;)n|=i.lanes|i.childLanes,r|=14680064&i.subtreeFlags,r|=14680064&i.flags,i.return=e,i=i.sibling;else for(i=e.child;null!==i;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Vs(e,t,n){var r=t.pendingProps;switch(ta(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ws(t),null;case 1:case 17:return Ni(t.type)&&Ii(),Ws(t),null;case 3:return r=t.stateNode,qa(),Si(ki),Si(Ti),no(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),null!==e&&null!==e.child||(ua(t)?t.flags|=4:null===e||e.memoizedState.isDehydrated&&0===(256&t.flags)||(t.flags|=1024,null!==aa&&(oc(aa),aa=null))),Ns(e,t),Ws(t),null;case 5:Ja(t);var i=Ga(Va.current);if(n=t.type,null!==e&&null!=t.stateNode)Is(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(null===t.stateNode)throw Error(a(166));return Ws(t),null}if(e=Ga($a.current),ua(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[pi]=t,r[fi]=o,e=0!==(1&t.mode),n){case"dialog":Dr("cancel",r),Dr("close",r);break;case"iframe":case"object":case"embed":Dr("load",r);break;case"video":case"audio":for(i=0;i<zr.length;i++)Dr(zr[i],r);break;case"source":Dr("error",r);break;case"img":case"image":case"link":Dr("error",r),Dr("load",r);break;case"details":Dr("toggle",r);break;case"input":q(r,o),Dr("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},Dr("invalid",r);break;case"textarea":ie(r,o),Dr("invalid",r)}for(var l in be(n,o),i=null,o)if(o.hasOwnProperty(l)){var c=o[l];"children"===l?"string"===typeof c?r.textContent!==c&&(!0!==o.suppressHydrationWarning&&Jr(r.textContent,c,e),i=["children",c]):"number"===typeof c&&r.textContent!==""+c&&(!0!==o.suppressHydrationWarning&&Jr(r.textContent,c,e),i=["children",""+c]):s.hasOwnProperty(l)&&null!=c&&"onScroll"===l&&Dr("scroll",r)}switch(n){case"input":W(r),Z(r,o,!0);break;case"textarea":W(r),oe(r);break;case"select":case"option":break;default:"function"===typeof o.onClick&&(r.onclick=Zr)}r=i,t.updateQueue=r,null!==r&&(t.flags|=4)}else{l=9===i.nodeType?i:i.ownerDocument,"http://www.w3.org/1999/xhtml"===e&&(e=se(n)),"http://www.w3.org/1999/xhtml"===e?"script"===n?((e=l.createElement("div")).innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):"string"===typeof r.is?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),"select"===n&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[pi]=t,e[fi]=r,Rs(e,t,!1,!1),t.stateNode=e;e:{switch(l=ye(n,r),n){case"dialog":Dr("cancel",e),Dr("close",e),i=r;break;case"iframe":case"object":case"embed":Dr("load",e),i=r;break;case"video":case"audio":for(i=0;i<zr.length;i++)Dr(zr[i],e);i=r;break;case"source":Dr("error",e),i=r;break;case"img":case"image":case"link":Dr("error",e),Dr("load",e),i=r;break;case"details":Dr("toggle",e),i=r;break;case"input":q(e,r),i=K(e,r),Dr("invalid",e);break;case"option":default:i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=U({},r,{value:void 0}),Dr("invalid",e);break;case"textarea":ie(e,r),i=re(e,r),Dr("invalid",e)}for(o in be(n,i),c=i)if(c.hasOwnProperty(o)){var d=c[o];"style"===o?xe(e,d):"dangerouslySetInnerHTML"===o?null!=(d=d?d.__html:void 0)&&ue(e,d):"children"===o?"string"===typeof d?("textarea"!==n||""!==d)&&pe(e,d):"number"===typeof d&&pe(e,""+d):"suppressContentEditableWarning"!==o&&"suppressHydrationWarning"!==o&&"autoFocus"!==o&&(s.hasOwnProperty(o)?null!=d&&"onScroll"===o&&Dr("scroll",e):null!=d&&y(e,o,d,l))}switch(n){case"input":W(e),Z(e,r,!1);break;case"textarea":W(e),oe(e);break;case"option":null!=r.value&&e.setAttribute("value",""+Q(r.value));break;case"select":e.multiple=!!r.multiple,null!=(o=r.value)?ne(e,!!r.multiple,o,!1):null!=r.defaultValue&&ne(e,!!r.multiple,r.defaultValue,!0);break;default:"function"===typeof i.onClick&&(e.onclick=Zr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}null!==t.ref&&(t.flags|=512,t.flags|=2097152)}return Ws(t),null;case 6:if(e&&null!=t.stateNode)Os(e,t,e.memoizedProps,r);else{if("string"!==typeof r&&null===t.stateNode)throw Error(a(166));if(n=Ga(Va.current),Ga($a.current),ua(t)){if(r=t.stateNode,n=t.memoizedProps,r[pi]=t,(o=r.nodeValue!==n)&&null!==(e=na))switch(e.tag){case 3:Jr(r.nodeValue,n,0!==(1&e.mode));break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&Jr(r.nodeValue,n,0!==(1&e.mode))}o&&(t.flags|=4)}else(r=(9===n.nodeType?n:n.ownerDocument).createTextNode(r))[pi]=t,t.stateNode=r}return Ws(t),null;case 13:if(Si(Za),r=t.memoizedState,null===e||null!==e.memoizedState&&null!==e.memoizedState.dehydrated){if(ia&&null!==ra&&0!==(1&t.mode)&&0===(128&t.flags))pa(),fa(),t.flags|=98560,o=!1;else if(o=ua(t),null!==r&&null!==r.dehydrated){if(null===e){if(!o)throw Error(a(318));if(!(o=null!==(o=t.memoizedState)?o.dehydrated:null))throw Error(a(317));o[pi]=t}else fa(),0===(128&t.flags)&&(t.memoizedState=null),t.flags|=4;Ws(t),o=!1}else null!==aa&&(oc(aa),aa=null),o=!0;if(!o)return 65536&t.flags?t:null}return 0!==(128&t.flags)?(t.lanes=n,t):((r=null!==r)!==(null!==e&&null!==e.memoizedState)&&r&&(t.child.flags|=8192,0!==(1&t.mode)&&(null===e||0!==(1&Za.current)?0===Ol&&(Ol=3):mc())),null!==t.updateQueue&&(t.flags|=4),Ws(t),null);case 4:return qa(),Ns(e,t),null===e&&Hr(t.stateNode.containerInfo),Ws(t),null;case 10:return Ea(t.type._context),Ws(t),null;case 19:if(Si(Za),null===(o=t.memoizedState))return Ws(t),null;if(r=0!==(128&t.flags),null===(l=o.rendering))if(r)$s(o,!1);else{if(0!==Ol||null!==e&&0!==(128&e.flags))for(e=t.child;null!==e;){if(null!==(l=eo(e))){for(t.flags|=128,$s(o,!1),null!==(r=l.updateQueue)&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;null!==n;)e=r,(o=n).flags&=14680066,null===(l=o.alternate)?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=null===e?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ci(Za,1&Za.current|2),t.child}e=e.sibling}null!==o.tail&&Xe()>Hl&&(t.flags|=128,r=!0,$s(o,!1),t.lanes=4194304)}else{if(!r)if(null!==(e=eo(l))){if(t.flags|=128,r=!0,null!==(n=e.updateQueue)&&(t.updateQueue=n,t.flags|=4),$s(o,!0),null===o.tail&&"hidden"===o.tailMode&&!l.alternate&&!ia)return Ws(t),null}else 2*Xe()-o.renderingStartTime>Hl&&1073741824!==n&&(t.flags|=128,r=!0,$s(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(null!==(n=o.last)?n.sibling=l:t.child=l,o.last=l)}return null!==o.tail?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Xe(),t.sibling=null,n=Za.current,Ci(Za,r?1&n|2:1&n),t):(Ws(t),null);case 22:case 23:return uc(),r=null!==t.memoizedState,null!==e&&null!==e.memoizedState!==r&&(t.flags|=8192),r&&0!==(1&t.mode)?0!==(1073741824&Nl)&&(Ws(t),6&t.subtreeFlags&&(t.flags|=8192)):Ws(t),null;case 24:case 25:return null}throw Error(a(156,t.tag))}function Gs(e,t){switch(ta(t),t.tag){case 1:return Ni(t.type)&&Ii(),65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 3:return qa(),Si(ki),Si(Ti),no(),0!==(65536&(e=t.flags))&&0===(128&e)?(t.flags=-65537&e|128,t):null;case 5:return Ja(t),null;case 13:if(Si(Za),null!==(e=t.memoizedState)&&null!==e.dehydrated){if(null===t.alternate)throw Error(a(340));fa()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 19:return Si(Za),null;case 4:return qa(),null;case 10:return Ea(t.type._context),null;case 22:case 23:return uc(),null;default:return null}}Rs=function(e,t){for(var n=t.child;null!==n;){if(5===n.tag||6===n.tag)e.appendChild(n.stateNode);else if(4!==n.tag&&null!==n.child){n.child.return=n,n=n.child;continue}if(n===t)break;for(;null===n.sibling;){if(null===n.return||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Ns=function(){},Is=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Ga($a.current);var a,o=null;switch(n){case"input":i=K(e,i),r=K(e,r),o=[];break;case"select":i=U({},i,{value:void 0}),r=U({},r,{value:void 0}),o=[];break;case"textarea":i=re(e,i),r=re(e,r),o=[];break;default:"function"!==typeof i.onClick&&"function"===typeof r.onClick&&(e.onclick=Zr)}for(d in be(n,r),n=null,i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&null!=i[d])if("style"===d){var l=i[d];for(a in l)l.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else"dangerouslySetInnerHTML"!==d&&"children"!==d&&"suppressContentEditableWarning"!==d&&"suppressHydrationWarning"!==d&&"autoFocus"!==d&&(s.hasOwnProperty(d)?o||(o=[]):(o=o||[]).push(d,null));for(d in r){var c=r[d];if(l=null!=i?i[d]:void 0,r.hasOwnProperty(d)&&c!==l&&(null!=c||null!=l))if("style"===d)if(l){for(a in l)!l.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&l[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(o||(o=[]),o.push(d,n)),n=c;else"dangerouslySetInnerHTML"===d?(c=c?c.__html:void 0,l=l?l.__html:void 0,null!=c&&l!==c&&(o=o||[]).push(d,c)):"children"===d?"string"!==typeof c&&"number"!==typeof c||(o=o||[]).push(d,""+c):"suppressContentEditableWarning"!==d&&"suppressHydrationWarning"!==d&&(s.hasOwnProperty(d)?(null!=c&&"onScroll"===d&&Dr("scroll",e),o||l===c||(o=[])):(o=o||[]).push(d,c))}n&&(o=o||[]).push("style",n);var d=o;(t.updateQueue=d)&&(t.flags|=4)}},Os=function(e,t,n,r){n!==r&&(t.flags|=4)};var Ks=!1,qs=!1,Xs="function"===typeof WeakSet?WeakSet:Set,Js=null;function Zs(e,t){var n=e.ref;if(null!==n)if("function"===typeof n)try{n(null)}catch(r){Ac(e,t,r)}else n.current=null}function el(e,t,n){try{n()}catch(r){Ac(e,t,r)}}var tl=!1;function nl(e,t,n){var r=t.updateQueue;if(null!==(r=null!==r?r.lastEffect:null)){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,void 0!==a&&el(t,n,a)}i=i.next}while(i!==r)}}function rl(e,t){if(null!==(t=null!==(t=t.updateQueue)?t.lastEffect:null)){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function il(e){var t=e.ref;if(null!==t){var n=e.stateNode;e.tag,e=n,"function"===typeof t?t(e):t.current=e}}function al(e){var t=e.alternate;null!==t&&(e.alternate=null,al(t)),e.child=null,e.deletions=null,e.sibling=null,5===e.tag&&(null!==(t=e.stateNode)&&(delete t[pi],delete t[fi],delete t[mi],delete t[xi],delete t[gi])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ol(e){return 5===e.tag||3===e.tag||4===e.tag}function sl(e){e:for(;;){for(;null===e.sibling;){if(null===e.return||ol(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;5!==e.tag&&6!==e.tag&&18!==e.tag;){if(2&e.flags)continue e;if(null===e.child||4===e.tag)continue e;e.child.return=e,e=e.child}if(!(2&e.flags))return e.stateNode}}function ll(e,t,n){var r=e.tag;if(5===r||6===r)e=e.stateNode,t?8===n.nodeType?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(8===n.nodeType?(t=n.parentNode).insertBefore(e,n):(t=n).appendChild(e),null!==(n=n._reactRootContainer)&&void 0!==n||null!==t.onclick||(t.onclick=Zr));else if(4!==r&&null!==(e=e.child))for(ll(e,t,n),e=e.sibling;null!==e;)ll(e,t,n),e=e.sibling}function cl(e,t,n){var r=e.tag;if(5===r||6===r)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(4!==r&&null!==(e=e.child))for(cl(e,t,n),e=e.sibling;null!==e;)cl(e,t,n),e=e.sibling}var dl=null,ul=!1;function pl(e,t,n){for(n=n.child;null!==n;)fl(e,t,n),n=n.sibling}function fl(e,t,n){if(at&&"function"===typeof at.onCommitFiberUnmount)try{at.onCommitFiberUnmount(it,n)}catch(s){}switch(n.tag){case 5:qs||Zs(n,t);case 6:var r=dl,i=ul;dl=null,pl(e,t,n),ul=i,null!==(dl=r)&&(ul?(e=dl,n=n.stateNode,8===e.nodeType?e.parentNode.removeChild(n):e.removeChild(n)):dl.removeChild(n.stateNode));break;case 18:null!==dl&&(ul?(e=dl,n=n.stateNode,8===e.nodeType?li(e.parentNode,n):1===e.nodeType&&li(e,n),Ht(e)):li(dl,n.stateNode));break;case 4:r=dl,i=ul,dl=n.stateNode.containerInfo,ul=!0,pl(e,t,n),dl=r,ul=i;break;case 0:case 11:case 14:case 15:if(!qs&&(null!==(r=n.updateQueue)&&null!==(r=r.lastEffect))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,void 0!==o&&(0!==(2&a)||0!==(4&a))&&el(n,t,o),i=i.next}while(i!==r)}pl(e,t,n);break;case 1:if(!qs&&(Zs(n,t),"function"===typeof(r=n.stateNode).componentWillUnmount))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){Ac(n,t,s)}pl(e,t,n);break;case 21:pl(e,t,n);break;case 22:1&n.mode?(qs=(r=qs)||null!==n.memoizedState,pl(e,t,n),qs=r):pl(e,t,n);break;default:pl(e,t,n)}}function hl(e){var t=e.updateQueue;if(null!==t){e.updateQueue=null;var n=e.stateNode;null===n&&(n=e.stateNode=new Xs),t.forEach(function(t){var r=Tc.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function ml(e,t){var n=t.deletions;if(null!==n)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,s=t,l=s;e:for(;null!==l;){switch(l.tag){case 5:dl=l.stateNode,ul=!1;break e;case 3:case 4:dl=l.stateNode.containerInfo,ul=!0;break e}l=l.return}if(null===dl)throw Error(a(160));fl(o,s,i),dl=null,ul=!1;var c=i.alternate;null!==c&&(c.return=null),i.return=null}catch(d){Ac(i,t,d)}}if(12854&t.subtreeFlags)for(t=t.child;null!==t;)xl(t,e),t=t.sibling}function xl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ml(t,e),gl(e),4&r){try{nl(3,e,e.return),rl(3,e)}catch(x){Ac(e,e.return,x)}try{nl(5,e,e.return)}catch(x){Ac(e,e.return,x)}}break;case 1:ml(t,e),gl(e),512&r&&null!==n&&Zs(n,n.return);break;case 5:if(ml(t,e),gl(e),512&r&&null!==n&&Zs(n,n.return),32&e.flags){var i=e.stateNode;try{pe(i,"")}catch(x){Ac(e,e.return,x)}}if(4&r&&null!=(i=e.stateNode)){var o=e.memoizedProps,s=null!==n?n.memoizedProps:o,l=e.type,c=e.updateQueue;if(e.updateQueue=null,null!==c)try{"input"===l&&"radio"===o.type&&null!=o.name&&X(i,o),ye(l,s);var d=ye(l,o);for(s=0;s<c.length;s+=2){var u=c[s],p=c[s+1];"style"===u?xe(i,p):"dangerouslySetInnerHTML"===u?ue(i,p):"children"===u?pe(i,p):y(i,u,p,d)}switch(l){case"input":J(i,o);break;case"textarea":ae(i,o);break;case"select":var f=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var h=o.value;null!=h?ne(i,!!o.multiple,h,!1):f!==!!o.multiple&&(null!=o.defaultValue?ne(i,!!o.multiple,o.defaultValue,!0):ne(i,!!o.multiple,o.multiple?[]:"",!1))}i[fi]=o}catch(x){Ac(e,e.return,x)}}break;case 6:if(ml(t,e),gl(e),4&r){if(null===e.stateNode)throw Error(a(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(x){Ac(e,e.return,x)}}break;case 3:if(ml(t,e),gl(e),4&r&&null!==n&&n.memoizedState.isDehydrated)try{Ht(t.containerInfo)}catch(x){Ac(e,e.return,x)}break;case 4:default:ml(t,e),gl(e);break;case 13:ml(t,e),gl(e),8192&(i=e.child).flags&&(o=null!==i.memoizedState,i.stateNode.isHidden=o,!o||null!==i.alternate&&null!==i.alternate.memoizedState||(Bl=Xe())),4&r&&hl(e);break;case 22:if(u=null!==n&&null!==n.memoizedState,1&e.mode?(qs=(d=qs)||u,ml(t,e),qs=d):ml(t,e),gl(e),8192&r){if(d=null!==e.memoizedState,(e.stateNode.isHidden=d)&&!u&&0!==(1&e.mode))for(Js=e,u=e.child;null!==u;){for(p=Js=u;null!==Js;){switch(h=(f=Js).child,f.tag){case 0:case 11:case 14:case 15:nl(4,f,f.return);break;case 1:Zs(f,f.return);var m=f.stateNode;if("function"===typeof m.componentWillUnmount){r=f,n=f.return;try{t=r,m.props=t.memoizedProps,m.state=t.memoizedState,m.componentWillUnmount()}catch(x){Ac(r,n,x)}}break;case 5:Zs(f,f.return);break;case 22:if(null!==f.memoizedState){_l(p);continue}}null!==h?(h.return=f,Js=h):_l(p)}u=u.sibling}e:for(u=null,p=e;;){if(5===p.tag){if(null===u){u=p;try{i=p.stateNode,d?"function"===typeof(o=i.style).setProperty?o.setProperty("display","none","important"):o.display="none":(l=p.stateNode,s=void 0!==(c=p.memoizedProps.style)&&null!==c&&c.hasOwnProperty("display")?c.display:null,l.style.display=me("display",s))}catch(x){Ac(e,e.return,x)}}}else if(6===p.tag){if(null===u)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch(x){Ac(e,e.return,x)}}else if((22!==p.tag&&23!==p.tag||null===p.memoizedState||p===e)&&null!==p.child){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;null===p.sibling;){if(null===p.return||p.return===e)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:ml(t,e),gl(e),4&r&&hl(e);case 21:}}function gl(e){var t=e.flags;if(2&t){try{e:{for(var n=e.return;null!==n;){if(ol(n)){var r=n;break e}n=n.return}throw Error(a(160))}switch(r.tag){case 5:var i=r.stateNode;32&r.flags&&(pe(i,""),r.flags&=-33),cl(e,sl(e),i);break;case 3:case 4:var o=r.stateNode.containerInfo;ll(e,sl(e),o);break;default:throw Error(a(161))}}catch(s){Ac(e,e.return,s)}e.flags&=-3}4096&t&&(e.flags&=-4097)}function bl(e,t,n){Js=e,yl(e,t,n)}function yl(e,t,n){for(var r=0!==(1&e.mode);null!==Js;){var i=Js,a=i.child;if(22===i.tag&&r){var o=null!==i.memoizedState||Ks;if(!o){var s=i.alternate,l=null!==s&&null!==s.memoizedState||qs;s=Ks;var c=qs;if(Ks=o,(qs=l)&&!c)for(Js=i;null!==Js;)l=(o=Js).child,22===o.tag&&null!==o.memoizedState?wl(i):null!==l?(l.return=o,Js=l):wl(i);for(;null!==a;)Js=a,yl(a,t,n),a=a.sibling;Js=i,Ks=s,qs=c}vl(e)}else 0!==(8772&i.subtreeFlags)&&null!==a?(a.return=i,Js=a):vl(e)}}function vl(e){for(;null!==Js;){var t=Js;if(0!==(8772&t.flags)){var n=t.alternate;try{if(0!==(8772&t.flags))switch(t.tag){case 0:case 11:case 15:qs||rl(5,t);break;case 1:var r=t.stateNode;if(4&t.flags&&!qs)if(null===n)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:ns(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;null!==o&&Fa(t,o,r);break;case 3:var s=t.updateQueue;if(null!==s){if(n=null,null!==t.child)switch(t.child.tag){case 5:case 1:n=t.child.stateNode}Fa(t,s,n)}break;case 5:var l=t.stateNode;if(null===n&&4&t.flags){n=l;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:case 4:case 12:case 19:case 17:case 21:case 22:case 23:case 25:break;case 13:if(null===t.memoizedState){var d=t.alternate;if(null!==d){var u=d.memoizedState;if(null!==u){var p=u.dehydrated;null!==p&&Ht(p)}}}break;default:throw Error(a(163))}qs||512&t.flags&&il(t)}catch(f){Ac(t,t.return,f)}}if(t===e){Js=null;break}if(null!==(n=t.sibling)){n.return=t.return,Js=n;break}Js=t.return}}function _l(e){for(;null!==Js;){var t=Js;if(t===e){Js=null;break}var n=t.sibling;if(null!==n){n.return=t.return,Js=n;break}Js=t.return}}function wl(e){for(;null!==Js;){var t=Js;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{rl(4,t)}catch(l){Ac(t,n,l)}break;case 1:var r=t.stateNode;if("function"===typeof r.componentDidMount){var i=t.return;try{r.componentDidMount()}catch(l){Ac(t,i,l)}}var a=t.return;try{il(t)}catch(l){Ac(t,a,l)}break;case 5:var o=t.return;try{il(t)}catch(l){Ac(t,o,l)}}}catch(l){Ac(t,t.return,l)}if(t===e){Js=null;break}var s=t.sibling;if(null!==s){s.return=t.return,Js=s;break}Js=t.return}}var Pl,Al=Math.ceil,Sl=v.ReactCurrentDispatcher,Cl=v.ReactCurrentOwner,El=v.ReactCurrentBatchConfig,Tl=0,kl=null,jl=null,Rl=0,Nl=0,Il=Ai(0),Ol=0,zl=null,Ll=0,Ul=0,Ml=0,Dl=null,Yl=null,Bl=0,Hl=1/0,Fl=null,Ql=!1,$l=null,Wl=null,Vl=!1,Gl=null,Kl=0,ql=0,Xl=null,Jl=-1,Zl=0;function ec(){return 0!==(6&Tl)?Xe():-1!==Jl?Jl:Jl=Xe()}function tc(e){return 0===(1&e.mode)?1:0!==(2&Tl)&&0!==Rl?Rl&-Rl:null!==ma.transition?(0===Zl&&(Zl=mt()),Zl):0!==(e=yt)?e:e=void 0===(e=window.event)?16:qt(e.type)}function nc(e,t,n,r){if(50<ql)throw ql=0,Xl=null,Error(a(185));gt(e,n,r),0!==(2&Tl)&&e===kl||(e===kl&&(0===(2&Tl)&&(Ul|=n),4===Ol&&sc(e,Rl)),rc(e,r),1===n&&0===Tl&&0===(1&t.mode)&&(Hl=Xe()+500,Di&&Hi()))}function rc(e,t){var n=e.callbackNode;!function(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-ot(a),s=1<<o,l=i[o];-1===l?0!==(s&n)&&0===(s&r)||(i[o]=ft(s,t)):l<=t&&(e.expiredLanes|=s),a&=~s}}(e,t);var r=pt(e,e===kl?Rl:0);if(0===r)null!==n&&Ge(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(null!=n&&Ge(n),1===t)0===e.tag?function(e){Di=!0,Bi(e)}(lc.bind(null,e)):Bi(lc.bind(null,e)),oi(function(){0===(6&Tl)&&Hi()}),n=null;else{switch(vt(r)){case 1:n=Ze;break;case 4:n=et;break;case 16:default:n=tt;break;case 536870912:n=rt}n=kc(n,ic.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ic(e,t){if(Jl=-1,Zl=0,0!==(6&Tl))throw Error(a(327));var n=e.callbackNode;if(wc()&&e.callbackNode!==n)return null;var r=pt(e,e===kl?Rl:0);if(0===r)return null;if(0!==(30&r)||0!==(r&e.expiredLanes)||t)t=xc(e,r);else{t=r;var i=Tl;Tl|=2;var o=hc();for(kl===e&&Rl===t||(Fl=null,Hl=Xe()+500,pc(e,t));;)try{bc();break}catch(l){fc(e,l)}Ca(),Sl.current=o,Tl=i,null!==jl?t=0:(kl=null,Rl=0,t=Ol)}if(0!==t){if(2===t&&(0!==(i=ht(e))&&(r=i,t=ac(e,i))),1===t)throw n=zl,pc(e,0),sc(e,r),rc(e,Xe()),n;if(6===t)sc(e,r);else{if(i=e.current.alternate,0===(30&r)&&!function(e){for(var t=e;;){if(16384&t.flags){var n=t.updateQueue;if(null!==n&&null!==(n=n.stores))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!sr(a(),i))return!1}catch(s){return!1}}}if(n=t.child,16384&t.subtreeFlags&&null!==n)n.return=t,t=n;else{if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}(i)&&(2===(t=xc(e,r))&&(0!==(o=ht(e))&&(r=o,t=ac(e,o))),1===t))throw n=zl,pc(e,0),sc(e,r),rc(e,Xe()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(a(345));case 2:case 5:_c(e,Yl,Fl);break;case 3:if(sc(e,r),(130023424&r)===r&&10<(t=Bl+500-Xe())){if(0!==pt(e,0))break;if(((i=e.suspendedLanes)&r)!==r){ec(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=ri(_c.bind(null,e,Yl,Fl),t);break}_c(e,Yl,Fl);break;case 4:if(sc(e,r),(4194240&r)===r)break;for(t=e.eventTimes,i=-1;0<r;){var s=31-ot(r);o=1<<s,(s=t[s])>i&&(i=s),r&=~o}if(r=i,10<(r=(120>(r=Xe()-r)?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Al(r/1960))-r)){e.timeoutHandle=ri(_c.bind(null,e,Yl,Fl),r);break}_c(e,Yl,Fl);break;default:throw Error(a(329))}}}return rc(e,Xe()),e.callbackNode===n?ic.bind(null,e):null}function ac(e,t){var n=Dl;return e.current.memoizedState.isDehydrated&&(pc(e,t).flags|=256),2!==(e=xc(e,t))&&(t=Yl,Yl=n,null!==t&&oc(t)),e}function oc(e){null===Yl?Yl=e:Yl.push.apply(Yl,e)}function sc(e,t){for(t&=~Ml,t&=~Ul,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ot(t),r=1<<n;e[n]=-1,t&=~r}}function lc(e){if(0!==(6&Tl))throw Error(a(327));wc();var t=pt(e,0);if(0===(1&t))return rc(e,Xe()),null;var n=xc(e,t);if(0!==e.tag&&2===n){var r=ht(e);0!==r&&(t=r,n=ac(e,r))}if(1===n)throw n=zl,pc(e,0),sc(e,t),rc(e,Xe()),n;if(6===n)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,_c(e,Yl,Fl),rc(e,Xe()),null}function cc(e,t){var n=Tl;Tl|=1;try{return e(t)}finally{0===(Tl=n)&&(Hl=Xe()+500,Di&&Hi())}}function dc(e){null!==Gl&&0===Gl.tag&&0===(6&Tl)&&wc();var t=Tl;Tl|=1;var n=El.transition,r=yt;try{if(El.transition=null,yt=1,e)return e()}finally{yt=r,El.transition=n,0===(6&(Tl=t))&&Hi()}}function uc(){Nl=Il.current,Si(Il)}function pc(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(-1!==n&&(e.timeoutHandle=-1,ii(n)),null!==jl)for(n=jl.return;null!==n;){var r=n;switch(ta(r),r.tag){case 1:null!==(r=r.type.childContextTypes)&&void 0!==r&&Ii();break;case 3:qa(),Si(ki),Si(Ti),no();break;case 5:Ja(r);break;case 4:qa();break;case 13:case 19:Si(Za);break;case 10:Ea(r.type._context);break;case 22:case 23:uc()}n=n.return}if(kl=e,jl=e=Ic(e.current,null),Rl=Nl=t,Ol=0,zl=null,Ml=Ul=Ll=0,Yl=Dl=null,null!==Ra){for(t=0;t<Ra.length;t++)if(null!==(r=(n=Ra[t]).interleaved)){n.interleaved=null;var i=r.next,a=n.pending;if(null!==a){var o=a.next;a.next=i,r.next=o}n.pending=r}Ra=null}return e}function fc(e,t){for(;;){var n=jl;try{if(Ca(),ro.current=Jo,co){for(var r=oo.memoizedState;null!==r;){var i=r.queue;null!==i&&(i.pending=null),r=r.next}co=!1}if(ao=0,lo=so=oo=null,uo=!1,po=0,Cl.current=null,null===n||null===n.return){Ol=1,zl=t,jl=null;break}e:{var o=e,s=n.return,l=n,c=t;if(t=Rl,l.flags|=32768,null!==c&&"object"===typeof c&&"function"===typeof c.then){var d=c,u=l,p=u.tag;if(0===(1&u.mode)&&(0===p||11===p||15===p)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var h=xs(s);if(null!==h){h.flags&=-257,gs(h,s,l,0,t),1&h.mode&&ms(o,d,t),c=d;var m=(t=h).updateQueue;if(null===m){var x=new Set;x.add(c),t.updateQueue=x}else m.add(c);break e}if(0===(1&t)){ms(o,d,t),mc();break e}c=Error(a(426))}else if(ia&&1&l.mode){var g=xs(s);if(null!==g){0===(65536&g.flags)&&(g.flags|=256),gs(g,s,l,0,t),ha(cs(c,l));break e}}o=c=cs(c,l),4!==Ol&&(Ol=2),null===Dl?Dl=[o]:Dl.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t,Ba(o,fs(0,c,t));break e;case 1:l=c;var b=o.type,y=o.stateNode;if(0===(128&o.flags)&&("function"===typeof b.getDerivedStateFromError||null!==y&&"function"===typeof y.componentDidCatch&&(null===Wl||!Wl.has(y)))){o.flags|=65536,t&=-t,o.lanes|=t,Ba(o,hs(o,l,t));break e}}o=o.return}while(null!==o)}vc(n)}catch(v){t=v,jl===n&&null!==n&&(jl=n=n.return);continue}break}}function hc(){var e=Sl.current;return Sl.current=Jo,null===e?Jo:e}function mc(){0!==Ol&&3!==Ol&&2!==Ol||(Ol=4),null===kl||0===(268435455&Ll)&&0===(268435455&Ul)||sc(kl,Rl)}function xc(e,t){var n=Tl;Tl|=2;var r=hc();for(kl===e&&Rl===t||(Fl=null,pc(e,t));;)try{gc();break}catch(i){fc(e,i)}if(Ca(),Tl=n,Sl.current=r,null!==jl)throw Error(a(261));return kl=null,Rl=0,Ol}function gc(){for(;null!==jl;)yc(jl)}function bc(){for(;null!==jl&&!Ke();)yc(jl)}function yc(e){var t=Pl(e.alternate,e,Nl);e.memoizedProps=e.pendingProps,null===t?vc(e):jl=t,Cl.current=null}function vc(e){var t=e;do{var n=t.alternate;if(e=t.return,0===(32768&t.flags)){if(null!==(n=Vs(n,t,Nl)))return void(jl=n)}else{if(null!==(n=Gs(n,t)))return n.flags&=32767,void(jl=n);if(null===e)return Ol=6,void(jl=null);e.flags|=32768,e.subtreeFlags=0,e.deletions=null}if(null!==(t=t.sibling))return void(jl=t);jl=t=e}while(null!==t);0===Ol&&(Ol=5)}function _c(e,t,n){var r=yt,i=El.transition;try{El.transition=null,yt=1,function(e,t,n,r){do{wc()}while(null!==Gl);if(0!==(6&Tl))throw Error(a(327));n=e.finishedWork;var i=e.finishedLanes;if(null===n)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(function(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-ot(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}(e,o),e===kl&&(jl=kl=null,Rl=0),0===(2064&n.subtreeFlags)&&0===(2064&n.flags)||Vl||(Vl=!0,kc(tt,function(){return wc(),null})),o=0!==(15990&n.flags),0!==(15990&n.subtreeFlags)||o){o=El.transition,El.transition=null;var s=yt;yt=1;var l=Tl;Tl|=4,Cl.current=null,function(e,t){if(ei=Qt,fr(e=pr())){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{var r=(n=(n=e.ownerDocument)&&n.defaultView||window).getSelection&&n.getSelection();if(r&&0!==r.rangeCount){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch(_){n=null;break e}var s=0,l=-1,c=-1,d=0,u=0,p=e,f=null;t:for(;;){for(var h;p!==n||0!==i&&3!==p.nodeType||(l=s+i),p!==o||0!==r&&3!==p.nodeType||(c=s+r),3===p.nodeType&&(s+=p.nodeValue.length),null!==(h=p.firstChild);)f=p,p=h;for(;;){if(p===e)break t;if(f===n&&++d===i&&(l=s),f===o&&++u===r&&(c=s),null!==(h=p.nextSibling))break;f=(p=f).parentNode}p=h}n=-1===l||-1===c?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(ti={focusedElem:e,selectionRange:n},Qt=!1,Js=t;null!==Js;)if(e=(t=Js).child,0!==(1028&t.subtreeFlags)&&null!==e)e.return=t,Js=e;else for(;null!==Js;){t=Js;try{var m=t.alternate;if(0!==(1024&t.flags))switch(t.tag){case 0:case 11:case 15:case 5:case 6:case 4:case 17:break;case 1:if(null!==m){var x=m.memoizedProps,g=m.memoizedState,b=t.stateNode,y=b.getSnapshotBeforeUpdate(t.elementType===t.type?x:ns(t.type,x),g);b.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var v=t.stateNode.containerInfo;1===v.nodeType?v.textContent="":9===v.nodeType&&v.documentElement&&v.removeChild(v.documentElement);break;default:throw Error(a(163))}}catch(_){Ac(t,t.return,_)}if(null!==(e=t.sibling)){e.return=t.return,Js=e;break}Js=t.return}m=tl,tl=!1}(e,n),xl(n,e),hr(ti),Qt=!!ei,ti=ei=null,e.current=n,bl(n,e,i),qe(),Tl=l,yt=s,El.transition=o}else e.current=n;if(Vl&&(Vl=!1,Gl=e,Kl=i),o=e.pendingLanes,0===o&&(Wl=null),function(e){if(at&&"function"===typeof at.onCommitFiberRoot)try{at.onCommitFiberRoot(it,e,void 0,128===(128&e.current.flags))}catch(t){}}(n.stateNode),rc(e,Xe()),null!==t)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(Ql)throw Ql=!1,e=$l,$l=null,e;0!==(1&Kl)&&0!==e.tag&&wc(),o=e.pendingLanes,0!==(1&o)?e===Xl?ql++:(ql=0,Xl=e):ql=0,Hi()}(e,t,n,r)}finally{El.transition=i,yt=r}return null}function wc(){if(null!==Gl){var e=vt(Kl),t=El.transition,n=yt;try{if(El.transition=null,yt=16>e?16:e,null===Gl)var r=!1;else{if(e=Gl,Gl=null,Kl=0,0!==(6&Tl))throw Error(a(331));var i=Tl;for(Tl|=4,Js=e.current;null!==Js;){var o=Js,s=o.child;if(0!==(16&Js.flags)){var l=o.deletions;if(null!==l){for(var c=0;c<l.length;c++){var d=l[c];for(Js=d;null!==Js;){var u=Js;switch(u.tag){case 0:case 11:case 15:nl(8,u,o)}var p=u.child;if(null!==p)p.return=u,Js=p;else for(;null!==Js;){var f=(u=Js).sibling,h=u.return;if(al(u),u===d){Js=null;break}if(null!==f){f.return=h,Js=f;break}Js=h}}}var m=o.alternate;if(null!==m){var x=m.child;if(null!==x){m.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(null!==x)}}Js=o}}if(0!==(2064&o.subtreeFlags)&&null!==s)s.return=o,Js=s;else e:for(;null!==Js;){if(0!==(2048&(o=Js).flags))switch(o.tag){case 0:case 11:case 15:nl(9,o,o.return)}var b=o.sibling;if(null!==b){b.return=o.return,Js=b;break e}Js=o.return}}var y=e.current;for(Js=y;null!==Js;){var v=(s=Js).child;if(0!==(2064&s.subtreeFlags)&&null!==v)v.return=s,Js=v;else e:for(s=y;null!==Js;){if(0!==(2048&(l=Js).flags))try{switch(l.tag){case 0:case 11:case 15:rl(9,l)}}catch(w){Ac(l,l.return,w)}if(l===s){Js=null;break e}var _=l.sibling;if(null!==_){_.return=l.return,Js=_;break e}Js=l.return}}if(Tl=i,Hi(),at&&"function"===typeof at.onPostCommitFiberRoot)try{at.onPostCommitFiberRoot(it,e)}catch(w){}r=!0}return r}finally{yt=n,El.transition=t}}return!1}function Pc(e,t,n){e=Da(e,t=fs(0,t=cs(n,t),1),1),t=ec(),null!==e&&(gt(e,1,t),rc(e,t))}function Ac(e,t,n){if(3===e.tag)Pc(e,e,n);else for(;null!==t;){if(3===t.tag){Pc(t,e,n);break}if(1===t.tag){var r=t.stateNode;if("function"===typeof t.type.getDerivedStateFromError||"function"===typeof r.componentDidCatch&&(null===Wl||!Wl.has(r))){t=Da(t,e=hs(t,e=cs(n,e),1),1),e=ec(),null!==t&&(gt(t,1,e),rc(t,e));break}}t=t.return}}function Sc(e,t,n){var r=e.pingCache;null!==r&&r.delete(t),t=ec(),e.pingedLanes|=e.suspendedLanes&n,kl===e&&(Rl&n)===n&&(4===Ol||3===Ol&&(130023424&Rl)===Rl&&500>Xe()-Bl?pc(e,0):Ml|=n),rc(e,t)}function Cc(e,t){0===t&&(0===(1&e.mode)?t=1:(t=dt,0===(130023424&(dt<<=1))&&(dt=4194304)));var n=ec();null!==(e=Oa(e,t))&&(gt(e,t,n),rc(e,n))}function Ec(e){var t=e.memoizedState,n=0;null!==t&&(n=t.retryLane),Cc(e,n)}function Tc(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;null!==i&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(a(314))}null!==r&&r.delete(t),Cc(e,n)}function kc(e,t){return Ve(e,t)}function jc(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rc(e,t,n,r){return new jc(e,t,n,r)}function Nc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function Ic(e,t){var n=e.alternate;return null===n?((n=Rc(e.tag,t,e.key,e.mode)).elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=14680064&e.flags,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Oc(e,t,n,r,i,o){var s=2;if(r=e,"function"===typeof e)Nc(e)&&(s=1);else if("string"===typeof e)s=5;else e:switch(e){case P:return zc(n.children,i,o,t);case A:s=8,i|=8;break;case S:return(e=Rc(12,n,t,2|i)).elementType=S,e.lanes=o,e;case k:return(e=Rc(13,n,t,i)).elementType=k,e.lanes=o,e;case j:return(e=Rc(19,n,t,i)).elementType=j,e.lanes=o,e;case I:return Lc(n,i,o,t);default:if("object"===typeof e&&null!==e)switch(e.$$typeof){case C:s=10;break e;case E:s=9;break e;case T:s=11;break e;case R:s=14;break e;case N:s=16,r=null;break e}throw Error(a(130,null==e?e:typeof e,""))}return(t=Rc(s,n,t,i)).elementType=e,t.type=r,t.lanes=o,t}function zc(e,t,n,r){return(e=Rc(7,e,r,t)).lanes=n,e}function Lc(e,t,n,r){return(e=Rc(22,e,r,t)).elementType=I,e.lanes=n,e.stateNode={isHidden:!1},e}function Uc(e,t,n){return(e=Rc(6,e,null,t)).lanes=n,e}function Mc(e,t,n){return(t=Rc(4,null!==e.children?e.children:[],e.key,t)).lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Dc(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xt(0),this.expirationTimes=xt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xt(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Yc(e,t,n,r,i,a,o,s,l){return e=new Dc(e,t,n,s,l),1===t?(t=1,!0===a&&(t|=8)):t=0,a=Rc(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},La(a),e}function Bc(e){if(!e)return Ei;e:{if(He(e=e._reactInternals)!==e||1!==e.tag)throw Error(a(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ni(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(null!==t);throw Error(a(171))}if(1===e.tag){var n=e.type;if(Ni(n))return zi(e,n,t)}return t}function Hc(e,t,n,r,i,a,o,s,l){return(e=Yc(n,r,!0,e,0,a,0,s,l)).context=Bc(null),n=e.current,(a=Ma(r=ec(),i=tc(n))).callback=void 0!==t&&null!==t?t:null,Da(n,a,i),e.current.lanes=i,gt(e,i,r),rc(e,r),e}function Fc(e,t,n,r){var i=t.current,a=ec(),o=tc(i);return n=Bc(n),null===t.context?t.context=n:t.pendingContext=n,(t=Ma(a,o)).payload={element:e},null!==(r=void 0===r?null:r)&&(t.callback=r),null!==(e=Da(i,t,o))&&(nc(e,i,o,a),Ya(e,i,o)),o}function Qc(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function $c(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var n=e.retryLane;e.retryLane=0!==n&&n<t?n:t}}function Wc(e,t){$c(e,t),(e=e.alternate)&&$c(e,t)}Pl=function(e,t,n){if(null!==e)if(e.memoizedProps!==t.pendingProps||ki.current)ys=!0;else{if(0===(e.lanes&n)&&0===(128&t.flags))return ys=!1,function(e,t,n){switch(t.tag){case 3:ks(t),fa();break;case 5:Xa(t);break;case 1:Ni(t.type)&&Li(t);break;case 4:Ka(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;Ci(wa,r._currentValue),r._currentValue=i;break;case 13:if(null!==(r=t.memoizedState))return null!==r.dehydrated?(Ci(Za,1&Za.current),t.flags|=128,null):0!==(n&t.child.childLanes)?Us(e,t,n):(Ci(Za,1&Za.current),null!==(e=Qs(e,t,n))?e.sibling:null);Ci(Za,1&Za.current);break;case 19:if(r=0!==(n&t.childLanes),0!==(128&e.flags)){if(r)return Hs(e,t,n);t.flags|=128}if(null!==(i=t.memoizedState)&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ci(Za,Za.current),r)break;return null;case 22:case 23:return t.lanes=0,As(e,t,n)}return Qs(e,t,n)}(e,t,n);ys=0!==(131072&e.flags)}else ys=!1,ia&&0!==(1048576&t.flags)&&Zi(t,Wi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Fs(e,t),e=t.pendingProps;var i=Ri(t,Ti.current);ka(t,n),i=xo(null,t,r,e,i,n);var o=go();return t.flags|=1,"object"===typeof i&&null!==i&&"function"===typeof i.render&&void 0===i.$$typeof?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ni(r)?(o=!0,Li(t)):o=!1,t.memoizedState=null!==i.state&&void 0!==i.state?i.state:null,La(t),i.updater=is,t.stateNode=i,i._reactInternals=t,ls(t,r,e,n),t=Ts(null,t,r,!0,o,n)):(t.tag=0,ia&&o&&ea(t),vs(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Fs(e,t),e=t.pendingProps,r=(i=r._init)(r._payload),t.type=r,i=t.tag=function(e){if("function"===typeof e)return Nc(e)?1:0;if(void 0!==e&&null!==e){if((e=e.$$typeof)===T)return 11;if(e===R)return 14}return 2}(r),e=ns(r,e),i){case 0:t=Cs(null,t,r,e,n);break e;case 1:t=Es(null,t,r,e,n);break e;case 11:t=_s(null,t,r,e,n);break e;case 14:t=ws(null,t,r,ns(r.type,e),n);break e}throw Error(a(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,Cs(e,t,r,i=t.elementType===r?i:ns(r,i),n);case 1:return r=t.type,i=t.pendingProps,Es(e,t,r,i=t.elementType===r?i:ns(r,i),n);case 3:e:{if(ks(t),null===e)throw Error(a(387));r=t.pendingProps,i=(o=t.memoizedState).element,Ua(e,t),Ha(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,256&t.flags){t=js(e,t,r,n,i=cs(Error(a(423)),t));break e}if(r!==i){t=js(e,t,r,n,i=cs(Error(a(424)),t));break e}for(ra=ci(t.stateNode.containerInfo.firstChild),na=t,ia=!0,aa=null,n=_a(t,null,r,n),t.child=n;n;)n.flags=-3&n.flags|4096,n=n.sibling}else{if(fa(),r===i){t=Qs(e,t,n);break e}vs(e,t,r,n)}t=t.child}return t;case 5:return Xa(t),null===e&&ca(t),r=t.type,i=t.pendingProps,o=null!==e?e.memoizedProps:null,s=i.children,ni(r,i)?s=null:null!==o&&ni(r,o)&&(t.flags|=32),Ss(e,t),vs(e,t,s,n),t.child;case 6:return null===e&&ca(t),null;case 13:return Us(e,t,n);case 4:return Ka(t,t.stateNode.containerInfo),r=t.pendingProps,null===e?t.child=va(t,null,r,n):vs(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,_s(e,t,r,i=t.elementType===r?i:ns(r,i),n);case 7:return vs(e,t,t.pendingProps,n),t.child;case 8:case 12:return vs(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,s=i.value,Ci(wa,r._currentValue),r._currentValue=s,null!==o)if(sr(o.value,s)){if(o.children===i.children&&!ki.current){t=Qs(e,t,n);break e}}else for(null!==(o=t.child)&&(o.return=t);null!==o;){var l=o.dependencies;if(null!==l){s=o.child;for(var c=l.firstContext;null!==c;){if(c.context===r){if(1===o.tag){(c=Ma(-1,n&-n)).tag=2;var d=o.updateQueue;if(null!==d){var u=(d=d.shared).pending;null===u?c.next=c:(c.next=u.next,u.next=c),d.pending=c}}o.lanes|=n,null!==(c=o.alternate)&&(c.lanes|=n),Ta(o.return,n,t),l.lanes|=n;break}c=c.next}}else if(10===o.tag)s=o.type===t.type?null:o.child;else if(18===o.tag){if(null===(s=o.return))throw Error(a(341));s.lanes|=n,null!==(l=s.alternate)&&(l.lanes|=n),Ta(s,n,t),s=o.sibling}else s=o.child;if(null!==s)s.return=o;else for(s=o;null!==s;){if(s===t){s=null;break}if(null!==(o=s.sibling)){o.return=s.return,s=o;break}s=s.return}o=s}vs(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,ka(t,n),r=r(i=ja(i)),t.flags|=1,vs(e,t,r,n),t.child;case 14:return i=ns(r=t.type,t.pendingProps),ws(e,t,r,i=ns(r.type,i),n);case 15:return Ps(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ns(r,i),Fs(e,t),t.tag=1,Ni(r)?(e=!0,Li(t)):e=!1,ka(t,n),os(t,r,i),ls(t,r,i,n),Ts(null,t,r,!0,e,n);case 19:return Hs(e,t,n);case 22:return As(e,t,n)}throw Error(a(156,t.tag))};var Vc="function"===typeof reportError?reportError:function(e){console.error(e)};function Gc(e){this._internalRoot=e}function Kc(e){this._internalRoot=e}function qc(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType)}function Xc(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType&&(8!==e.nodeType||" react-mount-point-unstable "!==e.nodeValue))}function Jc(){}function Zc(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if("function"===typeof i){var s=i;i=function(){var e=Qc(o);s.call(e)}}Fc(t,o,e,i)}else o=function(e,t,n,r,i){if(i){if("function"===typeof r){var a=r;r=function(){var e=Qc(o);a.call(e)}}var o=Hc(t,r,e,0,null,!1,0,"",Jc);return e._reactRootContainer=o,e[hi]=o.current,Hr(8===e.nodeType?e.parentNode:e),dc(),o}for(;i=e.lastChild;)e.removeChild(i);if("function"===typeof r){var s=r;r=function(){var e=Qc(l);s.call(e)}}var l=Yc(e,0,!1,null,0,!1,0,"",Jc);return e._reactRootContainer=l,e[hi]=l.current,Hr(8===e.nodeType?e.parentNode:e),dc(function(){Fc(t,l,n,r)}),l}(n,t,e,i,r);return Qc(o)}Kc.prototype.render=Gc.prototype.render=function(e){var t=this._internalRoot;if(null===t)throw Error(a(409));Fc(e,t,null,null)},Kc.prototype.unmount=Gc.prototype.unmount=function(){var e=this._internalRoot;if(null!==e){this._internalRoot=null;var t=e.containerInfo;dc(function(){Fc(null,e,null,null)}),t[hi]=null}},Kc.prototype.unstable_scheduleHydration=function(e){if(e){var t=At();e={blockedOn:null,target:e,priority:t};for(var n=0;n<It.length&&0!==t&&t<It[n].priority;n++);It.splice(n,0,e),0===n&&Ut(e)}},_t=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ut(t.pendingLanes);0!==n&&(bt(t,1|n),rc(t,Xe()),0===(6&Tl)&&(Hl=Xe()+500,Hi()))}break;case 13:dc(function(){var t=Oa(e,1);if(null!==t){var n=ec();nc(t,e,1,n)}}),Wc(e,1)}},wt=function(e){if(13===e.tag){var t=Oa(e,134217728);if(null!==t)nc(t,e,134217728,ec());Wc(e,134217728)}},Pt=function(e){if(13===e.tag){var t=tc(e),n=Oa(e,t);if(null!==n)nc(n,e,t,ec());Wc(e,t)}},At=function(){return yt},St=function(e,t){var n=yt;try{return yt=e,t()}finally{yt=n}},we=function(e,t,n){switch(t){case"input":if(J(e,n),t=n.name,"radio"===n.type&&null!=t){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=_i(r);if(!i)throw Error(a(90));V(r),J(r,i)}}}break;case"textarea":ae(e,n);break;case"select":null!=(t=n.value)&&ne(e,!!n.multiple,t,!1)}},Te=cc,ke=dc;var ed={usingClientEntryPoint:!1,Events:[yi,vi,_i,Ce,Ee,cc]},td={findFiberByHostInstance:bi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},nd={bundleType:td.bundleType,version:td.version,rendererPackageName:td.rendererPackageName,rendererConfig:td.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:v.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return null===(e=$e(e))?null:e.stateNode},findFiberByHostInstance:td.findFiberByHostInstance||function(){return null},findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var rd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rd.isDisabled&&rd.supportsFiber)try{it=rd.inject(nd),at=rd}catch(de){}}t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ed,t.createPortal=function(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!qc(t))throw Error(a(200));return function(e,t,n){var r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:w,key:null==r?null:""+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},t.createRoot=function(e,t){if(!qc(e))throw Error(a(299));var n=!1,r="",i=Vc;return null!==t&&void 0!==t&&(!0===t.unstable_strictMode&&(n=!0),void 0!==t.identifierPrefix&&(r=t.identifierPrefix),void 0!==t.onRecoverableError&&(i=t.onRecoverableError)),t=Yc(e,1,!1,null,0,n,0,r,i),e[hi]=t.current,Hr(8===e.nodeType?e.parentNode:e),new Gc(t)},t.findDOMNode=function(e){if(null==e)return null;if(1===e.nodeType)return e;var t=e._reactInternals;if(void 0===t){if("function"===typeof e.render)throw Error(a(188));throw e=Object.keys(e).join(","),Error(a(268,e))}return e=null===(e=$e(t))?null:e.stateNode},t.flushSync=function(e){return dc(e)},t.hydrate=function(e,t,n){if(!Xc(t))throw Error(a(200));return Zc(null,e,t,!0,n)},t.hydrateRoot=function(e,t,n){if(!qc(e))throw Error(a(405));var r=null!=n&&n.hydratedSources||null,i=!1,o="",s=Vc;if(null!==n&&void 0!==n&&(!0===n.unstable_strictMode&&(i=!0),void 0!==n.identifierPrefix&&(o=n.identifierPrefix),void 0!==n.onRecoverableError&&(s=n.onRecoverableError)),t=Hc(t,null,e,1,null!=n?n:null,i,0,o,s),e[hi]=t.current,Hr(e),r)for(e=0;e<r.length;e++)i=(i=(n=r[e])._getVersion)(n._source),null==t.mutableSourceEagerHydrationData?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Kc(t)},t.render=function(e,t,n){if(!Xc(t))throw Error(a(200));return Zc(null,e,t,!1,n)},t.unmountComponentAtNode=function(e){if(!Xc(e))throw Error(a(40));return!!e._reactRootContainer&&(dc(function(){Zc(null,null,e,!1,function(){e._reactRootContainer=null,e[hi]=null})}),!0)},t.unstable_batchedUpdates=cc,t.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Xc(n))throw Error(a(200));if(null==e||void 0===e._reactInternals)throw Error(a(38));return Zc(e,t,n,!1,r)},t.version="18.3.1-next-f1338f8080-20240426"},763:(e,t,n)=>{"use strict";e.exports=n(983)},853:(e,t,n)=>{"use strict";e.exports=n(234)},950:(e,t,n)=>{"use strict";!function e(){if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"===typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}(),e.exports=n(730)},983:(e,t)=>{"use strict";var n="function"===typeof Symbol&&Symbol.for,r=n?Symbol.for("react.element"):60103,i=n?Symbol.for("react.portal"):60106,a=n?Symbol.for("react.fragment"):60107,o=n?Symbol.for("react.strict_mode"):60108,s=n?Symbol.for("react.profiler"):60114,l=n?Symbol.for("react.provider"):60109,c=n?Symbol.for("react.context"):60110,d=n?Symbol.for("react.async_mode"):60111,u=n?Symbol.for("react.concurrent_mode"):60111,p=n?Symbol.for("react.forward_ref"):60112,f=n?Symbol.for("react.suspense"):60113,h=n?Symbol.for("react.suspense_list"):60120,m=n?Symbol.for("react.memo"):60115,x=n?Symbol.for("react.lazy"):60116,g=n?Symbol.for("react.block"):60121,b=n?Symbol.for("react.fundamental"):60117,y=n?Symbol.for("react.responder"):60118,v=n?Symbol.for("react.scope"):60119;function _(e){if("object"===typeof e&&null!==e){var t=e.$$typeof;switch(t){case r:switch(e=e.type){case d:case u:case a:case s:case o:case f:return e;default:switch(e=e&&e.$$typeof){case c:case p:case x:case m:case l:return e;default:return t}}case i:return t}}}function w(e){return _(e)===u}t.AsyncMode=d,t.ConcurrentMode=u,t.ContextConsumer=c,t.ContextProvider=l,t.Element=r,t.ForwardRef=p,t.Fragment=a,t.Lazy=x,t.Memo=m,t.Portal=i,t.Profiler=s,t.StrictMode=o,t.Suspense=f,t.isAsyncMode=function(e){return w(e)||_(e)===d},t.isConcurrentMode=w,t.isContextConsumer=function(e){return _(e)===c},t.isContextProvider=function(e){return _(e)===l},t.isElement=function(e){return"object"===typeof e&&null!==e&&e.$$typeof===r},t.isForwardRef=function(e){return _(e)===p},t.isFragment=function(e){return _(e)===a},t.isLazy=function(e){return _(e)===x},t.isMemo=function(e){return _(e)===m},t.isPortal=function(e){return _(e)===i},t.isProfiler=function(e){return _(e)===s},t.isStrictMode=function(e){return _(e)===o},t.isSuspense=function(e){return _(e)===f},t.isValidElementType=function(e){return"string"===typeof e||"function"===typeof e||e===a||e===u||e===s||e===o||e===f||e===h||"object"===typeof e&&null!==e&&(e.$$typeof===x||e.$$typeof===m||e.$$typeof===l||e.$$typeof===c||e.$$typeof===p||e.$$typeof===b||e.$$typeof===y||e.$$typeof===v||e.$$typeof===g)},t.typeOf=_}},t={};function n(r){var i=t[r];if(void 0!==i)return i.exports;var a=t[r]={exports:{}};return e[r](a,a.exports,n),a.exports}n.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return n.d(t,{a:t}),t},(()=>{var e,t=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__;n.t=function(r,i){if(1&i&&(r=this(r)),8&i)return r;if("object"===typeof r&&r){if(4&i&&r.__esModule)return r;if(16&i&&"function"===typeof r.then)return r}var a=Object.create(null);n.r(a);var o={};e=e||[null,t({}),t([]),t(t)];for(var s=2&i&&r;("object"==typeof s||"function"==typeof s)&&!~e.indexOf(s);s=t(s))Object.getOwnPropertyNames(s).forEach(e=>o[e]=()=>r[e]);return o.default=()=>r,n.d(a,o),a}})(),n.d=(e,t)=>{for(var r in t)n.o(t,r)&&!n.o(e,r)&&Object.defineProperty(e,r,{enumerable:!0,get:t[r]})},n.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),n.r=e=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.p="/",n.nc=void 0,(()=>{"use strict";var e,t=n(43),r=n.t(t,2),i=n(391);function a(){return a=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},a.apply(this,arguments)}!function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"}(e||(e={}));const o="popstate";function s(e,t){if(!1===e||null===e||"undefined"===typeof e)throw new Error(t)}function l(e,t){if(!e){"undefined"!==typeof console&&console.warn(t);try{throw new Error(t)}catch(n){}}}function c(e,t){return{usr:e.state,key:e.key,idx:t}}function d(e,t,n,r){return void 0===n&&(n=null),a({pathname:"string"===typeof e?e:e.pathname,search:"",hash:""},"string"===typeof t?p(t):t,{state:n,key:t&&t.key||r||Math.random().toString(36).substr(2,8)})}function u(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&"?"!==n&&(t+="?"===n.charAt(0)?n:"?"+n),r&&"#"!==r&&(t+="#"===r.charAt(0)?r:"#"+r),t}function p(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function f(t,n,r,i){void 0===i&&(i={});let{window:l=document.defaultView,v5Compat:p=!1}=i,f=l.history,h=e.Pop,m=null,x=g();function g(){return(f.state||{idx:null}).idx}function b(){h=e.Pop;let t=g(),n=null==t?null:t-x;x=t,m&&m({action:h,location:v.location,delta:n})}function y(e){let t="null"!==l.location.origin?l.location.origin:l.location.href,n="string"===typeof e?e:u(e);return n=n.replace(/ $/,"%20"),s(t,"No window.location.(origin|href) available to create URL for href: "+n),new URL(n,t)}null==x&&(x=0,f.replaceState(a({},f.state,{idx:x}),""));let v={get action(){return h},get location(){return t(l,f)},listen(e){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(o,b),m=e,()=>{l.removeEventListener(o,b),m=null}},createHref:e=>n(l,e),createURL:y,encodeLocation(e){let t=y(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:function(t,n){h=e.Push;let i=d(v.location,t,n);r&&r(i,t),x=g()+1;let a=c(i,x),o=v.createHref(i);try{f.pushState(a,"",o)}catch(s){if(s instanceof DOMException&&"DataCloneError"===s.name)throw s;l.location.assign(o)}p&&m&&m({action:h,location:v.location,delta:1})},replace:function(t,n){h=e.Replace;let i=d(v.location,t,n);r&&r(i,t),x=g();let a=c(i,x),o=v.createHref(i);f.replaceState(a,"",o),p&&m&&m({action:h,location:v.location,delta:0})},go:e=>f.go(e)};return v}var h;!function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"}(h||(h={}));new Set(["lazy","caseSensitive","path","id","index","children"]);function m(e,t,n){return void 0===n&&(n="/"),x(e,t,n,!1)}function x(e,t,n,r){let i=j(("string"===typeof t?p(t):t).pathname||"/",n);if(null==i)return null;let a=g(e);!function(e){e.sort((e,t)=>e.score!==t.score?t.score-e.score:function(e,t){let n=e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n]);return n?e[e.length-1]-t[t.length-1]:0}(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)))}(a);let o=null;for(let s=0;null==o&&s<a.length;++s){let e=k(i);o=E(a[s],e,r)}return o}function g(e,t,n,r){void 0===t&&(t=[]),void 0===n&&(n=[]),void 0===r&&(r="");let i=(e,i,a)=>{let o={relativePath:void 0===a?e.path||"":a,caseSensitive:!0===e.caseSensitive,childrenIndex:i,route:e};o.relativePath.startsWith("/")&&(s(o.relativePath.startsWith(r),'Absolute route path "'+o.relativePath+'" nested under path "'+r+'" is not valid. An absolute child route path must start with the combined path of all its parent routes.'),o.relativePath=o.relativePath.slice(r.length));let l=z([r,o.relativePath]),c=n.concat(o);e.children&&e.children.length>0&&(s(!0!==e.index,'Index routes must not have child routes. Please remove all child routes from route path "'+l+'".'),g(e.children,t,c,l)),(null!=e.path||e.index)&&t.push({path:l,score:C(l,e.index),routesMeta:c})};return e.forEach((e,t)=>{var n;if(""!==e.path&&null!=(n=e.path)&&n.includes("?"))for(let r of b(e.path))i(e,t,r);else i(e,t)}),t}function b(e){let t=e.split("/");if(0===t.length)return[];let[n,...r]=t,i=n.endsWith("?"),a=n.replace(/\?$/,"");if(0===r.length)return i?[a,""]:[a];let o=b(r.join("/")),s=[];return s.push(...o.map(e=>""===e?a:[a,e].join("/"))),i&&s.push(...o),s.map(t=>e.startsWith("/")&&""===t?"/":t)}const y=/^:[\w-]+$/,v=3,_=2,w=1,P=10,A=-2,S=e=>"*"===e;function C(e,t){let n=e.split("/"),r=n.length;return n.some(S)&&(r+=A),t&&(r+=_),n.filter(e=>!S(e)).reduce((e,t)=>e+(y.test(t)?v:""===t?w:P),r)}function E(e,t,n){void 0===n&&(n=!1);let{routesMeta:r}=e,i={},a="/",o=[];for(let s=0;s<r.length;++s){let e=r[s],l=s===r.length-1,c="/"===a?t:t.slice(a.length)||"/",d=T({path:e.relativePath,caseSensitive:e.caseSensitive,end:l},c),u=e.route;if(!d&&l&&n&&!r[r.length-1].route.index&&(d=T({path:e.relativePath,caseSensitive:e.caseSensitive,end:!1},c)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:z([a,d.pathname]),pathnameBase:L(z([a,d.pathnameBase])),route:u}),"/"!==d.pathnameBase&&(a=z([a,d.pathnameBase]))}return o}function T(e,t){"string"===typeof e&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=function(e,t,n){void 0===t&&(t=!1);void 0===n&&(n=!0);l("*"===e||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were "'+e.replace(/\*$/,"/*")+'" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to "'+e.replace(/\*$/,"/*")+'".');let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(e,t,n)=>(r.push({paramName:t,isOptional:null!=n}),n?"/?([^\\/]+)?":"/([^\\/]+)"));e.endsWith("*")?(r.push({paramName:"*"}),i+="*"===e||"/*"===e?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":""!==e&&"/"!==e&&(i+="(?:(?=\\/|$))");let a=new RegExp(i,t?void 0:"i");return[a,r]}(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,"$1"),s=i.slice(1);return{params:r.reduce((e,t,n)=>{let{paramName:r,isOptional:i}=t;if("*"===r){let e=s[n]||"";o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,"$1")}const l=s[n];return e[r]=i&&!l?void 0:(l||"").replace(/%2F/g,"/"),e},{}),pathname:a,pathnameBase:o,pattern:e}}function k(e){try{return e.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(t){return l(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding ('+t+")."),e}}function j(e,t){if("/"===t)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&"/"!==r?null:e.slice(n)||"/"}function R(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified `to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the `to."+n+'` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.'}function N(e){return e.filter((e,t)=>0===t||e.route.path&&e.route.path.length>0)}function I(e,t){let n=N(e);return t?n.map((e,t)=>t===n.length-1?e.pathname:e.pathnameBase):n.map(e=>e.pathnameBase)}function O(e,t,n,r){let i;void 0===r&&(r=!1),"string"===typeof e?i=p(e):(i=a({},e),s(!i.pathname||!i.pathname.includes("?"),R("?","pathname","search",i)),s(!i.pathname||!i.pathname.includes("#"),R("#","pathname","hash",i)),s(!i.search||!i.search.includes("#"),R("#","search","hash",i)));let o,l=""===e||""===i.pathname,c=l?"/":i.pathname;if(null==c)o=n;else{let e=t.length-1;if(!r&&c.startsWith("..")){let t=c.split("/");for(;".."===t[0];)t.shift(),e-=1;i.pathname=t.join("/")}o=e>=0?t[e]:"/"}let d=function(e,t){void 0===t&&(t="/");let{pathname:n,search:r="",hash:i=""}="string"===typeof e?p(e):e,a=n?n.startsWith("/")?n:function(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(e=>{".."===e?n.length>1&&n.pop():"."!==e&&n.push(e)}),n.length>1?n.join("/"):"/"}(n,t):t;return{pathname:a,search:U(r),hash:M(i)}}(i,o),u=c&&"/"!==c&&c.endsWith("/"),f=(l||"."===c)&&n.endsWith("/");return d.pathname.endsWith("/")||!u&&!f||(d.pathname+="/"),d}const z=e=>e.join("/").replace(/\/\/+/g,"/"),L=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),U=e=>e&&"?"!==e?e.startsWith("?")?e:"?"+e:"",M=e=>e&&"#"!==e?e.startsWith("#")?e:"#"+e:"";Error;function D(e){return null!=e&&"number"===typeof e.status&&"string"===typeof e.statusText&&"boolean"===typeof e.internal&&"data"in e}const Y=["post","put","patch","delete"],B=(new Set(Y),["get",...Y]);new Set(B),new Set([301,302,303,307,308]),new Set([307,308]);Symbol("deferred");function H(){return H=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},H.apply(this,arguments)}const F=t.createContext(null);const Q=t.createContext(null);const $=t.createContext(null);const W=t.createContext(null);const V=t.createContext({outlet:null,matches:[],isDataRoute:!1});const G=t.createContext(null);function K(){return null!=t.useContext(W)}function q(){return K()||s(!1),t.useContext(W).location}function X(e){t.useContext($).static||t.useLayoutEffect(e)}function J(){let{isDataRoute:e}=t.useContext(V);return e?function(){let{router:e}=ce(se.UseNavigateStable),n=ue(le.UseNavigateStable),r=t.useRef(!1);return X(()=>{r.current=!0}),t.useCallback(function(t,i){void 0===i&&(i={}),r.current&&("number"===typeof t?e.navigate(t):e.navigate(t,H({fromRouteId:n},i)))},[e,n])}():function(){K()||s(!1);let e=t.useContext(F),{basename:n,future:r,navigator:i}=t.useContext($),{matches:a}=t.useContext(V),{pathname:o}=q(),l=JSON.stringify(I(a,r.v7_relativeSplatPath)),c=t.useRef(!1);return X(()=>{c.current=!0}),t.useCallback(function(t,r){if(void 0===r&&(r={}),!c.current)return;if("number"===typeof t)return void i.go(t);let a=O(t,JSON.parse(l),o,"path"===r.relative);null==e&&"/"!==n&&(a.pathname="/"===a.pathname?n:z([n,a.pathname])),(r.replace?i.replace:i.push)(a,r.state,r)},[n,i,l,o,e])}()}function Z(){let{matches:e}=t.useContext(V),n=e[e.length-1];return n?n.params:{}}function ee(e,n){let{relative:r}=void 0===n?{}:n,{future:i}=t.useContext($),{matches:a}=t.useContext(V),{pathname:o}=q(),s=JSON.stringify(I(a,i.v7_relativeSplatPath));return t.useMemo(()=>O(e,JSON.parse(s),o,"path"===r),[e,s,o,r])}function te(n,r,i,a){K()||s(!1);let{navigator:o}=t.useContext($),{matches:l}=t.useContext(V),c=l[l.length-1],d=c?c.params:{},u=(c&&c.pathname,c?c.pathnameBase:"/");c&&c.route;let f,h=q();if(r){var x;let e="string"===typeof r?p(r):r;"/"===u||(null==(x=e.pathname)?void 0:x.startsWith(u))||s(!1),f=e}else f=h;let g=f.pathname||"/",b=g;if("/"!==u){let e=u.replace(/^\//,"").split("/");b="/"+g.replace(/^\//,"").split("/").slice(e.length).join("/")}let y=m(n,{pathname:b});let v=oe(y&&y.map(e=>Object.assign({},e,{params:Object.assign({},d,e.params),pathname:z([u,o.encodeLocation?o.encodeLocation(e.pathname).pathname:e.pathname]),pathnameBase:"/"===e.pathnameBase?u:z([u,o.encodeLocation?o.encodeLocation(e.pathnameBase).pathname:e.pathnameBase])})),l,i,a);return r&&v?t.createElement(W.Provider,{value:{location:H({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:e.Pop}},v):v}function ne(){let e=function(){var e;let n=t.useContext(G),r=de(le.UseRouteError),i=ue(le.UseRouteError);if(void 0!==n)return n;return null==(e=r.errors)?void 0:e[i]}(),n=D(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,i="rgba(200,200,200, 0.5)",a={padding:"0.5rem",backgroundColor:i};return t.createElement(t.Fragment,null,t.createElement("h2",null,"Unexpected Application Error!"),t.createElement("h3",{style:{fontStyle:"italic"}},n),r?t.createElement("pre",{style:a},r):null,null)}const re=t.createElement(ne,null);class ie extends t.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||"idle"!==t.revalidation&&"idle"===e.revalidation?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:void 0!==e.error?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return void 0!==this.state.error?t.createElement(V.Provider,{value:this.props.routeContext},t.createElement(G.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function ae(e){let{routeContext:n,match:r,children:i}=e,a=t.useContext(F);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),t.createElement(V.Provider,{value:n},i)}function oe(e,n,r,i){var a;if(void 0===n&&(n=[]),void 0===r&&(r=null),void 0===i&&(i=null),null==e){var o;if(!r)return null;if(r.errors)e=r.matches;else{if(!(null!=(o=i)&&o.v7_partialHydration&&0===n.length&&!r.initialized&&r.matches.length>0))return null;e=r.matches}}let l=e,c=null==(a=r)?void 0:a.errors;if(null!=c){let e=l.findIndex(e=>e.route.id&&void 0!==(null==c?void 0:c[e.route.id]));e>=0||s(!1),l=l.slice(0,Math.min(l.length,e+1))}let d=!1,u=-1;if(r&&i&&i.v7_partialHydration)for(let t=0;t<l.length;t++){let e=l[t];if((e.route.HydrateFallback||e.route.hydrateFallbackElement)&&(u=t),e.route.id){let{loaderData:t,errors:n}=r,i=e.route.loader&&void 0===t[e.route.id]&&(!n||void 0===n[e.route.id]);if(e.route.lazy||i){d=!0,l=u>=0?l.slice(0,u+1):[l[0]];break}}}return l.reduceRight((e,i,a)=>{let o,s=!1,p=null,f=null;var h;r&&(o=c&&i.route.id?c[i.route.id]:void 0,p=i.route.errorElement||re,d&&(u<0&&0===a?(h="route-fallback",!1||pe[h]||(pe[h]=!0),s=!0,f=null):u===a&&(s=!0,f=i.route.hydrateFallbackElement||null)));let m=n.concat(l.slice(0,a+1)),x=()=>{let n;return n=o?p:s?f:i.route.Component?t.createElement(i.route.Component,null):i.route.element?i.route.element:e,t.createElement(ae,{match:i,routeContext:{outlet:e,matches:m,isDataRoute:null!=r},children:n})};return r&&(i.route.ErrorBoundary||i.route.errorElement||0===a)?t.createElement(ie,{location:r.location,revalidation:r.revalidation,component:p,error:o,children:x(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):x()},null)}var se=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(se||{}),le=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(le||{});function ce(e){let n=t.useContext(F);return n||s(!1),n}function de(e){let n=t.useContext(Q);return n||s(!1),n}function ue(e){let n=function(){let e=t.useContext(V);return e||s(!1),e}(),r=n.matches[n.matches.length-1];return r.route.id||s(!1),r.route.id}const pe={};function fe(e,t){null==e||e.v7_startTransition,void 0===(null==e?void 0:e.v7_relativeSplatPath)&&(!t||t.v7_relativeSplatPath),t&&(t.v7_fetcherPersist,t.v7_normalizeFormMethod,t.v7_partialHydration,t.v7_skipActionErrorRevalidation)}r.startTransition;function he(e){let{to:n,replace:r,state:i,relative:a}=e;K()||s(!1);let{future:o,static:l}=t.useContext($),{matches:c}=t.useContext(V),{pathname:d}=q(),u=J(),p=O(n,I(c,o.v7_relativeSplatPath),d,"path"===a),f=JSON.stringify(p);return t.useEffect(()=>u(JSON.parse(f),{replace:r,state:i,relative:a}),[u,f,a,r,i]),null}function me(e){s(!1)}function xe(n){let{basename:r="/",children:i=null,location:a,navigationType:o=e.Pop,navigator:l,static:c=!1,future:d}=n;K()&&s(!1);let u=r.replace(/^\/*/,"/"),f=t.useMemo(()=>({basename:u,navigator:l,static:c,future:H({v7_relativeSplatPath:!1},d)}),[u,d,l,c]);"string"===typeof a&&(a=p(a));let{pathname:h="/",search:m="",hash:x="",state:g=null,key:b="default"}=a,y=t.useMemo(()=>{let e=j(h,u);return null==e?null:{location:{pathname:e,search:m,hash:x,state:g,key:b},navigationType:o}},[u,h,m,x,g,b,o]);return null==y?null:t.createElement($.Provider,{value:f},t.createElement(W.Provider,{children:i,value:y}))}function ge(e){let{children:t,location:n}=e;return te(be(t),n)}new Promise(()=>{});t.Component;function be(e,n){void 0===n&&(n=[]);let r=[];return t.Children.forEach(e,(e,i)=>{if(!t.isValidElement(e))return;let a=[...n,i];if(e.type===t.Fragment)return void r.push.apply(r,be(e.props.children,a));e.type!==me&&s(!1),e.props.index&&e.props.children&&s(!1);let o={id:e.props.id||a.join("-"),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,loader:e.props.loader,action:e.props.action,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:null!=e.props.ErrorBoundary||null!=e.props.errorElement,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(o.children=be(e.props.children,a)),r.push(o)}),r}var ye=n(950),ve=n.t(ye,2);function _e(){return _e=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},_e.apply(this,arguments)}function we(e,t){if(null==e)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(i[n]=e[n]);return i}function Pe(e){return void 0===e&&(e=""),new URLSearchParams("string"===typeof e||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);const Ae=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"];try{window.__reactRouterVersion="6"}catch(zu){}new Map;const Se=r.startTransition;ve.flushSync,r.useId;function Ce(e){let{basename:n,children:r,future:i,window:a}=e,o=t.useRef();var s;null==o.current&&(o.current=(void 0===(s={window:a,v5Compat:!0})&&(s={}),f(function(e,t){let{pathname:n,search:r,hash:i}=e.location;return d("",{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||"default")},function(e,t){return"string"===typeof t?t:u(t)},null,s)));let l=o.current,[c,p]=t.useState({action:l.action,location:l.location}),{v7_startTransition:h}=i||{},m=t.useCallback(e=>{h&&Se?Se(()=>p(e)):p(e)},[p,h]);return t.useLayoutEffect(()=>l.listen(m),[l,m]),t.useEffect(()=>fe(i),[i]),t.createElement(xe,{basename:n,children:r,location:c.location,navigationType:c.action,navigator:l,future:i})}const Ee="undefined"!==typeof window&&"undefined"!==typeof window.document&&"undefined"!==typeof window.document.createElement,Te=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ke=t.forwardRef(function(e,n){let r,{onClick:i,relative:a,reloadDocument:o,replace:l,state:c,target:d,to:p,preventScrollReset:f,viewTransition:h}=e,m=we(e,Ae),{basename:x}=t.useContext($),g=!1;if("string"===typeof p&&Te.test(p)&&(r=p,Ee))try{let e=new URL(window.location.href),t=p.startsWith("//")?new URL(e.protocol+p):new URL(p),n=j(t.pathname,x);t.origin===e.origin&&null!=n?p=n+t.search+t.hash:g=!0}catch(zu){}let b=function(e,n){let{relative:r}=void 0===n?{}:n;K()||s(!1);let{basename:i,navigator:a}=t.useContext($),{hash:o,pathname:l,search:c}=ee(e,{relative:r}),d=l;return"/"!==i&&(d="/"===l?i:z([i,l])),a.createHref({pathname:d,search:c,hash:o})}(p,{relative:a}),y=function(e,n){let{target:r,replace:i,state:a,preventScrollReset:o,relative:s,viewTransition:l}=void 0===n?{}:n,c=J(),d=q(),p=ee(e,{relative:s});return t.useCallback(t=>{if(function(e,t){return 0===e.button&&(!t||"_self"===t)&&!function(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(e)}(t,r)){t.preventDefault();let n=void 0!==i?i:u(d)===u(p);c(e,{replace:n,state:a,preventScrollReset:o,relative:s,viewTransition:l})}},[d,c,p,i,a,r,e,o,s,l])}(p,{replace:l,state:c,target:d,preventScrollReset:f,relative:a,viewTransition:h});return t.createElement("a",_e({},m,{href:r||b,onClick:g||o?i:function(e){i&&i(e),e.defaultPrevented||y(e)},ref:n,target:d}))});var je,Re;function Ne(e){let n=t.useRef(Pe(e)),r=t.useRef(!1),i=q(),a=t.useMemo(()=>function(e,t){let n=Pe(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}(i.search,r.current?null:n.current),[i.search]),o=J(),s=t.useCallback((e,t)=>{const n=Pe("function"===typeof e?e(a):e);r.current=!0,o("?"+n,t)},[o,a]);return[a,s]}(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(je||(je={})),function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"}(Re||(Re={}));var Ie=n(528),Oe=n(324),ze=n.n(Oe);const Le=function(e){function t(e,r,l,c,p){for(var f,h,m,x,v,w=0,P=0,A=0,S=0,C=0,N=0,O=m=f=0,L=0,U=0,M=0,D=0,Y=l.length,B=Y-1,H="",F="",Q="",$="";L<Y;){if(h=l.charCodeAt(L),L===B&&0!==P+S+A+w&&(0!==P&&(h=47===P?10:47),S=A=w=0,Y++,B++),0===P+S+A+w){if(L===B&&(0<U&&(H=H.replace(u,"")),0<H.trim().length)){switch(h){case 32:case 9:case 59:case 13:case 10:break;default:H+=l.charAt(L)}h=59}switch(h){case 123:for(f=(H=H.trim()).charCodeAt(0),m=1,D=++L;L<Y;){switch(h=l.charCodeAt(L)){case 123:m++;break;case 125:m--;break;case 47:switch(h=l.charCodeAt(L+1)){case 42:case 47:e:{for(O=L+1;O<B;++O)switch(l.charCodeAt(O)){case 47:if(42===h&&42===l.charCodeAt(O-1)&&L+2!==O){L=O+1;break e}break;case 10:if(47===h){L=O+1;break e}}L=O}}break;case 91:h++;case 40:h++;case 34:case 39:for(;L++<B&&l.charCodeAt(L)!==h;);}if(0===m)break;L++}if(m=l.substring(D,L),0===f&&(f=(H=H.replace(d,"").trim()).charCodeAt(0)),64===f){switch(0<U&&(H=H.replace(u,"")),h=H.charCodeAt(1)){case 100:case 109:case 115:case 45:U=r;break;default:U=R}if(D=(m=t(r,U,m,h,p+1)).length,0<I&&(v=s(3,m,U=n(R,H,M),r,T,E,D,h,p,c),H=U.join(""),void 0!==v&&0===(D=(m=v.trim()).length)&&(h=0,m="")),0<D)switch(h){case 115:H=H.replace(_,o);case 100:case 109:case 45:m=H+"{"+m+"}";break;case 107:m=(H=H.replace(g,"$1 $2"))+"{"+m+"}",m=1===j||2===j&&a("@"+m,3)?"@-webkit-"+m+"@"+m:"@"+m;break;default:m=H+m,112===c&&(F+=m,m="")}else m=""}else m=t(r,n(r,H,M),m,c,p+1);Q+=m,m=M=U=O=f=0,H="",h=l.charCodeAt(++L);break;case 125:case 59:if(1<(D=(H=(0<U?H.replace(u,""):H).trim()).length))switch(0===O&&(f=H.charCodeAt(0),45===f||96<f&&123>f)&&(D=(H=H.replace(" ",":")).length),0<I&&void 0!==(v=s(1,H,r,e,T,E,F.length,c,p,c))&&0===(D=(H=v.trim()).length)&&(H="\0\0"),f=H.charCodeAt(0),h=H.charCodeAt(1),f){case 0:break;case 64:if(105===h||99===h){$+=H+l.charAt(L);break}default:58!==H.charCodeAt(D-1)&&(F+=i(H,f,h,H.charCodeAt(2)))}M=U=O=f=0,H="",h=l.charCodeAt(++L)}}switch(h){case 13:case 10:47===P?P=0:0===1+f&&107!==c&&0<H.length&&(U=1,H+="\0"),0<I*z&&s(0,H,r,e,T,E,F.length,c,p,c),E=1,T++;break;case 59:case 125:if(0===P+S+A+w){E++;break}default:switch(E++,x=l.charAt(L),h){case 9:case 32:if(0===S+w+P)switch(C){case 44:case 58:case 9:case 32:x="";break;default:32!==h&&(x=" ")}break;case 0:x="\\0";break;case 12:x="\\f";break;case 11:x="\\v";break;case 38:0===S+P+w&&(U=M=1,x="\f"+x);break;case 108:if(0===S+P+w+k&&0<O)switch(L-O){case 2:112===C&&58===l.charCodeAt(L-3)&&(k=C);case 8:111===N&&(k=N)}break;case 58:0===S+P+w&&(O=L);break;case 44:0===P+A+S+w&&(U=1,x+="\r");break;case 34:case 39:0===P&&(S=S===h?0:0===S?h:S);break;case 91:0===S+P+A&&w++;break;case 93:0===S+P+A&&w--;break;case 41:0===S+P+w&&A--;break;case 40:if(0===S+P+w){if(0===f)if(2*C+3*N===533);else f=1;A++}break;case 64:0===P+A+S+w+O+m&&(m=1);break;case 42:case 47:if(!(0<S+w+A))switch(P){case 0:switch(2*h+3*l.charCodeAt(L+1)){case 235:P=47;break;case 220:D=L,P=42}break;case 42:47===h&&42===C&&D+2!==L&&(33===l.charCodeAt(D+2)&&(F+=l.substring(D,L+1)),x="",P=0)}}0===P&&(H+=x)}N=C,C=h,L++}if(0<(D=F.length)){if(U=r,0<I&&(void 0!==(v=s(2,F,U,e,T,E,D,c,p,c))&&0===(F=v).length))return $+F+Q;if(F=U.join(",")+"{"+F+"}",0!==j*k){switch(2!==j||a(F,2)||(k=0),k){case 111:F=F.replace(y,":-moz-$1")+F;break;case 112:F=F.replace(b,"::-webkit-input-$1")+F.replace(b,"::-moz-$1")+F.replace(b,":-ms-input-$1")+F}k=0}}return $+F+Q}function n(e,t,n){var i=t.trim().split(m);t=i;var a=i.length,o=e.length;switch(o){case 0:case 1:var s=0;for(e=0===o?"":e[0]+" ";s<a;++s)t[s]=r(e,t[s],n).trim();break;default:var l=s=0;for(t=[];s<a;++s)for(var c=0;c<o;++c)t[l++]=r(e[c]+" ",i[s],n).trim()}return t}function r(e,t,n){var r=t.charCodeAt(0);switch(33>r&&(r=(t=t.trim()).charCodeAt(0)),r){case 38:return t.replace(x,"$1"+e.trim());case 58:return e.trim()+t.replace(x,"$1"+e.trim());default:if(0<1*n&&0<t.indexOf("\f"))return t.replace(x,(58===e.charCodeAt(0)?"":"$1")+e.trim())}return e+t}function i(e,t,n,r){var o=e+";",s=2*t+3*n+4*r;if(944===s){e=o.indexOf(":",9)+1;var l=o.substring(e,o.length-1).trim();return l=o.substring(0,e).trim()+l+";",1===j||2===j&&a(l,1)?"-webkit-"+l+l:l}if(0===j||2===j&&!a(o,1))return o;switch(s){case 1015:return 97===o.charCodeAt(10)?"-webkit-"+o+o:o;case 951:return 116===o.charCodeAt(3)?"-webkit-"+o+o:o;case 963:return 110===o.charCodeAt(5)?"-webkit-"+o+o:o;case 1009:if(100!==o.charCodeAt(4))break;case 969:case 942:return"-webkit-"+o+o;case 978:return"-webkit-"+o+"-moz-"+o+o;case 1019:case 983:return"-webkit-"+o+"-moz-"+o+"-ms-"+o+o;case 883:if(45===o.charCodeAt(8))return"-webkit-"+o+o;if(0<o.indexOf("image-set(",11))return o.replace(C,"$1-webkit-$2")+o;break;case 932:if(45===o.charCodeAt(4))switch(o.charCodeAt(5)){case 103:return"-webkit-box-"+o.replace("-grow","")+"-webkit-"+o+"-ms-"+o.replace("grow","positive")+o;case 115:return"-webkit-"+o+"-ms-"+o.replace("shrink","negative")+o;case 98:return"-webkit-"+o+"-ms-"+o.replace("basis","preferred-size")+o}return"-webkit-"+o+"-ms-"+o+o;case 964:return"-webkit-"+o+"-ms-flex-"+o+o;case 1023:if(99!==o.charCodeAt(8))break;return"-webkit-box-pack"+(l=o.substring(o.indexOf(":",15)).replace("flex-","").replace("space-between","justify"))+"-webkit-"+o+"-ms-flex-pack"+l+o;case 1005:return f.test(o)?o.replace(p,":-webkit-")+o.replace(p,":-moz-")+o:o;case 1e3:switch(t=(l=o.substring(13).trim()).indexOf("-")+1,l.charCodeAt(0)+l.charCodeAt(t)){case 226:l=o.replace(v,"tb");break;case 232:l=o.replace(v,"tb-rl");break;case 220:l=o.replace(v,"lr");break;default:return o}return"-webkit-"+o+"-ms-"+l+o;case 1017:if(-1===o.indexOf("sticky",9))break;case 975:switch(t=(o=e).length-10,s=(l=(33===o.charCodeAt(t)?o.substring(0,t):o).substring(e.indexOf(":",7)+1).trim()).charCodeAt(0)+(0|l.charCodeAt(7))){case 203:if(111>l.charCodeAt(8))break;case 115:o=o.replace(l,"-webkit-"+l)+";"+o;break;case 207:case 102:o=o.replace(l,"-webkit-"+(102<s?"inline-":"")+"box")+";"+o.replace(l,"-webkit-"+l)+";"+o.replace(l,"-ms-"+l+"box")+";"+o}return o+";";case 938:if(45===o.charCodeAt(5))switch(o.charCodeAt(6)){case 105:return l=o.replace("-items",""),"-webkit-"+o+"-webkit-box-"+l+"-ms-flex-"+l+o;case 115:return"-webkit-"+o+"-ms-flex-item-"+o.replace(P,"")+o;default:return"-webkit-"+o+"-ms-flex-line-pack"+o.replace("align-content","").replace(P,"")+o}break;case 973:case 989:if(45!==o.charCodeAt(3)||122===o.charCodeAt(4))break;case 931:case 953:if(!0===S.test(e))return 115===(l=e.substring(e.indexOf(":")+1)).charCodeAt(0)?i(e.replace("stretch","fill-available"),t,n,r).replace(":fill-available",":stretch"):o.replace(l,"-webkit-"+l)+o.replace(l,"-moz-"+l.replace("fill-",""))+o;break;case 962:if(o="-webkit-"+o+(102===o.charCodeAt(5)?"-ms-"+o:"")+o,211===n+r&&105===o.charCodeAt(13)&&0<o.indexOf("transform",10))return o.substring(0,o.indexOf(";",27)+1).replace(h,"$1-webkit-$2")+o}return o}function a(e,t){var n=e.indexOf(1===t?":":"{"),r=e.substring(0,3!==t?n:10);return n=e.substring(n+1,e.length-1),O(2!==t?r:r.replace(A,"$1"),n,t)}function o(e,t){var n=i(t,t.charCodeAt(0),t.charCodeAt(1),t.charCodeAt(2));return n!==t+";"?n.replace(w," or ($1)").substring(4):"("+t+")"}function s(e,t,n,r,i,a,o,s,l,d){for(var u,p=0,f=t;p<I;++p)switch(u=N[p].call(c,e,f,n,r,i,a,o,s,l,d)){case void 0:case!1:case!0:case null:break;default:f=u}if(f!==t)return f}function l(e){return void 0!==(e=e.prefix)&&(O=null,e?"function"!==typeof e?j=1:(j=2,O=e):j=0),l}function c(e,n){var r=e;if(33>r.charCodeAt(0)&&(r=r.trim()),r=[r],0<I){var i=s(-1,n,r,r,T,E,0,0,0,0);void 0!==i&&"string"===typeof i&&(n=i)}var a=t(R,r,n,0,0);return 0<I&&(void 0!==(i=s(-2,a,r,r,T,E,a.length,0,0,0))&&(a=i)),k=0,E=T=1,a}var d=/^\0+/g,u=/[\0\r\f]/g,p=/: */g,f=/zoo|gra/,h=/([,: ])(transform)/g,m=/,\r+?/g,x=/([\t\r\n ])*\f?&/g,g=/@(k\w+)\s*(\S*)\s*/,b=/::(place)/g,y=/:(read-only)/g,v=/[svh]\w+-[tblr]{2}/,_=/\(\s*(.*)\s*\)/g,w=/([\s\S]*?);/g,P=/-self|flex-/g,A=/[^]*?(:[rp][el]a[\w-]+)[^]*/,S=/stretch|:\s*\w+\-(?:conte|avail)/,C=/([^-])(image-set\()/,E=1,T=1,k=0,j=1,R=[],N=[],I=0,O=null,z=0;return c.use=function e(t){switch(t){case void 0:case null:I=N.length=0;break;default:if("function"===typeof t)N[I++]=t;else if("object"===typeof t)for(var n=0,r=t.length;n<r;++n)e(t[n]);else z=0|!!t}return e},c.set=l,void 0!==e&&l(e),c};const Ue={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Me(e){var t=Object.create(null);return function(n){return void 0===t[n]&&(t[n]=e(n)),t[n]}}var De=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,Ye=Me(function(e){return De.test(e)||111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&e.charCodeAt(2)<91}),Be=n(219),He=n.n(Be);function Fe(){return(Fe=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var Qe=function(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n},$e=function(e){return null!==e&&"object"==typeof e&&"[object Object]"===(e.toString?e.toString():Object.prototype.toString.call(e))&&!(0,Ie.QP)(e)},We=Object.freeze([]),Ve=Object.freeze({});function Ge(e){return"function"==typeof e}function Ke(e){return e.displayName||e.name||"Component"}function qe(e){return e&&"string"==typeof e.styledComponentId}var Xe="undefined"!=typeof process&&void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}&&({NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.REACT_APP_SC_ATTR||{NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.SC_ATTR)||"data-styled",Je="undefined"!=typeof window&&"HTMLElement"in window,Ze=Boolean("boolean"==typeof SC_DISABLE_SPEEDY?SC_DISABLE_SPEEDY:"undefined"!=typeof process&&void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}&&(void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.REACT_APP_SC_DISABLE_SPEEDY&&""!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.REACT_APP_SC_DISABLE_SPEEDY?"false"!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.REACT_APP_SC_DISABLE_SPEEDY&&{NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.REACT_APP_SC_DISABLE_SPEEDY:void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.SC_DISABLE_SPEEDY&&""!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.SC_DISABLE_SPEEDY&&("false"!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.SC_DISABLE_SPEEDY&&{NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_QOMPANY_API_BASE_URL:"https://iqompany.onrender.com/api",REACT_APP_QOMPANY_API_REGISTER_PATH:"/users/register",REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH:"/users/resend-token",REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH:"/users/verify-token",REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH:"/users/refresh-token",REACT_APP_QOMPANY_API_LOGIN_PATH:"/users/login",REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH:"/companies/create-company",REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH:"/companies/get-company-by-user-id",REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH:"/companies/upload-doc",REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH:"/companies/get-company-by-slug",REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH:"/companies/get-company-by-id",REACT_APP_QOMPANY_API_CREATE_CHAT_PATH:"/chats/create-chat",REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH:"/chats/count-chats-by-company-id",REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH:"/chats/get-chats-by-company-id",REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH:"/subscription-plans/get-all-subscription-plans",REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH:"/subscription-plans/create-subscription-plan",REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH:"/subscription-plans/update-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH:"/subscription-plans/delete-subscription-plan/",REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH:"/subscription-plans/get-subscription-plan-by-id/",REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL:"/payments/create-free-payment",REACT_APP_QOMPANY_API_PAYSTACK_INITIALIZE_URL:"/payments/paystack/initialize",REACT_APP_QOMPANY_API_PAYSTACK_VERIFY_URL:"/payments/paystack/verify",REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL:"/user-subscriptions/create-user-subscription",REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL:"/user-subscriptions/get-active-user-subscription",REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL:"/user-subscriptions/get-user-subscriptions-by-user-id",REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL:"/user-subscriptions/cancel-user-subscription"}.SC_DISABLE_SPEEDY))),et={};function tt(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];throw new Error("An error occurred. See https://git.io/JUIaE#"+e+" for more information."+(n.length>0?" Args: "+n.join(", "):""))}var nt=function(){function e(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}var t=e.prototype;return t.indexOfGroup=function(e){for(var t=0,n=0;n<e;n++)t+=this.groupSizes[n];return t},t.insertRules=function(e,t){if(e>=this.groupSizes.length){for(var n=this.groupSizes,r=n.length,i=r;e>=i;)(i<<=1)<0&&tt(16,""+e);this.groupSizes=new Uint32Array(i),this.groupSizes.set(n),this.length=i;for(var a=r;a<i;a++)this.groupSizes[a]=0}for(var o=this.indexOfGroup(e+1),s=0,l=t.length;s<l;s++)this.tag.insertRule(o,t[s])&&(this.groupSizes[e]++,o++)},t.clearGroup=function(e){if(e<this.length){var t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(var i=n;i<r;i++)this.tag.deleteRule(n)}},t.getGroup=function(e){var t="";if(e>=this.length||0===this.groupSizes[e])return t;for(var n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n,a=r;a<i;a++)t+=this.tag.getRule(a)+"/*!sc*/\n";return t},e}(),rt=new Map,it=new Map,at=1,ot=function(e){if(rt.has(e))return rt.get(e);for(;it.has(at);)at++;var t=at++;return rt.set(e,t),it.set(t,e),t},st=function(e){return it.get(e)},lt=function(e,t){t>=at&&(at=t+1),rt.set(e,t),it.set(t,e)},ct="style["+Xe+'][data-styled-version="5.3.11"]',dt=new RegExp("^"+Xe+'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),ut=function(e,t,n){for(var r,i=n.split(","),a=0,o=i.length;a<o;a++)(r=i[a])&&e.registerName(t,r)},pt=function(e,t){for(var n=(t.textContent||"").split("/*!sc*/\n"),r=[],i=0,a=n.length;i<a;i++){var o=n[i].trim();if(o){var s=o.match(dt);if(s){var l=0|parseInt(s[1],10),c=s[2];0!==l&&(lt(c,l),ut(e,c,s[3]),e.getTag().insertRules(l,r)),r.length=0}else r.push(o)}}},ft=function(){return n.nc},ht=function(e){var t=document.head,n=e||t,r=document.createElement("style"),i=function(e){for(var t=e.childNodes,n=t.length;n>=0;n--){var r=t[n];if(r&&1===r.nodeType&&r.hasAttribute(Xe))return r}}(n),a=void 0!==i?i.nextSibling:null;r.setAttribute(Xe,"active"),r.setAttribute("data-styled-version","5.3.11");var o=ft();return o&&r.setAttribute("nonce",o),n.insertBefore(r,a),r},mt=function(){function e(e){var t=this.element=ht(e);t.appendChild(document.createTextNode("")),this.sheet=function(e){if(e.sheet)return e.sheet;for(var t=document.styleSheets,n=0,r=t.length;n<r;n++){var i=t[n];if(i.ownerNode===e)return i}tt(17)}(t),this.length=0}var t=e.prototype;return t.insertRule=function(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch(e){return!1}},t.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.getRule=function(e){var t=this.sheet.cssRules[e];return void 0!==t&&"string"==typeof t.cssText?t.cssText:""},e}(),xt=function(){function e(e){var t=this.element=ht(e);this.nodes=t.childNodes,this.length=0}var t=e.prototype;return t.insertRule=function(e,t){if(e<=this.length&&e>=0){var n=document.createTextNode(t),r=this.nodes[e];return this.element.insertBefore(n,r||null),this.length++,!0}return!1},t.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},e}(),gt=function(){function e(e){this.rules=[],this.length=0}var t=e.prototype;return t.insertRule=function(e,t){return e<=this.length&&(this.rules.splice(e,0,t),this.length++,!0)},t.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.getRule=function(e){return e<this.length?this.rules[e]:""},e}(),bt=Je,yt={isServer:!Je,useCSSOMInjection:!Ze},vt=function(){function e(e,t,n){void 0===e&&(e=Ve),void 0===t&&(t={}),this.options=Fe({},yt,{},e),this.gs=t,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Je&&bt&&(bt=!1,function(e){for(var t=document.querySelectorAll(ct),n=0,r=t.length;n<r;n++){var i=t[n];i&&"active"!==i.getAttribute(Xe)&&(pt(e,i),i.parentNode&&i.parentNode.removeChild(i))}}(this))}e.registerId=function(e){return ot(e)};var t=e.prototype;return t.reconstructWithOptions=function(t,n){return void 0===n&&(n=!0),new e(Fe({},this.options,{},t),this.gs,n&&this.names||void 0)},t.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.getTag=function(){return this.tag||(this.tag=(n=(t=this.options).isServer,r=t.useCSSOMInjection,i=t.target,e=n?new gt(i):r?new mt(i):new xt(i),new nt(e)));var e,t,n,r,i},t.hasNameForId=function(e,t){return this.names.has(e)&&this.names.get(e).has(t)},t.registerName=function(e,t){if(ot(e),this.names.has(e))this.names.get(e).add(t);else{var n=new Set;n.add(t),this.names.set(e,n)}},t.insertRules=function(e,t,n){this.registerName(e,t),this.getTag().insertRules(ot(e),n)},t.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.clearRules=function(e){this.getTag().clearGroup(ot(e)),this.clearNames(e)},t.clearTag=function(){this.tag=void 0},t.toString=function(){return function(e){for(var t=e.getTag(),n=t.length,r="",i=0;i<n;i++){var a=st(i);if(void 0!==a){var o=e.names.get(a),s=t.getGroup(i);if(o&&s&&o.size){var l=Xe+".g"+i+'[id="'+a+'"]',c="";void 0!==o&&o.forEach(function(e){e.length>0&&(c+=e+",")}),r+=""+s+l+'{content:"'+c+'"}/*!sc*/\n'}}}return r}(this)},e}(),_t=/(a)(d)/gi,wt=function(e){return String.fromCharCode(e+(e>25?39:97))};function Pt(e){var t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=wt(t%52)+n;return(wt(t%52)+n).replace(_t,"$1-$2")}var At=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},St=function(e){return At(5381,e)};function Ct(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(Ge(n)&&!qe(n))return!1}return!0}var Et=St("5.3.11"),Tt=function(){function e(e,t,n){this.rules=e,this.staticRulesId="",this.isStatic=(void 0===n||n.isStatic)&&Ct(e),this.componentId=t,this.baseHash=At(Et,t),this.baseStyle=n,vt.registerId(t)}return e.prototype.generateAndInjectStyles=function(e,t,n){var r=this.componentId,i=[];if(this.baseStyle&&i.push(this.baseStyle.generateAndInjectStyles(e,t,n)),this.isStatic&&!n.hash)if(this.staticRulesId&&t.hasNameForId(r,this.staticRulesId))i.push(this.staticRulesId);else{var a=Wt(this.rules,e,t,n).join(""),o=Pt(At(this.baseHash,a)>>>0);if(!t.hasNameForId(r,o)){var s=n(a,"."+o,void 0,r);t.insertRules(r,o,s)}i.push(o),this.staticRulesId=o}else{for(var l=this.rules.length,c=At(this.baseHash,n.hash),d="",u=0;u<l;u++){var p=this.rules[u];if("string"==typeof p)d+=p;else if(p){var f=Wt(p,e,t,n),h=Array.isArray(f)?f.join(""):f;c=At(c,h+u),d+=h}}if(d){var m=Pt(c>>>0);if(!t.hasNameForId(r,m)){var x=n(d,"."+m,void 0,r);t.insertRules(r,m,x)}i.push(m)}}return i.join(" ")},e}(),kt=/^\s*\/\/.*$/gm,jt=[":","[",".","#"];function Rt(e){var t,n,r,i,a=void 0===e?Ve:e,o=a.options,s=void 0===o?Ve:o,l=a.plugins,c=void 0===l?We:l,d=new Le(s),u=[],p=function(e){function t(t){if(t)try{e(t+"}")}catch(e){}}return function(n,r,i,a,o,s,l,c,d,u){switch(n){case 1:if(0===d&&64===r.charCodeAt(0))return e(r+";"),"";break;case 2:if(0===c)return r+"/*|*/";break;case 3:switch(c){case 102:case 112:return e(i[0]+r),"";default:return r+(0===u?"/*|*/":"")}case-2:r.split("/*|*/}").forEach(t)}}}(function(e){u.push(e)}),f=function(e,r,a){return 0===r&&-1!==jt.indexOf(a[n.length])||a.match(i)?e:"."+t};function h(e,a,o,s){void 0===s&&(s="&");var l=e.replace(kt,""),c=a&&o?o+" "+a+" { "+l+" }":l;return t=s,n=a,r=new RegExp("\\"+n+"\\b","g"),i=new RegExp("(\\"+n+"\\b){2,}"),d(o||!a?"":a,c)}return d.use([].concat(c,[function(e,t,i){2===e&&i.length&&i[0].lastIndexOf(n)>0&&(i[0]=i[0].replace(r,f))},p,function(e){if(-2===e){var t=u;return u=[],t}}])),h.hash=c.length?c.reduce(function(e,t){return t.name||tt(15),At(e,t.name)},5381).toString():"",h}var Nt=t.createContext(),It=(Nt.Consumer,t.createContext()),Ot=(It.Consumer,new vt),zt=Rt();function Lt(){return(0,t.useContext)(Nt)||Ot}function Ut(){return(0,t.useContext)(It)||zt}function Mt(e){var n=(0,t.useState)(e.stylisPlugins),r=n[0],i=n[1],a=Lt(),o=(0,t.useMemo)(function(){var t=a;return e.sheet?t=e.sheet:e.target&&(t=t.reconstructWithOptions({target:e.target},!1)),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t},[e.disableCSSOMInjection,e.sheet,e.target]),s=(0,t.useMemo)(function(){return Rt({options:{prefix:!e.disableVendorPrefixes},plugins:r})},[e.disableVendorPrefixes,r]);return(0,t.useEffect)(function(){ze()(r,e.stylisPlugins)||i(e.stylisPlugins)},[e.stylisPlugins]),t.createElement(Nt.Provider,{value:o},t.createElement(It.Provider,{value:s},e.children))}var Dt=function(){function e(e,t){var n=this;this.inject=function(e,t){void 0===t&&(t=zt);var r=n.name+t.hash;e.hasNameForId(n.id,r)||e.insertRules(n.id,r,t(n.rules,r,"@keyframes"))},this.toString=function(){return tt(12,String(n.name))},this.name=e,this.id="sc-keyframes-"+e,this.rules=t}return e.prototype.getName=function(e){return void 0===e&&(e=zt),this.name+e.hash},e}(),Yt=/([A-Z])/,Bt=/([A-Z])/g,Ht=/^ms-/,Ft=function(e){return"-"+e.toLowerCase()};function Qt(e){return Yt.test(e)?e.replace(Bt,Ft).replace(Ht,"-ms-"):e}var $t=function(e){return null==e||!1===e||""===e};function Wt(e,t,n,r){if(Array.isArray(e)){for(var i,a=[],o=0,s=e.length;o<s;o+=1)""!==(i=Wt(e[o],t,n,r))&&(Array.isArray(i)?a.push.apply(a,i):a.push(i));return a}return $t(e)?"":qe(e)?"."+e.styledComponentId:Ge(e)?"function"!=typeof(l=e)||l.prototype&&l.prototype.isReactComponent||!t?e:Wt(e(t),t,n,r):e instanceof Dt?n?(e.inject(n,r),e.getName(r)):e:$e(e)?function e(t,n){var r,i,a=[];for(var o in t)t.hasOwnProperty(o)&&!$t(t[o])&&(Array.isArray(t[o])&&t[o].isCss||Ge(t[o])?a.push(Qt(o)+":",t[o],";"):$e(t[o])?a.push.apply(a,e(t[o],o)):a.push(Qt(o)+": "+(r=o,(null==(i=t[o])||"boolean"==typeof i||""===i?"":"number"!=typeof i||0===i||r in Ue||r.startsWith("--")?String(i).trim():i+"px")+";")));return n?[n+" {"].concat(a,["}"]):a}(e):e.toString();var l}var Vt=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function Gt(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return Ge(e)||$e(e)?Vt(Wt(Qe(We,[e].concat(n)))):0===n.length&&1===e.length&&"string"==typeof e[0]?e:Vt(Wt(Qe(e,n)))}new Set;var Kt=function(e,t,n){return void 0===n&&(n=Ve),e.theme!==n.theme&&e.theme||t||n.theme},qt=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Xt=/(^-|-$)/g;function Jt(e){return e.replace(qt,"-").replace(Xt,"")}var Zt=function(e){return Pt(St(e)>>>0)};function en(e){return"string"==typeof e&&!0}var tn=function(e){return"function"==typeof e||"object"==typeof e&&null!==e&&!Array.isArray(e)},nn=function(e){return"__proto__"!==e&&"constructor"!==e&&"prototype"!==e};function rn(e,t,n){var r=e[n];tn(t)&&tn(r)?an(r,t):e[n]=t}function an(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];for(var i=0,a=n;i<a.length;i++){var o=a[i];if(tn(o))for(var s in o)nn(s)&&rn(e,o[s],s)}return e}var on=t.createContext();on.Consumer;var sn={};function ln(e,n,r){var i=qe(e),a=!en(e),o=n.attrs,s=void 0===o?We:o,l=n.componentId,c=void 0===l?function(e,t){var n="string"!=typeof e?"sc":Jt(e);sn[n]=(sn[n]||0)+1;var r=n+"-"+Zt("5.3.11"+n+sn[n]);return t?t+"-"+r:r}(n.displayName,n.parentComponentId):l,d=n.displayName,u=void 0===d?function(e){return en(e)?"styled."+e:"Styled("+Ke(e)+")"}(e):d,p=n.displayName&&n.componentId?Jt(n.displayName)+"-"+n.componentId:n.componentId||c,f=i&&e.attrs?Array.prototype.concat(e.attrs,s).filter(Boolean):s,h=n.shouldForwardProp;i&&e.shouldForwardProp&&(h=n.shouldForwardProp?function(t,r,i){return e.shouldForwardProp(t,r,i)&&n.shouldForwardProp(t,r,i)}:e.shouldForwardProp);var m,x=new Tt(r,p,i?e.componentStyle:void 0),g=x.isStatic&&0===s.length,b=function(e,n){return function(e,n,r,i){var a=e.attrs,o=e.componentStyle,s=e.defaultProps,l=e.foldedComponentIds,c=e.shouldForwardProp,d=e.styledComponentId,u=e.target,p=function(e,t,n){void 0===e&&(e=Ve);var r=Fe({},t,{theme:e}),i={};return n.forEach(function(e){var t,n,a,o=e;for(t in Ge(o)&&(o=o(r)),o)r[t]=i[t]="className"===t?(n=i[t],a=o[t],n&&a?n+" "+a:n||a):o[t]}),[r,i]}(Kt(n,(0,t.useContext)(on),s)||Ve,n,a),f=p[0],h=p[1],m=function(e,t,n){var r=Lt(),i=Ut();return t?e.generateAndInjectStyles(Ve,r,i):e.generateAndInjectStyles(n,r,i)}(o,i,f),x=r,g=h.$as||n.$as||h.as||n.as||u,b=en(g),y=h!==n?Fe({},n,{},h):n,v={};for(var _ in y)"$"!==_[0]&&"as"!==_&&("forwardedAs"===_?v.as=y[_]:(c?c(_,Ye,g):!b||Ye(_))&&(v[_]=y[_]));return n.style&&h.style!==n.style&&(v.style=Fe({},n.style,{},h.style)),v.className=Array.prototype.concat(l,d,m!==d?m:null,n.className,h.className).filter(Boolean).join(" "),v.ref=x,(0,t.createElement)(g,v)}(m,e,n,g)};return b.displayName=u,(m=t.forwardRef(b)).attrs=f,m.componentStyle=x,m.displayName=u,m.shouldForwardProp=h,m.foldedComponentIds=i?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):We,m.styledComponentId=p,m.target=i?e.target:e,m.withComponent=function(e){var t=n.componentId,i=function(e,t){if(null==e)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(i[n]=e[n]);return i}(n,["componentId"]),a=t&&t+"-"+(en(e)?e:Jt(Ke(e)));return ln(e,Fe({},i,{attrs:f,componentId:a}),r)},Object.defineProperty(m,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(t){this._foldedDefaultProps=i?an({},e.defaultProps,t):t}}),Object.defineProperty(m,"toString",{value:function(){return"."+m.styledComponentId}}),a&&He()(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),m}var cn=function(e){return function e(t,n,r){if(void 0===r&&(r=Ve),!(0,Ie.Hy)(n))return tt(1,String(n));var i=function(){return t(n,r,Gt.apply(void 0,arguments))};return i.withConfig=function(i){return e(t,n,Fe({},r,{},i))},i.attrs=function(i){return e(t,n,Fe({},r,{attrs:Array.prototype.concat(r.attrs,i).filter(Boolean)}))},i}(ln,e)};["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","textPath","tspan"].forEach(function(e){cn[e]=cn(e)});var dn=function(){function e(e,t){this.rules=e,this.componentId=t,this.isStatic=Ct(e),vt.registerId(this.componentId+1)}var t=e.prototype;return t.createStyles=function(e,t,n,r){var i=r(Wt(this.rules,t,n,r).join(""),""),a=this.componentId+e;n.insertRules(a,a,i)},t.removeStyles=function(e,t){t.clearRules(this.componentId+e)},t.renderStyles=function(e,t,n,r){e>2&&vt.registerId(this.componentId+e),this.removeStyles(e,n),this.createStyles(e,t,n,r)},e}();function un(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];var i=Gt.apply(void 0,[e].concat(n)).join(""),a=Zt(i);return new Dt(a,i)}!function(){function e(){var e=this;this._emitSheetCSS=function(){var t=e.instance.toString();if(!t)return"";var n=ft();return"<style "+[n&&'nonce="'+n+'"',Xe+'="true"','data-styled-version="5.3.11"'].filter(Boolean).join(" ")+">"+t+"</style>"},this.getStyleTags=function(){return e.sealed?tt(2):e._emitSheetCSS()},this.getStyleElement=function(){var n;if(e.sealed)return tt(2);var r=((n={})[Xe]="",n["data-styled-version"]="5.3.11",n.dangerouslySetInnerHTML={__html:e.instance.toString()},n),i=ft();return i&&(r.nonce=i),[t.createElement("style",Fe({},r,{key:"sc-0-0"}))]},this.seal=function(){e.sealed=!0},this.instance=new vt({isServer:!0}),this.sealed=!1}var n=e.prototype;n.collectStyles=function(e){return this.sealed?tt(2):t.createElement(Mt,{sheet:this.instance},e)},n.interleaveWithNodeStream=function(e){return tt(3)}}();const pn=cn,fn=JSON.parse('{"U":{"name":"Modern Gradient AI UI","theme":{"mode":"light","background":{"type":"radial-gradient","colors":["#e2ebf8","#e2ebf8","#e2ebf8","white","#f8f2ff"],"direction":"centered radial"},"textColor":"#000000","fontFamily":"\'Satoshi\', Inter, sans-serif","fontWeight":{"heading":"700","subheading":"500","body":"400"},"borderRadius":"16px","boxShadow":"0px 4px 12px rgba(0, 0, 0, 0.08)"},"typography":{"h1":{"fontSize":"36px","fontWeight":"700","lineHeight":"44px"},"h2":{"fontSize":"24px","fontWeight":"600","lineHeight":"32px"},"body":{"fontSize":"16px","fontWeight":"400","lineHeight":"24px"},"small":{"fontSize":"14px","fontWeight":"400","lineHeight":"20px"}},"components":{"header":{"layout":"horizontal","alignment":"center-between","padding":"24px","elements":["logo","navLinks","authButtons"],"navLinks":{"fontSize":"14px","spacing":"20px","hoverEffect":"underline on hover","textTransform":"none"}},"heroSection":{"alignment":"center","spacing":"medium","maxWidth":"800px","marginTop":"100px","elements":["headline","subtext","chatInput"]},"chatInput":{"type":"card","background":"#ffffff","borderRadius":"16px","padding":"24px","boxShadow":"0 8px 16px rgba(0,0,0,0.08)","layout":"horizontal","elements":["inputField","attachButton","privacyToggle","sendButton"]},"button":{"default":{"borderRadius":"12px","padding":"10px 20px","fontSize":"14px","fontWeight":"500","backgroundColor":"#000000","textColor":"#ffffff"},"secondary":{"backgroundColor":"#f4f4f4","textColor":"#000000"},"rounded":true}},"icons":{"style":"outlined","strokeWidth":"2px","primaryColor":"#555","hoverColor":"#000"},"animations":{"hover":{"button":{"transition":"all 0.3s ease","scale":"1.02"}},"focus":{"inputField":{"outline":"2px solid #aaa"}}},"spacing":{"small":"8px","medium":"16px","large":"32px"},"layout":{"containerMaxWidth":"1500px","breakpoints":{"mobile":"640px","tablet":"768px","desktop":"1024px"},"alignment":"centered column layout"}}}').U,hn=fn.theme,mn=fn.typography,xn=fn.components,gn=(fn.icons,fn.animations),bn=fn.spacing,yn=fn.layout,vn=(function(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];var a=Gt.apply(void 0,[e].concat(r)),o="sc-global-"+Zt(JSON.stringify(a)),s=new dn(a,o);function l(e){var n=Lt(),r=Ut(),i=(0,t.useContext)(on),a=(0,t.useRef)(n.allocateGSInstance(o)).current;return n.server&&c(a,e,n,i,r),(0,t.useLayoutEffect)(function(){if(!n.server)return c(a,e,n,i,r),function(){return s.removeStyles(a,n)}},[a,e,n,i,r]),null}function c(e,t,n,r,i){if(s.isStatic)s.renderStyles(e,et,n,i);else{var a=Fe({},t,{theme:Kt(t,r,l.defaultProps)});s.renderStyles(e,a,n,i)}}return t.memo(l)})`
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Regular.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Regular.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Medium.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Medium.woff') format('woff');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Bold.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Bold.woff') format('woff');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  :root {
    ${Object.entries({"--font-family":hn.fontFamily,"--font-weight-heading":hn.fontWeight.heading,"--font-weight-subheading":hn.fontWeight.subheading,"--font-weight-body":hn.fontWeight.body,"--border-radius":hn.borderRadius,"--box-shadow":hn.boxShadow,"--spacing-small":bn.small,"--spacing-medium":bn.medium,"--spacing-large":bn.large,"--container-max-width":yn.containerMaxWidth}).map(e=>{let[t,n]=e;return`${t}: ${n};`}).join("\n    ")}
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Satoshi', Inter, sans-serif;
    font-weight: ${hn.fontWeight.body};
    line-height: 1.5;
    color: ${hn.textColor};
    background: radial-gradient(circle at center, ${hn.background.colors.join(", ")});
    min-height: 100vh;
    padding-top: 80px;
  }

  h1 {
    font-size: ${mn.h1.fontSize};
    font-weight: ${mn.h1.fontWeight};
    line-height: ${mn.h1.lineHeight};
  }

  h2 {
    font-size: ${mn.h2.fontSize};
    font-weight: ${mn.h2.fontWeight};
    line-height: ${mn.h2.lineHeight};
  }

  p {
    font-size: ${mn.body.fontSize};
    font-weight: ${mn.body.fontWeight};
    line-height: ${mn.body.lineHeight};
  }

  small {
    font-size: ${mn.small.fontSize};
    font-weight: ${mn.small.fontWeight};
    line-height: ${mn.small.lineHeight};
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
  }

  input {
    font-family: inherit;
    border: none;
    outline: none;
  }

  a {
    text-decoration: none;
    color: inherit;
  }
`;var _n=n(579);const wn=pn.button`
  border-radius: ${xn.button.default.borderRadius};
  padding: ${xn.button.default.padding};
  font-size: ${xn.button.default.fontSize};
  font-weight: ${xn.button.default.fontWeight};
  min-height: 48px;
  background-color: ${e=>"secondary"===e.variant?xn.button.secondary.backgroundColor:xn.button.default.backgroundColor};
  color: ${e=>"secondary"===e.variant?xn.button.secondary.textColor:xn.button.default.textColor};
  transition: ${gn.hover.button.transition};
  border-radius: ${xn.button.rounded?"50px":xn.button.default.borderRadius};
  border: none;
  cursor: pointer;
  
  &:hover {
    transform: scale(${gn.hover.button.scale});
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: 768px) {
    min-height: 44px;
    padding: 10px 16px;
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    min-height: 42px;
    padding: 9px 14px;
    font-size: 14px;
  }
`,Pn=e=>{let{children:t,variant:n="default",onClick:r,disabled:i=!1,type:a="button",...o}=e;return(0,_n.jsx)(wn,{variant:n,onClick:r,disabled:i,type:a,...o,children:t})},An=n.p+"static/media/logo.03c87bedeafd4c14924f.png",Sn=n.p+"static/media/QLogo.80caa13275f0a516afd9.png",Cn=pn.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`,En=pn.img`
  height: 48px;
  width: auto;
  display: block;
  @media (max-width: 600px) {
    display: none;
  }
`,Tn=pn.img`
  height: 40px;
  width: auto;
  display: none;
  @media (max-width: 600px) {
    display: block;
  }
`,kn=()=>{const e=J();return(0,_n.jsxs)(Cn,{onClick:()=>{e("/")},children:[(0,_n.jsx)(En,{src:An,alt:"Qompany Logo"}),(0,_n.jsx)(Tn,{src:Sn,alt:"Q Logo"})]})},jn=pn.div`
  position: fixed;
  left: 0;
  top: 80px;
  height: calc(100vh - 80px);
  width: 280px;
  background: #ffffff;
  border-right: 1px solid #e0e0e0;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  z-index: 999;
  overflow-y: auto;
  transition: transform 0.3s ease;
  transform: ${e=>e.isOpen?"translateX(0)":"translateX(-100%)"};
  
  @media (min-width: 769px) {
    transform: translateX(0);
  }
  
  @media (max-width: 768px) {
    top: 64px;
    height: calc(100vh - 64px);
    width: 100%;
    max-width: 320px;
    box-shadow: 4px 0 12px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: 480px) {
    top: 60px;
    height: calc(100vh - 60px);
    max-width: 280px;
  }
`,Rn=(pn.div`
  padding: 24px 20px 20px;
  border-bottom: 1px solid #f0f0f0;
  background: #fafbfc;
`,pn.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
`,pn.p`
  font-size: 14px;
  color: #666;
  margin: 4px 0 0 0;
`,pn.div`
  padding: 20px 0;
  
  @media (max-width: 768px) {
    padding: 16px 0;
  }
  
  @media (max-width: 480px) {
    padding: 12px 0;
  }
`),Nn=pn.div`
  padding: 0 20px 12px;
  font-size: 12px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,In=pn.div`
  padding: 14px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  background: ${e=>e.isActive?"#f8f9ff":"transparent"};
  border-left-color: ${e=>e.isActive?"#007AFF":"transparent"};
  margin: 2px 0;
  
  &:hover {
    background: #f8f9ff;
    border-left-color: #007AFF;
  }
  
  @media (max-width: 768px) {
    padding: 16px 20px;
    margin: 1px 0;
  }
  
  @media (max-width: 480px) {
    padding: 14px 16px;
  }
`,On=pn.span`
  font-size: 14px;
  font-weight: 500;
  color: ${e=>e.isActive?"#007AFF":"#333"};
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
  }
`,zn=pn.span`
  margin-right: 12px;
  font-size: 16px;
  color: ${e=>e.isActive?"#007AFF":"#666"};
`,Ln=pn.button`
  position: fixed;
  left: 20px;
  top: 100px;
  z-index: 1001;
  background: #007AFF;
  color: white;
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
  transition: all 0.3s ease;
  font-size: 16px;
  
  &:hover {
    background: #0056cc;
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (min-width: 769px) {
    display: none;
  }
  
  @media (max-width: 768px) {
    left: 16px;
    top: 84px;
    width: 44px;
    height: 44px;
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    left: 12px;
    top: 80px;
    width: 40px;
    height: 40px;
    font-size: 13px;
  }
  
  @media (max-width: 360px) {
    left: 8px;
    top: 76px;
    width: 36px;
    height: 36px;
    font-size: 12px;
  }
`,Un=pn.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
  opacity: ${e=>e.isOpen?1:0};
  visibility: ${e=>e.isOpen?"visible":"hidden"};
  transition: all 0.3s ease;
  
  @media (min-width: 769px) {
    display: none;
  }
`,Mn=e=>{let{isAdmin:n}=e;const[r,i]=(0,t.useState)(!1),a=J(),o=q(),s=e=>{a(e),i(!1)},l=e=>o.pathname===e;return n?(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(Ln,{onClick:()=>i(!r),children:r?"\u2715":"\u2630"}),(0,_n.jsx)(Un,{isOpen:r,onClick:()=>i(!1)}),(0,_n.jsx)(jn,{isOpen:r,children:(0,_n.jsxs)(Rn,{children:[(0,_n.jsx)("br",{}),(0,_n.jsx)(Nn,{children:"Dashboard"}),(0,_n.jsxs)(In,{isActive:l("/dashboard"),onClick:()=>s("/dashboard"),children:[(0,_n.jsx)(zn,{children:"\ud83c\udfe0"}),(0,_n.jsx)(On,{isActive:l("/dashboard"),onClick:()=>s("/dashboard"),children:"Dashboard"})]}),(0,_n.jsx)("br",{}),(0,_n.jsx)(Nn,{children:"Configurations"}),[{id:"subscription-plans",label:"Subscription Plans",icon:"\ud83d\udccb",path:"/admin/subscription-plans"},{id:"payments",label:"Payments",icon:"\ud83d\udcb3",path:"/admin/payments"},{id:"users",label:"Users",icon:"\ud83d\udc65",path:"/admin/users"},{id:"companies",label:"Companies",icon:"\ud83c\udfe2",path:"/admin/companies"},{id:"chats",label:"Chats",icon:"\ud83d\udcac",path:"/admin/chats"},{id:"user-subscriptions",label:"User Subscriptions",icon:"\ud83d\udd17",path:"/admin/user-subscriptions"}].map(e=>(0,_n.jsxs)(In,{isActive:l(e.path),onClick:()=>s(e.path),children:[(0,_n.jsx)(zn,{isActive:l(e.path),children:e.icon}),(0,_n.jsx)(On,{isActive:l(e.path),children:e.label})]},e.id))]})})]}):null};const Dn=new class{constructor(){this.baseUrl="https://iqompany.onrender.com/api",this.registerPath="/users/register",this.verifyTokenPath="/users/verify-token",this.resendTokenPath="/users/resend-token",this.refreshTokenPath="/users/refresh-token",this.loginPath="/users/login"}async registerUser(e){let{firstName:t,lastName:n,email:r,password:i,role:a="user"}=e;const o=`${this.baseUrl}${this.registerPath}`,s={firstName:t,lastName:n,email:r,password:i,role:a},l=new AbortController,c=setTimeout(()=>l.abort(),3e4);try{const e=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify(s),signal:l.signal});clearTimeout(c);const t=await e.json();return t.result?{ok:!0===t.result.success,data:{message:t.result.message,code:t.result.code,data:t.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(d){if(clearTimeout(c),"AbortError"===d.name)throw new Error("Request timed out. Please try again.");throw console.error("Fetch error:",d),d}}async verifyToken(e,t){const n=`${this.baseUrl}${this.verifyTokenPath}`,r={userId:e,token:t},i=new AbortController,a=setTimeout(()=>i.abort(),3e4);try{const e=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify(r),signal:i.signal});clearTimeout(a);const t=await e.json();return t.result?{ok:!0===t.result.success,data:{message:t.result.message,code:t.result.code,data:t.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(o){if(clearTimeout(a),"AbortError"===o.name)throw new Error("Request timed out. Please try again.");throw console.error("Verification fetch error:",o),o}}async resendToken(e){const t=`${this.baseUrl}${this.resendTokenPath}`,n={userId:e},r=new AbortController,i=setTimeout(()=>r.abort(),3e4);try{const e=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify(n),signal:r.signal});clearTimeout(i);const a=await e.json();return a.result?{ok:!0===a.result.success,data:{message:a.result.message,code:a.result.code,data:a.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(a){if(clearTimeout(i),"AbortError"===a.name)throw new Error("Request timed out. Please try again.");throw console.error("Resend token fetch error:",a),a}}async refreshToken(e,t){const n=`${this.baseUrl}${this.refreshTokenPath}`,r={userId:e,refreshToken:t},i=new AbortController,a=setTimeout(()=>i.abort(),3e4);try{const e=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify(r),signal:i.signal});clearTimeout(a);const t=await e.json();return t.result?{ok:!0===t.result.success,data:{message:t.result.message,code:t.result.code,data:t.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(o){if(clearTimeout(a),"AbortError"===o.name)throw new Error("Request timed out. Please try again.");throw console.error("Refresh token fetch error:",o),o}}async loginUser(e){let{email:t,password:n}=e;const r=`${this.baseUrl}${this.loginPath}`,i={email:t,password:n},a=new AbortController,o=setTimeout(()=>a.abort(),3e4);try{const e=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify(i),signal:a.signal});clearTimeout(o);const t=await e.json();return t.result?{ok:!0===t.result.success,data:{message:t.result.message,code:t.result.code,data:t.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(s){if(clearTimeout(o),"AbortError"===s.name)throw new Error("Request timed out. Please try again.");throw console.error("Login fetch error:",s),s}}},Yn=Dn;const Bn=new class{constructor(){this.accessTokenKey="qompany_access_token",this.refreshTokenKey="qompany_refresh_token",this.userKey="qompany_user_data"}setAuthData(e){const{token:t,refreshToken:n,...r}=e;localStorage.setItem(this.accessTokenKey,t),localStorage.setItem(this.refreshTokenKey,n),localStorage.setItem(this.userKey,JSON.stringify(r)),window.dispatchEvent(new Event("authStateChanged"))}getAccessToken(){return localStorage.getItem(this.accessTokenKey)}getRefreshToken(){return localStorage.getItem(this.refreshTokenKey)}getUser(){const e=localStorage.getItem(this.userKey);return e?JSON.parse(e):null}isAuthenticated(){const e=this.getAccessToken();if(!e)return!1;try{const t=JSON.parse(atob(e.split(".")[1])),n=Date.now()/1e3;return t.exp>n}catch(t){return console.error("AuthService: Error parsing token:",t),!1}}async refreshAccessToken(){const e=this.getRefreshToken(),t=this.getUser();if(!e)throw new Error("No refresh token available");if(null===t||void 0===t||!t.userId)throw new Error("No user ID available");try{const{ok:n,data:r}=await Yn.refreshToken(t.userId,e);if(n){const{token:e,refreshToken:t}=r.data;return localStorage.setItem(this.accessTokenKey,e),localStorage.setItem(this.refreshTokenKey,t),e}throw new Error(r.message||"Failed to refresh token")}catch(n){throw console.error("AuthService: Error refreshing token:",n),this.logout(),n}}async getAuthHeaders(){if(!this.isAuthenticated())throw new Error("User not authenticated");return{"Content-Type":"application/json",Authorization:`Bearer ${this.getAccessToken()}`}}logout(){localStorage.removeItem(this.accessTokenKey),localStorage.removeItem(this.refreshTokenKey),localStorage.removeItem(this.userKey),window.dispatchEvent(new Event("authStateChanged"))}getUserDisplayName(){const e=this.getUser();return(null===e||void 0===e?void 0:e.fullname)||(null===e||void 0===e?void 0:e.email)||"User"}getUserEmail(){const e=this.getUser();return(null===e||void 0===e?void 0:e.email)||""}getUserRole(){const e=this.getUser();return(null===e||void 0===e?void 0:e.role)||"user"}async getValidAccessToken(){if(this.isAuthenticated())return this.getAccessToken();if(!this.getRefreshToken())throw this.logout(),new Error("Session expired. Please log in again.");try{return await this.refreshAccessToken()}catch(e){throw this.logout(),new Error("Session expired. Please log in again.")}}},Hn=Bn;const Fn=class{constructor(){this.baseUrl="https://iqompany.onrender.com/api",this.getAllPlansPath="/subscription-plans/get-all-subscription-plans",this.createPlanPath="/subscription-plans/create-subscription-plan",this.updatePlanPath="/subscription-plans/update-subscription-plan/",this.deletePlanPath="/subscription-plans/delete-subscription-plan/",this.getPlanByIdPath="/subscription-plans/get-subscription-plan-by-id/"}async getAllSubscriptionPlans(){let{page:e=1,limit:t=10}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};const n=new URL(`${this.baseUrl}${this.getAllPlansPath}`);n.searchParams.append("page",e.toString()),n.searchParams.append("limit",t.toString());const r=new AbortController,i=setTimeout(()=>r.abort(),3e4);try{const a=await fetch(n.toString(),{method:"GET",headers:{accept:"application/json","Content-Type":"application/json"},signal:r.signal});clearTimeout(i);const o=await a.json();return o.result?{ok:!0===o.result.success,data:{message:o.result.message,code:o.result.code,subscriptionPlans:o.result.data.subscriptionPlans||[],total:o.result.data.total||0,totalPages:o.result.data.totalPages||0,page:o.result.data.page||e,limit:o.result.data.limit||t}}:{ok:!1,data:{message:"Invalid response format",code:500,subscriptionPlans:[]}}}catch(a){if(clearTimeout(i),"AbortError"===a.name)throw new Error("Request timed out. Please try again.");throw console.error("Fetch error:",a),a}}async createSubscriptionPlan(e){const t=`${this.baseUrl}${this.createPlanPath}`,n=await Hn.getValidAccessToken(),r=new AbortController,i=setTimeout(()=>r.abort(),3e4);try{const a=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json",...n?{authorization:`Bearer ${n}`}:{}},body:JSON.stringify(e),signal:r.signal});clearTimeout(i);const o=await a.json();return o.result?{ok:!0===o.result.success,data:{message:o.result.message,code:o.result.code,data:o.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(a){if(clearTimeout(i),"AbortError"===a.name)throw new Error("Request timed out. Please try again.");throw console.error("Fetch error:",a),a}}async updateSubscriptionPlan(e,t){const n=`${this.baseUrl}${this.updatePlanPath}${e}`,r={...t},i=await Hn.getValidAccessToken(),a=new AbortController,o=setTimeout(()=>a.abort(),3e4);try{const e=await fetch(n,{method:"PUT",headers:{"Content-Type":"application/json",accept:"application/json",...i?{authorization:`Bearer ${i}`}:{}},body:JSON.stringify(r),signal:a.signal});clearTimeout(o);const t=await e.json();return t.result?{ok:!0===t.result.success,data:{message:t.result.message,code:t.result.code,data:t.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(s){if(clearTimeout(o),"AbortError"===s.name)throw new Error("Request timed out. Please try again.");throw console.error("Fetch error:",s),s}}async deleteSubscriptionPlan(e){const t=`${this.baseUrl}${this.deletePlanPath}${e}`,n=await Hn.getValidAccessToken(),r=new AbortController,i=setTimeout(()=>r.abort(),3e4);try{const e=await fetch(t,{method:"DELETE",headers:{"Content-Type":"application/json",accept:"application/json",...n?{authorization:`Bearer ${n}`}:{}},signal:r.signal});clearTimeout(i);const a=await e.json();return a.result?{ok:!0===a.result.success,data:{message:a.result.message,code:a.result.code,data:a.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(a){if(clearTimeout(i),"AbortError"===a.name)throw new Error("Request timed out. Please try again.");throw console.error("Fetch error:",a),a}}async getSubscriptionPlanById(e){const t=new URL(`${this.baseUrl}${this.getPlanByIdPath}`);t.searchParams.append("planId",e);const n=new AbortController,r=setTimeout(()=>n.abort(),3e4);try{const e=await fetch(t.toString(),{method:"GET",headers:{accept:"application/json","Content-Type":"application/json"},signal:n.signal});clearTimeout(r);const i=await e.json();return i.result?{ok:!0===i.result.success,data:{message:i.result.message,code:i.result.code,data:i.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(i){if(clearTimeout(r),"AbortError"===i.name)throw new Error("Request timed out. Please try again.");throw console.error("Fetch error:",i),i}}},Qn=pn.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 20px 0;
  background: ${e=>e.scrolled?"rgba(255, 255, 255, 0.95)":"#ffffff"};
  backdrop-filter: ${e=>e.scrolled?"blur(10px)":"none"};
  border-bottom: ${e=>e.scrolled?"1px solid rgba(224, 224, 224, 0.8)":"1px solid #e0e0e0"};
  box-shadow: ${e=>e.scrolled?"0 4px 20px rgba(0, 0, 0, 0.1)":"0 2px 4px rgba(0, 0, 0, 0.1)"};
  transition: all 0.3s ease;
  width: 100%;
  box-sizing: border-box;
  overflow-x: visible; /* Allow mobile menu to be visible */
  
  @media (max-width: 768px) {
    padding: 16px 0;
  }
  
  @media (max-width: 480px) {
    padding: 12px 0;
  }
`,$n=pn.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 34px;
  max-width: 100%;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 0 24px;
  }
  
  @media (max-width: 480px) {
    padding: 0 16px;
  }
  
  @media (max-width: 360px) {
    padding: 0 12px;
  }
`,Wn=pn.nav`
  display: flex;
  align-items: center;
  gap: ${xn.header.navLinks.spacing};
  
  @media (max-width: 768px) {
    display: none;
  }
`,Vn=pn.a`
  font-size: 16px;
  text-transform: none;
  color: #333;
  transition: all 0.3s ease;
  font-weight: 600;
  
  &:hover {
    color: #007AFF;
  }
`,Gn=pn.div`
  display: flex;
  gap: 16px;
  
  @media (max-width: 768px) {
    display: none;
  }
`,Kn=pn.div`
  display: flex;
  align-items: center;
  gap: 16px;
  
  @media (max-width: 768px) {
    display: none;
  }
`,qn=pn(Pn)`
  background:rgb(211, 209, 209) ;
  color: black ;
  
  &:hover {
    background: black ;
    color: white ;
  }
  
  @media (max-width: 480px) {
    padding: 8px 16px;
    font-size: 14px;
  }
`,Xn=pn.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  margin-left: 16px;
  
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    padding: 6px;
    margin-left: 12px;
  }
`,Jn=pn.div`
  width: 24px;
  height: 18px;
  position: relative;
  
  span {
    display: block;
    position: absolute;
    height: 2px;
    width: 100%;
    background: #333;
    border-radius: 1px;
    opacity: 1;
    left: 0;
    transform: rotate(0deg);
    transition: .25s ease-in-out;
    
    &:nth-child(1) {
      top: 0px;
      transform-origin: left center;
    }
    
    &:nth-child(2) {
      top: 8px;
      transform-origin: left center;
    }
    
    &:nth-child(3) {
      top: 16px;
      transform-origin: left center;
    }
  }
  
  ${e=>e.open&&"\n    span:nth-child(1) {\n      transform: rotate(45deg);\n      top: 0px;\n      left: 4px;\n    }\n    \n    span:nth-child(2) {\n      width: 0%;\n      opacity: 0;\n    }\n    \n    span:nth-child(3) {\n      transform: rotate(-45deg);\n      top: 16px;\n      left: 4px;\n    }\n  "}
`,Zn=pn.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1001;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: 768px) {
    display: ${e=>e.open?"block":"none"};
  }
`,er=pn.a`
  display: block;
  padding: 16px 24px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-decoration: none;
  border-bottom: 1px solid #f5f5f5;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #f8f9fa;
    color: #007AFF;
  }
  
  @media (max-width: 480px) {
    padding: 14px 16px;
    font-size: 15px;
  }
`,tr=pn.div`
  padding: 16px 24px;
  border-top: 1px solid #e0e0e0;
  
  @media (max-width: 480px) {
    padding: 14px 16px;
  }
`,nr=pn.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`,rr=()=>{const[e,n]=(0,t.useState)(!1),[r,i]=(0,t.useState)(!1),[a,o]=(0,t.useState)(""),[s,l]=(0,t.useState)(""),[c,d]=(0,t.useState)(!1),u=J(),p=new Fn;(0,t.useEffect)(()=>{const e=()=>{const e=window.scrollY>10;n(e)},t=()=>{const e=Hn.isAuthenticated();i(e),e?(o(Hn.getUserDisplayName()),l(Hn.getUserRole())):(o(""),l(""))},r=e=>{c&&!e.target.closest("header")&&d(!1)},a=e=>{"Escape"===e.key&&c&&d(!1)};t(),window.addEventListener("scroll",e),document.addEventListener("click",r),document.addEventListener("keydown",a);const s=()=>{t()},u=()=>{t()};return window.addEventListener("storage",s),window.addEventListener("authStateChanged",u),()=>{window.removeEventListener("scroll",e),document.removeEventListener("click",r),document.removeEventListener("keydown",a),window.removeEventListener("storage",s),window.removeEventListener("authStateChanged",u)}},[c]);const f=async()=>{try{const e=await p.getAllSubscriptionPlans({page:1,limit:10});if(e.ok){const t=(e.data.subscriptionPlans||[]).find(e=>e.isActive&&0===e.price);u("/signup",{state:{selectedPlanId:t?t._id:null}})}else u("/signup")}catch(e){console.error("Error fetching plans:",e),u("/signup")}},h=()=>{u("/login")},m=()=>{Hn.logout(),i(!1),o(""),l(""),d(!1),window.dispatchEvent(new Event("authStateChanged")),u("/")},x=e=>{if(d(!1),e.startsWith("/"))u(e);else if(e.startsWith("#")){const t=document.querySelector(e);t&&t.scrollIntoView({behavior:"smooth"})}else window.location.href=e};return(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsxs)(Qn,{scrolled:e,children:[(0,_n.jsxs)($n,{children:[(0,_n.jsx)(kn,{}),r?(0,_n.jsxs)(Wn,{style:{gap:"50px"},children:[(0,_n.jsx)(Vn,{href:"/dashboard",children:"Dashboard"}),(0,_n.jsx)(Vn,{href:"#pricing",children:"Analytics"}),(0,_n.jsx)(Vn,{href:"/subscription-history",children:"Subscriptions"})]}):(0,_n.jsx)(Wn,{style:{gap:"50px"},children:(0,_n.jsx)(Vn,{href:"/chat",children:"Ask Qompany"})}),(0,_n.jsxs)("div",{style:{display:"flex",alignItems:"center"},children:[r?(0,_n.jsx)(Kn,{children:(0,_n.jsx)(qn,{variant:"default",onClick:m,children:"Logout"})}):(0,_n.jsxs)(Gn,{children:[(0,_n.jsx)(Pn,{variant:"secondary",onClick:h,children:"Sign In"}),(0,_n.jsx)(Pn,{onClick:f,style:{background:"rgb(8 129 255)",color:"white"},children:"Get Started"})]}),(0,_n.jsx)(Xn,{onClick:()=>{d(!c)},children:(0,_n.jsxs)(Jn,{open:c,children:[(0,_n.jsx)("span",{}),(0,_n.jsx)("span",{}),(0,_n.jsx)("span",{})]})})]})]}),(0,_n.jsx)(Zn,{open:c,children:r?(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(er,{href:"/dashboard",onClick:()=>x("/dashboard"),children:"Dashboard"}),(0,_n.jsx)(er,{href:"#pricing",onClick:()=>x("#pricing"),children:"Analytics"}),(0,_n.jsx)(er,{href:"/subscription-history",onClick:()=>x("/subscription-history"),children:"Subscriptions"}),(0,_n.jsx)(tr,{children:(0,_n.jsx)(qn,{variant:"default",onClick:m,style:{width:"100%"},children:"Logout"})})]}):(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(er,{href:"/chat",onClick:()=>x("/chat"),children:"Ask Qompany"}),(0,_n.jsx)(tr,{children:(0,_n.jsxs)(nr,{children:[(0,_n.jsx)(Pn,{variant:"secondary",onClick:()=>{h(),d(!1)},children:"Sign In"}),(0,_n.jsx)(Pn,{onClick:()=>{f(),d(!1)},style:{background:"rgb(8 129 255)",color:"white"},children:"Get Started"})]})})]})})]}),(0,_n.jsx)(Mn,{isAdmin:"admin"===s})]})},ir=pn.div`
  max-width: ${yn.containerMaxWidth};
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: ${yn.breakpoints.tablet}) {
    padding: 0 20px;
    max-width: 100%;
  }
  
  @media (max-width: ${yn.breakpoints.mobile}) {
    padding: 0 16px;
  }
  
  @media (max-width: 480px) {
    padding: 0 12px;
  }
  
  @media (max-width: 360px) {
    padding: 0 8px;
  }
`,ar=pn.input`
  width: 100%;
  padding: 12px 16px;
  border-radius: ${hn.borderRadius};
  border: 1px solid #e0e0e0;
  font-size: 16px;
  background-color: #ffffff;
  transition: all 0.3s ease;
  
  &:focus {
    outline: ${gn.focus.inputField.outline};
    border-color: #aaa;
    box-shadow: 0 0 0 2px rgba(170, 170, 170, 0.2);
  }
  
  &::placeholder {
    color: #999;
  }
  
  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`,or=e=>{let{placeholder:t,value:n,onChange:r,type:i="text",disabled:a=!1,...o}=e;return(0,_n.jsx)(ar,{type:i,placeholder:t,value:n,onChange:r,disabled:a,...o})},sr=pn.div`
  background: ${xn.chatInput.background};
  border-radius: ${xn.chatInput.borderRadius};
  padding: 32px 32px; /* Increased padding */
  box-shadow: ${xn.chatInput.boxShadow};
  display: flex;
  align-items: center;
  gap: 24px;
  margin: 0 auto;
  width: 80%;
  
  @media (max-width: 900px) {
    max-width: 98vw;
    padding: 24px 8px;
  }
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    min-height: 70px;
  }
`,lr=pn.div`
  flex: 1;
  min-width: 0;
  height: 50px; /* Increased input height */
  display: flex;
  align-items: center;
`,cr=pn.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,dr=["What does this company do?","Can you explain how your products and services work?","What are your pricing plans?","What are your core values, mission, and vision?","How can I get in touch with your support team?","Where are you located?","Summerize your terms of service, refund policy, and privacy policy?"],ur=()=>{const[e,n]=(0,t.useState)(""),[r]=(0,t.useState)(!0),[i,a]=(0,t.useState)(dr[0]),[o,s]=(0,t.useState)(0),[l,c]=(0,t.useState)(0),[d,u]=(0,t.useState)(!1),p=(0,t.useRef)();(0,t.useEffect)(()=>{p.current&&clearTimeout(p.current);const e=dr[o];return!d&&l<e.length?p.current=setTimeout(()=>{c(l+1),a(e.slice(0,l+1))},60):d||l!==e.length?d&&l>0?p.current=setTimeout(()=>{c(l-1),a(e.slice(0,l-1))},30):d&&0===l&&(p.current=setTimeout(()=>{u(!1),s((o+1)%dr.length)},400)):p.current=setTimeout(()=>u(!0),1200),()=>clearTimeout(p.current)},[l,d,o]);const f=()=>{e.trim()&&(console.log("Sending message:",e,"Private:",r),n(""))};return(0,_n.jsxs)(sr,{children:[(0,_n.jsx)(lr,{children:(0,_n.jsx)(or,{placeholder:i,value:e,onChange:e=>n(e.target.value),onKeyPress:e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),f())}})}),(0,_n.jsx)(cr,{children:(0,_n.jsx)(Pn,{onClick:f,disabled:!e.trim(),style:{background:"rgb(8 129 255)",color:"white"},children:"Send"})})]})},pr=pn.section`
  text-align: center;
  min-height: calc(100vh - 100px); /* 80px for header */
  padding: 80px 0 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  
  @media (max-width: 768px) {
    min-height: calc(100vh - 80px);
    padding: 60px 0 0 0;
  }
  
  @media (max-width: 480px) {
    min-height: calc(100vh - 60px);
    padding: 40px 0 0 0;
  }
  
  @media (max-width: 360px) {
    min-height: calc(100vh - 50px);
    padding: 30px 0 0 0;
  }
`,fr=pn.div`
  max-width: ${xn.heroSection.maxWidth};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${"medium"===xn.heroSection.spacing?bn.medium:bn.large};
  padding: 0 24px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    gap: 32px;
  }
  
  @media (max-width: 480px) {
    padding: 0 16px;
    gap: 24px;
  }
  
  @media (max-width: 360px) {
    padding: 0 12px;
    gap: 20px;
  }
`,hr=pn.h1`
  margin-bottom: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 12px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 8px;
    text-align: center;
  }
`,mr=pn.p`
  font-size: clamp(16px, 2.5vw, 18px);
  color: #666;
  max-width: 500px;
  margin: 0 auto 32px;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    margin: 0 auto 24px;
    max-width: 400px;
  }
  
  @media (max-width: 480px) {
    margin: 0 auto 20px;
    max-width: 100%;
    text-align: center;
  }
`,xr=()=>(0,_n.jsx)(pr,{children:(0,_n.jsx)(ir,{children:(0,_n.jsxs)(fr,{children:[(0,_n.jsxs)("div",{children:[(0,_n.jsx)(hr,{style:{color:"#111",fontWeight:800,WebkitTextFillColor:"initial",background:"none",WebkitBackgroundClip:"initial",backgroundClip:"initial"},children:'An "About Us" page that talks back.'}),(0,_n.jsx)("br",{}),(0,_n.jsx)(mr,{children:"Visitors ask about your company, AI answers."})]}),(0,_n.jsx)(ur,{})]})})}),gr=pn.section`
  padding: 80px 0 96px 0;
  
  @media (max-width: 768px) {
    padding: 60px 0 72px 0;
  }
  
  @media (max-width: 480px) {
    padding: 40px 0 48px 0;
  }
  
  @media (max-width: 360px) {
    padding: 32px 0 40px 0;
  }
`,br=pn.h2`
  text-align: center;
  margin-bottom: 24px;
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 600;
  color: #22223b;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 12px;
  }
`,yr=pn.p`
  text-align: center;
  margin-top: 50px;
  margin-bottom: 50px;
  font-size: clamp(1rem, 2.5vw, 1.15rem);
  color: #6b7280;
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    margin-top: 32px;
    margin-bottom: 32px;
    max-width: 500px;
  }
  
  @media (max-width: 480px) {
    margin-top: 20px;
    margin-bottom: 20px;
    max-width: 100%;
    padding: 0 16px;
  }
`,vr=pn.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-top: 0;
  
  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
  
  @media (min-width: 1024px) {
    gap: 32px;
  }
  
  @media (max-width: 480px) {
    gap: 20px;
  }
  
  @media (max-width: 360px) {
    gap: 16px;
  }
`,_r=pn.div`
  background: rgb(235, 242, 255);
  border-radius: 20px;
  border: 1.5px solid rgb(211, 224, 249);
  padding: 30px;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  align-items: left;
  transition: box-shadow 0.3s cubic-bezier(0.4,0.2,0.2,1), border-color 0.3s cubic-bezier(0.4,0.2,0.2,1), transform 0.3s cubic-bezier(0.4,0.2,0.2,1);
  will-change: transform, box-shadow, border-color;
  height: 100%;
  
  &:hover {
    border-color: rgb(8, 129, 255);
    box-shadow: 0 8px 32px rgba(4, 120, 87, 0.13);
    transform: translateY(-8px) scale(1.035);
  }
  
  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 16px;
    
    &:hover {
      transform: translateY(-4px) scale(1.02);
    }
  }
  
  @media (max-width: 480px) {
    padding: 20px;
    border-radius: 12px;
    
    &:hover {
      transform: translateY(-2px) scale(1.01);
    }
  }
  
  @media (max-width: 360px) {
    padding: 16px;
    border-radius: 10px;
  }
`,wr=pn.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: ${e=>{let{bg:t}=e;return t||"#e0f2f1"}};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 18px;
  box-shadow: 0 2px 8px rgba(4, 120, 87, 0.06);
  flex-shrink: 0;
  
  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    width: 42px;
    height: 42px;
    font-size: 1.2rem;
    margin-bottom: 12px;
  }
  
  @media (max-width: 360px) {
    width: 36px;
    height: 36px;
    font-size: 1.1rem;
    margin-bottom: 10px;
  }
`,Pr=pn.h3`
  font-size: clamp(1rem, 2vw, 1.08rem);
  font-weight: 600;
  color: #22223b;
  text-align: left;
  margin-bottom: 10px;
  line-height: 1.3;
  
  @media (max-width: 768px) {
    margin-bottom: 8px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 6px;
  }
`,Ar=pn.p`
  color: #4b5563;
  line-height: 1.7;
  font-size: clamp(0.9rem, 1.8vw, 1.01rem);
  text-align: left;
  margin: 0;
  margin-top: 10px;
  
  @media (max-width: 768px) {
    margin-top: 8px;
    line-height: 1.6;
  }
  
  @media (max-width: 480px) {
    margin-top: 6px;
    line-height: 1.5;
  }
`,Sr=["#047857","#2563eb","#f59e42","#a21caf","#eab308","#dc2626"],Cr=["#e0f2f1","#e0e7ff","#fff7ed","#f3e8ff","#fef9c3","#fee2e2"],Er=[e=>(0,_n.jsxs)("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,_n.jsx)("rect",{x:"6",y:"10",width:"36",height:"28",rx:"6",fill:"#E0F2F1"}),(0,_n.jsx)("rect",{x:"12",y:"16",width:"24",height:"16",rx:"3",fill:e}),(0,_n.jsx)("rect",{x:"16",y:"20",width:"16",height:"2.5",rx:"1.25",fill:"#fff"}),(0,_n.jsx)("rect",{x:"16",y:"25",width:"10",height:"2",rx:"1",fill:"#B2DFDB"})]}),e=>(0,_n.jsxs)("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,_n.jsx)("rect",{x:"10",y:"8",width:"28",height:"32",rx:"4",fill:"#E0F2F1"}),(0,_n.jsx)("rect",{x:"16",y:"14",width:"16",height:"2.5",rx:"1.25",fill:e}),(0,_n.jsx)("rect",{x:"16",y:"20",width:"12",height:"2",rx:"1",fill:"#B2DFDB"}),(0,_n.jsx)("rect",{x:"16",y:"26",width:"10",height:"2",rx:"1",fill:"#B2DFDB"}),(0,_n.jsx)("rect",{x:"16",y:"32",width:"8",height:"2",rx:"1",fill:"#B2DFDB"}),(0,_n.jsx)("rect",{x:"28",y:"8",width:"10",height:"10",rx:"2",fill:e})]}),e=>(0,_n.jsxs)("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,_n.jsx)("ellipse",{cx:"24",cy:"28",rx:"16",ry:"10",fill:"#E0F2F1"}),(0,_n.jsx)("circle",{cx:"24",cy:"20",r:"10",fill:e}),(0,_n.jsx)("ellipse",{cx:"20",cy:"19",rx:"1.5",ry:"2",fill:"#fff"}),(0,_n.jsx)("ellipse",{cx:"28",cy:"19",rx:"1.5",ry:"2",fill:"#fff"}),(0,_n.jsx)("rect",{x:"21",y:"24",width:"6",height:"2",rx:"1",fill:"#B2DFDB"})]}),e=>(0,_n.jsxs)("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,_n.jsx)("rect",{x:"8",y:"12",width:"32",height:"24",rx:"4",fill:"#E0F2F1"}),(0,_n.jsx)("rect",{x:"14",y:"18",width:"20",height:"10",rx:"2",fill:e}),(0,_n.jsx)("rect",{x:"18",y:"22",width:"12",height:"2",rx:"1",fill:"#B2DFDB"}),(0,_n.jsx)("circle",{cx:"38",cy:"16",r:"3",fill:e})]}),e=>(0,_n.jsxs)("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,_n.jsx)("ellipse",{cx:"24",cy:"32",rx:"16",ry:"8",fill:"#E0F2F1"}),(0,_n.jsx)("rect",{x:"14",y:"18",width:"20",height:"16",rx:"4",fill:e}),(0,_n.jsx)("rect",{x:"20",y:"26",width:"8",height:"6",rx:"2",fill:"#fff"}),(0,_n.jsx)("rect",{x:"22",y:"28",width:"4",height:"2",rx:"1",fill:"#B2DFDB"})]}),e=>(0,_n.jsxs)("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,_n.jsx)("rect",{x:"8",y:"32",width:"6",height:"8",rx:"2",fill:e}),(0,_n.jsx)("rect",{x:"20",y:"24",width:"6",height:"16",rx:"2",fill:e}),(0,_n.jsx)("rect",{x:"32",y:"16",width:"6",height:"24",rx:"2",fill:e}),(0,_n.jsx)("ellipse",{cx:"24",cy:"40",rx:"16",ry:"4",fill:"#E0F2F1"}),(0,_n.jsx)("circle",{cx:"38",cy:"12",r:"4",fill:e})]})],Tr=[{title:"Company Knowledge Base",description:"Upload PDFs like your mission, services, and policies, or just add your website. We\u2019ll extract, clean, and embed the content to power fast, AI-driven answers for your customers."},{title:"Q&A Logging and Analytics",description:"Every question and AI response is logged for analytics, customer support insights, and training refinements."},{title:"Secure Cloud Storage Integration",description:"Files are securely stored in the cloud with encryption, access control, and saved metadata."},{title:"AI-Powered Assistant",description:"Creates a chatbot trained on your data\u2014ready to answer questions via a public link or embed. Get a custom, branded chat page \u2014fully responsive and mobile-ready"}],kr=()=>(0,_n.jsx)(gr,{id:"features",children:(0,_n.jsxs)(ir,{children:[(0,_n.jsx)(br,{children:"Features"}),(0,_n.jsx)(yr,{children:"Everything you need to power your company knowledge and AI chat."}),(0,_n.jsx)("br",{}),(0,_n.jsx)(vr,{children:Tr.map((e,t)=>(0,_n.jsxs)(_r,{children:[(0,_n.jsx)(wr,{bg:Cr[t],children:Er[t](Sr[t])}),(0,_n.jsx)(Pr,{children:e.title}),(0,_n.jsx)(Ar,{children:e.description})]},t))})]})}),jr=n.p+"static/media/chat-example.2536201dc8d719022cd2.png",Rr=pn.section`
  background:rgb(245, 249, 255);
  padding: 40px;
  display: flex;
  align-items: center;
  border-radius: 20px;
  justify-content: center;
  position: relative;
  max-width: 1300px;
  margin: 0 auto 0 auto;
  gap: 64px;
  
  @media (max-width: 1100px) {
    gap: 48px;
  }
  
  @media (max-width: 900px) {
    flex-direction: column;
    gap: 40px;
    padding: 32px 20px;
    max-width: 100%;
  }
  
  @media (max-width: 768px) {
    padding: 28px 16px;
    border-radius: 16px;
    gap: 32px;
  }
  
  @media (max-width: 480px) {
    padding: 24px 12px;
    border-radius: 12px;
    gap: 24px;
  }
  
  @media (max-width: 360px) {
    padding: 20px 8px;
    border-radius: 10px;
    gap: 20px;
  }
`,Nr=pn.div`
  flex: 1;
  min-width: 260px;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  @media (max-width: 900px) {
    align-items: center;
    text-align: center;
  }
`,Ir=pn.h2`
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 700;
  color: #111827;
  margin-bottom: 16px;
  margin-top: 0;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 12px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 10px;
  }
`,Or=pn.p`
  font-size: clamp(15px, 2.5vw, 18px);
  color: #374151;
  line-height: 1.6;
  max-width: 500px;
  margin: 0;
  margin-bottom: 0;
  white-space: pre-line;
  
  @media (max-width: 900px) {
    text-align: center;
    margin-bottom: 0;
    max-width: 100%;
  }
  
  @media (max-width: 768px) {
    line-height: 1.5;
  }
  
  @media (max-width: 480px) {
    line-height: 1.4;
  }
`,zr=pn.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 260px;
  @media (max-width: 900px) {
    width: 100%;
    justify-content: center;
    align-items: center;
  }
`,Lr=pn.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media (max-width: 600px) {
    min-height: 120px;
    margin-bottom: 10px;
  }
`,Ur=pn.img`
  width: 100%;
  max-width: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  display: block;
  @media (max-width: 600px) {
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  }
`,Mr=pn.button`
  margin-top: 32px;
  background: rgb(8, 129, 255);
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 12px 32px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(8, 129, 255, 0.08);
  transition: background 0.2s;
  min-height: 48px;
  
  &:hover {
    background: rgb(20, 38, 69);
  }
  
  @media (max-width: 768px) {
    padding: 10px 28px;
    font-size: 14px;
    min-height: 44px;
    margin-top: 24px;
  }
  
  @media (max-width: 600px) {
    width: 100%;
    font-size: 13px;
    padding: 10px 0;
    border-radius: 10px;
    margin-top: 18px;
    min-height: 42px;
  }
`,Dr=()=>{const e=J(),t=new Fn;return(0,_n.jsxs)(Rr,{children:[(0,_n.jsxs)(Nr,{children:[(0,_n.jsx)(Ir,{children:"Ask Qompany"}),(0,_n.jsxs)(Or,{children:["Qompany, your AI-powered assistant, helps your customers get answers to their questions.","\n\n","Any business can integrate Qompany on their website; it's ready to answer any questions \u2013 just chat to get help."]}),(0,_n.jsx)(Mr,{onClick:async()=>{try{const n=await t.getAllSubscriptionPlans({page:1,limit:10});if(n.ok){const t=(n.data.subscriptionPlans||[]).find(e=>e.isActive&&0===e.price);e("/signup",{state:{selectedPlanId:t?t._id:null}})}else e("/signup")}catch(n){console.error("Error fetching plans:",n),e("/signup")}},children:"Get Started"})]}),(0,_n.jsx)(zr,{children:(0,_n.jsx)(Lr,{children:(0,_n.jsx)(Ur,{src:jr,alt:"Qompany AI Chat UI"})})})]})},Yr=pn.section`
  padding: 64px 24px 80px 24px;
  border-radius: 50px;
  max-width: 100%;
  margin: 0 auto 48px auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media (max-width: 600px) {
    padding: 18px 4px 32px 4px;
    border-radius: 14px;
    max-width: 99vw;
    margin: 0 auto 18px auto;
  }
`,Br=pn.h2`
  text-align: center;
  font-size: 2.2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 12px;
`,Hr=pn.p`
  text-align: center;
  color: #6b7280;
  font-size: 1.15rem;
  margin-bottom: 48px;
`,Fr=pn.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  max-width: 100%;
  margin: 0 auto;
  @media (min-width: 700px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (min-width: 1100px) {
    grid-template-columns: 1fr 1fr 1fr 1fr;
  }
`,Qr=pn.div`
  background: #f8fafc;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8,129,255,0.06);
  padding: 36px 28px 32px 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1.5px solid #e5e7eb;
  transition: box-shadow 0.2s, border-color 0.2s;
  height: 100%;
  min-height: 400px;
  
  &:hover {
    border-color: #3B82F6;
    box-shadow: 0 8px 32px rgba(8,129,255,0.10);
  }
`,$r=pn.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  width: 100%;
`,Wr=pn.div`
  margin-top: auto;
  width: 100%;
  display: flex;
  justify-content: center;
`,Vr=pn.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 8px;
`,Gr=pn.div`
  font-size: 1rem;
  font-weight: 800;
  color: #3B82F6;
  margin-bottom: 12px;
`,Kr=pn.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  width: 100%;
  flex: 1;
`,qr=pn.li`
  color: #374151;
  font-size: 1.05rem;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
`,Xr=pn.button`
  background: #3B82F6;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 28px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;
  max-width: 200px;
  min-height: 48px;
  
  &:hover {
    background: #2563eb;
  }
  
  @media (max-width: 768px) {
    padding: 8px 24px;
    font-size: 13px;
    min-height: 44px;
  }
  
  @media (max-width: 480px) {
    padding: 7px 20px;
    font-size: 12px;
    min-height: 42px;
  }
`,Jr=pn.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  font-size: 1.1rem;
`,Zr=pn.div`
  text-align: center;
  padding: 40px;
  color: #dc2626;
  background: #fef2f2;
  border-radius: 8px;
  margin: 24px 0;
  font-size: 1.1rem;
`,ei=pn.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  font-size: 1.1rem;
`,ti=(pn.div`
  margin-top: 64px;
  width: 70%;
`,pn.h2`
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 32px;
`,pn.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
  text-align: left;
  font-size: 0.875rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8,129,255,0.06);
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,pn.thead`
  background: #f8fafc;
`,pn.tbody``,pn.tr`
  border-bottom: 1px solid #f3f4f6;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: #f9fafb;
  }
`,pn.th`
  padding: 20px 16px;
  font-weight: 600;
  color: #374151;
  text-align: center;
  border-right: 1px solid #e5e7eb;
  
  &:first-child {
    text-align: left;
    font-weight: 700;
    color: #22223b;
    width: 300px;
  }
  
  &:last-child {
    border-right: none;
  }
`,pn.td`
  padding: 16px;
  border-right: 1px solid #f3f4f6;
  vertical-align: top;
  
  &:first-child {
    border-right: 1px solid #e5e7eb;
    background: #f9fafb;
    width: 300px;
  }
  
  &:last-child {
    border-right: none;
  }
`,pn.div`
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
`,pn.div`
  color: #6b7280;
  font-size: 0.8rem;
  line-height: 1.4;
`,pn.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: #374151;
`,pn.span`
  color: #10b981;
  font-weight: bold;
  font-size: 1.1rem;
`,pn.span`
  color: #ef4444;
  font-weight: bold;
  font-size: 1.1rem;
`,pn.td`
  padding: 16px;
  border-right: 1px solid #f3f4f6;
  text-align: center;
  vertical-align: middle;
  
  &:last-child {
    border-right: none;
  }
`,pn.div`
  font-weight: 600;
  color: #22223b;
  margin-bottom: 4px;
`,pn.div`
  font-size: 1.1rem;
  font-weight: 400;
`,()=>{const[e,n]=(0,t.useState)([]),[r,i]=(0,t.useState)(!0),[a,o]=(0,t.useState)(null),s=J(),l=new Fn;(0,t.useEffect)(()=>{(async()=>{try{i(!0),o(null);const e=await l.getAllSubscriptionPlans({page:1,limit:10});if(e.ok){const t=(e.data.subscriptionPlans||[]).filter(e=>e.isActive).sort((e,t)=>e.price-t.price);n(t)}else o(e.data.message||"Failed to fetch subscription plans")}catch(e){console.error("Error fetching plans:",e),o("An error occurred while fetching subscription plans")}finally{i(!1)}})()},[]);return(0,_n.jsxs)(Yr,{children:[(0,_n.jsx)(Br,{children:"Pricing"}),(0,_n.jsx)("br",{}),(0,_n.jsx)(Hr,{children:"Simple, transparent pricing for every business size. Start with a free plan and upgrade as you grow."}),(0,_n.jsx)("br",{}),r&&(0,_n.jsx)(Jr,{children:(0,_n.jsx)("p",{children:"Loading subscription plans..."})}),a&&(0,_n.jsx)(Zr,{children:(0,_n.jsxs)("p",{children:["Error: ",a]})}),!r&&!a&&0===e.length&&(0,_n.jsx)(ei,{children:(0,_n.jsx)("p",{children:"No subscription plans available at the moment."})}),!r&&!a&&e.length>0&&(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(Fr,{children:e.map((t,n)=>{const r=(e=>{const t=[],n=e.subscriptionPlanName.toLowerCase().includes("pro")||e.subscriptionPlanName.toLowerCase().includes("professional");return e.companyCount>0&&t.push(`${e.companyCount} company${e.companyCount>1?"s":""}`),n?t.push("Unlimited daily questions"):e.dailyQuestionCount>0&&t.push(`${e.dailyQuestionCount} daily questions`),e.teamMemberCount>0&&t.push(`${e.teamMemberCount} team member${e.teamMemberCount>1?"s":""}`),e.maxDocSize>0&&t.push(`${e.maxDocSize}MB max document size`),n?t.push("Unlimited question listings"):e.maxQuestionListing>0&&t.push(`${e.maxQuestionListing} question listings`),e.supportLevel&&"None"!==e.supportLevel&&t.push(`${e.supportLevel} support`),e.analyticsLevel&&"None"!==e.analyticsLevel&&t.push(`${e.analyticsLevel} analytics`),e.isWebScraping&&t.push("Web scraping"),e.isAdvanceAi&&t.push("Advanced AI"),e.isApiAccess&&t.push("API access"),e.isCustomBranding&&t.push("Custom branding"),t})(t),i=1===n;return(0,_n.jsxs)(Qr,{style:i?{borderColor:"#3B82F6",boxShadow:"0 8px 32px rgba(8,129,255,0.10)"}:{},children:[(0,_n.jsxs)($r,{children:[(0,_n.jsx)(Vr,{children:t.subscriptionPlanName}),(0,_n.jsx)(Gr,{children:(a=t.price,0===a?"Free":a.toLocaleString("en-NG",{style:"currency",currency:"NGN",minimumFractionDigits:2}))}),(0,_n.jsx)(Kr,{children:r.map((e,t)=>(0,_n.jsxs)(qr,{children:["\u2022 ",e]},t))})]}),(0,_n.jsx)(Wr,{children:(0,_n.jsx)(Xr,{onClick:()=>(()=>{const t=e.find(e=>0===e.price);s("/signup",{state:{selectedPlanId:t?t._id:null}})})(),children:"Try for free"})})]},t._id);var a})}),(0,_n.jsx)("br",{}),(0,_n.jsx)("br",{})]})]})}),ni=pn.footer`
  background: white;
  padding: ${bn.large} 0;
  margin-top: ${bn.large};
  @media (max-width: 600px) {
    padding: 18px 0;
    margin-top: 18px;
  }
`,ri=pn.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  margin-bottom: 32px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 14px;
    margin-bottom: 14px;
  }
`,ii=pn.div`
  h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #333;
    @media (max-width: 600px) {
      font-size: 15px;
      margin-bottom: 8px;
    }
  }
  
  ul {
    list-style: none;
  }
  
  li {
    margin-bottom: 8px;
    @media (max-width: 600px) {
      margin-bottom: 4px;
    }
  }
  
  a {
    color: #666;
    transition: color 0.3s ease;
    @media (max-width: 600px) {
      font-size: 14px;
    }
    
    &:hover {
      color: #333;
    }
  }
`,ai=pn.div`
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  padding-top: 24px;
  text-align: center;
  color: #666;
  font-size: 14px;
  @media (max-width: 600px) {
    font-size: 12px;
    padding-top: 10px;
  }
`,oi=()=>(0,_n.jsx)(ni,{children:(0,_n.jsxs)(ir,{children:[(0,_n.jsxs)(ri,{children:[(0,_n.jsxs)(ii,{children:[(0,_n.jsx)("h3",{children:"Qompany"}),(0,_n.jsx)("p",{style:{color:"#666",lineHeight:"1.6"},children:"Your AI-powered company assistant that understands your business and provides instant, accurate answers to your questions."})]}),(0,_n.jsxs)(ii,{children:[(0,_n.jsx)("h3",{children:"Support"}),(0,_n.jsx)("ul",{children:(0,_n.jsx)("li",{children:(0,_n.jsx)("a",{href:"#help",children:"Ask Qompany"})})})]})]}),(0,_n.jsx)(ai,{children:(0,_n.jsx)("p",{children:"\xa9 2024 Qompany. All rights reserved. | Privacy Policy | Terms of Service"})})]})}),si=pn.main`
  padding: 0;
  
  @media (max-width: 768px) {
    padding: 0;
  }
`,li=pn.div`
  height: 80px;
  
  @media (max-width: 768px) {
    height: 60px;
  }
  
  @media (max-width: 480px) {
    height: 40px;
  }
  
  @media (max-width: 360px) {
    height: 32px;
  }
`,ci=()=>((0,t.useEffect)(()=>{document.title="Qompany - Home"},[]),(0,_n.jsxs)("div",{children:[(0,_n.jsx)(rr,{}),(0,_n.jsxs)(si,{children:[(0,_n.jsx)(xr,{}),(0,_n.jsx)(Dr,{}),(0,_n.jsx)(li,{}),(0,_n.jsx)(kr,{}),(0,_n.jsx)(li,{}),(0,_n.jsx)(ti,{}),(0,_n.jsx)(li,{})]}),(0,_n.jsx)(oi,{})]})),di=un`
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`,ui=un`
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-100%);
    opacity: 0;
  }
`,pi=pn.div`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 300px;
  max-width: 500px;
  animation: ${e=>e.isVisible?di:ui} 0.3s ease-in-out;
  
  ${e=>"success"===e.type?"\n        background-color: #10b981;\n        color: white;\n      ":"error"===e.type?"\n        background-color: #ef4444;\n        color: white;\n      ":"\n        background-color: #6b7280;\n        color: white;\n      "}
`,fi=pn.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
`,hi=pn.div`
  flex: 1;
  text-align: center;
`,mi=pn.button`
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.8;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 1;
  }
`,xi=e=>{let{message:n,type:r="info",isVisible:i,onClose:a,autoHideDuration:o=5e3}=e;if((0,t.useEffect)(()=>{if(i&&o>0){const e=setTimeout(()=>{a()},o);return()=>clearTimeout(e)}},[i,o,a]),!i)return null;return(0,_n.jsxs)(pi,{type:r,isVisible:i,children:[(0,_n.jsx)(fi,{children:(()=>{switch(r){case"success":return(0,_n.jsx)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:(0,_n.jsx)("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})});case"error":return(0,_n.jsx)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:(0,_n.jsx)("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",clipRule:"evenodd"})});default:return(0,_n.jsx)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:(0,_n.jsx)("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})})}})()}),(0,_n.jsx)(hi,{children:n}),(0,_n.jsx)(mi,{onClick:a,children:(0,_n.jsx)("svg",{width:"16",height:"16",fill:"currentColor",viewBox:"0 0 20 20",children:(0,_n.jsx)("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})})]})},gi=pn.div`
  min-height: 100vh;
  background: radial-gradient(circle at center, #e2ebf8 0%, #e2ebf8 25%, white 50%, white 75%, white 100%);
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    min-height: 100vh;
    background: radial-gradient(circle at center, #e2ebf8 0%, #f0f5fc 50%, white 100%);
  }
  
  
`,bi=pn.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  min-height: 0;
  
  @media (max-width: 768px) {
    padding: 24px 20px;
    align-items: flex-start;
    padding-top: 32px;
  }
  
  @media (max-width: 480px) {
    padding: 20px 16px;
    padding-top: 24px;
  }
  
  @media (max-width: 360px) {
    padding: 16px 12px;
    padding-top: 20px;
  }
`,yi=pn.div`
  background: #ffffff;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  padding: 32px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
  
  @media (max-width: 768px) {
    padding: 28px;
    border-radius: 10px;
    box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.06);
  }
  
  @media (max-width: 480px) {
    padding: 24px;
    border-radius: 8px;
    margin: 0 auto;
  }
  
  @media (max-width: 360px) {
    padding: 20px;
    border-radius: 6px;
  }
`,vi=pn.h1`
  font-size: clamp(24px, 4vw, 28px);
  font-weight: 700;
  line-height: 1.3;
  color:rgb(20 38 69);
  margin-bottom: 8px;
  text-align: left;
  
  @media (max-width: 768px) {
    margin-bottom: 6px;
  }
  
  @media (max-width: 480px) {
    text-align: center;
    margin-bottom: 6px;
  }
`,_i=pn.p`
  font-size: clamp(13px, 2vw, 14px);
  font-weight: 400;
  line-height: 1.5;
  color: #6b7280;
  margin-bottom: 32px;
  text-align: left;
  
  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
  
  @media (max-width: 480px) {
    text-align: center;
    margin-bottom: 20px;
  }
`,wi=pn.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  @media (max-width: 768px) {
    gap: 14px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
  }
`,Pi=pn.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  @media (max-width: 480px) {
    gap: 6px;
  }
`,Ai=pn.label`
  font-size: clamp(13px, 2vw, 14px);
  font-weight: 500;
  color: #111111;
  
  @media (max-width: 480px) {
    font-weight: 600;
  }
`,Si=pn.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
    box-shadow: 0 0 0 3px rgba(8, 129, 255, 0.1);
  }
  
  @media (max-width: 768px) {
    height: 50px;
    font-size: 16px; /* Prevents zoom on iOS */
  }
  
  @media (max-width: 480px) {
    height: 52px;
    padding: 14px 16px;
    border-radius: 6px;
  }
`,Ci=pn.div`
  position: relative;
  display: flex;
  align-items: center;
`,Ei=pn.input`
  height: 48px;
  padding: 12px 16px;
  padding-right: 48px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  width: 100%;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
    box-shadow: 0 0 0 3px rgba(8, 129, 255, 0.1);
  }
  
  @media (max-width: 768px) {
    height: 50px;
    font-size: 16px; /* Prevents zoom on iOS */
  }
  
  @media (max-width: 480px) {
    height: 52px;
    padding: 14px 16px;
    padding-right: 52px;
    border-radius: 6px;
  }
`,Ti=pn.button`
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #6b7280;
  transition: color 0.3s ease;
  min-width: 40px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: rgb(8, 129, 255);
  }
  
  @media (max-width: 480px) {
    right: 8px;
    min-width: 44px;
    min-height: 44px;
    padding: 8px;
  }
`,ki=pn.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 8px;
  
  @media (max-width: 480px) {
    gap: 10px;
    margin-top: 6px;
  }
`,ji=pn.input`
  width: 16px;
  height: 16px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  margin-top: 2px;
  accent-color:rgb(8, 129, 255);
  
  @media (max-width: 480px) {
    width: 18px;
    height: 18px;
    margin-top: 1px;
  }
`,Ri=pn.label`
  font-size: clamp(13px, 2vw, 14px);
  color: #6b7280;
  line-height: 1.4;
  
  @media (max-width: 480px) {
    line-height: 1.3;
  }
`,Ni=pn.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: rgb(20, 38, 69);
  }
  
  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    height: 42px;
    font-size: 14px;
    border-radius: 6px;
    font-weight: 600;
  }
`,Ii=pn.p`
  text-align: center;
  font-size: clamp(13px, 2vw, 14px);
  color: #6b7280;
  margin-top: 24px;
  
  a {
    color: rgb(20, 38, 69);
    text-decoration: none;
    font-weight: 500;
    &:hover {
      color: rgb(8, 129, 255);
    }
  }
  
  @media (max-width: 768px) {
    margin-top: 20px;
  }
  
  @media (max-width: 480px) {
    margin-top: 16px;
  }
`,Oi=pn.div`
  display: flex;
  gap: 16px;
  
  @media (max-width: 640px) {
    flex-direction: column;
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
  }
`,zi=()=>{var e;const n=J(),r=null===(e=q().state)||void 0===e?void 0:e.selectedPlanId,[i,a]=(0,t.useState)({firstName:"",lastName:"",email:"",password:"",confirmPassword:"",agreeToTerms:!1}),[o,s]=(0,t.useState)({}),[l,c]=(0,t.useState)(!1),[d,u]=(0,t.useState)(!1),[p,f]=(0,t.useState)(!1),[h,m]=(0,t.useState)(""),[x,g]=(0,t.useState)(!1);(0,t.useEffect)(()=>{document.title="Qompany - Sign up"},[]);const b=e=>{const{name:t,value:n,type:r,checked:i}=e.target;a(e=>({...e,[t]:"checkbox"===r?i:n})),o[t]&&s(e=>({...e,[t]:""})),m("")};return(0,_n.jsxs)(gi,{children:[(0,_n.jsx)(rr,{}),(0,_n.jsx)(bi,{children:(0,_n.jsxs)(yi,{children:[(0,_n.jsx)(vi,{children:"Sign up"}),(0,_n.jsx)(_i,{children:"Create your account to get started"}),(0,_n.jsx)(xi,{isVisible:!!h,message:h,type:"error",onClose:()=>m("")}),(0,_n.jsx)(xi,{isVisible:!!x,message:"Registration successful! Redirecting...",type:"success",onClose:()=>g(!1)}),(0,_n.jsxs)(wi,{onSubmit:async e=>{if(e.preventDefault(),m(""),g(!1),(()=>{const e={};return i.firstName.trim()||(e.firstName="First name is required"),i.lastName.trim()||(e.lastName="Last name is required"),i.email.trim()?/\S+@\S+\.\S+/.test(i.email)||(e.email="Email is invalid"):e.email="Email is required",i.password?i.password.length<8?e.password="Password must be at least 8 characters":i.password.length>128?e.password="Password must be less than 128 characters":/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-={}\[\]|\\:;"'<>,.?/~`]).+$/.test(i.password)||(e.password="Password must contain at least one uppercase letter and one special character"):e.password="Password is required",i.password!==i.confirmPassword&&(e.confirmPassword="Passwords do not match"),i.agreeToTerms||(e.agreeToTerms="You must agree to the terms"),s(e),0===Object.keys(e).length})()){f(!0);try{const{ok:e,data:t}=await Yn.registerUser({firstName:i.firstName,lastName:i.lastName,email:i.email,password:i.password});e?(g(!0),setTimeout(()=>n(`/verify-token/${t.data._id}`,{state:{selectedPlanId:r}}))):m(t.message||"Registration failed.")}catch(t){m("Network error. Please try again.")}finally{f(!1)}}},children:[(0,_n.jsxs)(Oi,{children:[(0,_n.jsxs)(Pi,{style:{flex:1},children:[(0,_n.jsx)(Ai,{htmlFor:"firstName",children:"First name"}),(0,_n.jsx)(Si,{type:"text",id:"firstName",name:"firstName",value:i.firstName,onChange:b,placeholder:"Enter your first name",disabled:p}),o.firstName&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:o.firstName})]}),(0,_n.jsxs)(Pi,{style:{flex:1},children:[(0,_n.jsx)(Ai,{htmlFor:"lastName",children:"Last name"}),(0,_n.jsx)(Si,{type:"text",id:"lastName",name:"lastName",value:i.lastName,onChange:b,placeholder:"Enter your last name",disabled:p}),o.lastName&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:o.lastName})]})]}),(0,_n.jsxs)(Pi,{children:[(0,_n.jsx)(Ai,{htmlFor:"email",children:"Email address"}),(0,_n.jsx)(Si,{type:"email",id:"email",name:"email",value:i.email,onChange:b,placeholder:"Enter your email",disabled:p}),o.email&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:o.email})]}),(0,_n.jsxs)(Pi,{children:[(0,_n.jsx)(Ai,{htmlFor:"password",children:"Password"}),(0,_n.jsxs)(Ci,{children:[(0,_n.jsx)(Ei,{type:l?"text":"password",id:"password",name:"password",value:i.password,onChange:b,placeholder:"Create a password",disabled:p}),(0,_n.jsx)(Ti,{type:"button",onClick:()=>{c(!l)},tabIndex:-1,children:l?(0,_n.jsxs)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:[(0,_n.jsx)("path",{d:"M10 12a2 2 0 100-4 2 2 0 000 4z"}),(0,_n.jsx)("path",{fillRule:"evenodd",d:"M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z",clipRule:"evenodd"})]}):(0,_n.jsxs)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:[(0,_n.jsx)("path",{fillRule:"evenodd",d:"M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z",clipRule:"evenodd"}),(0,_n.jsx)("path",{d:"M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z"})]})})]}),o.password&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:o.password})]}),(0,_n.jsxs)(Pi,{children:[(0,_n.jsx)(Ai,{htmlFor:"confirmPassword",children:"Confirm password"}),(0,_n.jsxs)(Ci,{children:[(0,_n.jsx)(Ei,{type:d?"text":"password",id:"confirmPassword",name:"confirmPassword",value:i.confirmPassword,onChange:b,placeholder:"Confirm your password",disabled:p}),(0,_n.jsx)(Ti,{type:"button",onClick:()=>{u(!d)},tabIndex:-1,children:d?(0,_n.jsxs)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:[(0,_n.jsx)("path",{d:"M10 12a2 2 0 100-4 2 2 0 000 4z"}),(0,_n.jsx)("path",{fillRule:"evenodd",d:"M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z",clipRule:"evenodd"})]}):(0,_n.jsxs)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:[(0,_n.jsx)("path",{fillRule:"evenodd",d:"M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z",clipRule:"evenodd"}),(0,_n.jsx)("path",{d:"M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z"})]})})]}),o.confirmPassword&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:o.confirmPassword})]}),(0,_n.jsxs)(ki,{children:[(0,_n.jsx)(ji,{type:"checkbox",id:"agreeToTerms",name:"agreeToTerms",checked:i.agreeToTerms,onChange:b,disabled:p}),(0,_n.jsx)(Ri,{htmlFor:"agreeToTerms",children:"I agree to the Terms of Service and Privacy Policy"})]}),o.agreeToTerms&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:o.agreeToTerms}),(0,_n.jsx)("br",{}),(0,_n.jsx)(Ni,{type:"submit",disabled:p,children:p?"Creating account...":"Create account"}),(0,_n.jsxs)(Ii,{children:["Already have an account? ",(0,_n.jsx)("a",{href:"/login",children:"Sign in"})]})]})]})})]})},Li=pn.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at center, #e2ebf8 0%, #e2ebf8 25%, white 50%, white 75%, white 100%);
`,Ui=pn.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  min-height: 0;
`,Mi=pn.div`
  background: #ffffff;
  border-radius: 12px;
  max-width: 500px;
  width: 100%;
  padding: 32px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
`,Di=pn.h1`
  font-size: 28px;
  font-weight: 700;
  line-height: 36px;
  color: rgb(20 38 69);
  margin-bottom: 8px;
  text-align: left;
`,Yi=pn.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 24px;
  color: #6b7280;
  margin-bottom: 32px;
  text-align: left;
`,Bi=pn.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Hi=pn.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Fi=pn.label`
  font-size: 14px;
  font-weight: 500;
  color: #111111;
`,Qi=pn.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  &::placeholder {
    color: #9ca3af;
  }
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
  }
`,$i=pn.div`
  position: relative;
  display: flex;
  align-items: center;
`,Wi=pn.input`
  height: 48px;
  padding: 12px 16px;
  padding-right: 48px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  width: 100%;
  &::placeholder {
    color: #9ca3af;
  }
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
  }
`,Vi=pn.button`
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #6b7280;
  transition: color 0.3s ease;
  
  &:hover {
    color: rgb(8, 129, 255);
  }
`,Gi=pn.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: rgb(20, 38, 69);
  }
  
  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    height: 42px;
    font-size: 14px;
    border-radius: 6px;
    font-weight: 600;
  }
`,Ki=pn.p`
  text-align: center;
  font-size: 14px;
  color: #6b7280;
  margin-top: 24px;
  a {
    color: rgb(20, 38, 69);
    text-decoration: none;
    font-weight: 500;
    &:hover {
      color: rgb(8, 129, 255);
    }
  }
`,qi=pn.div`
  text-align: right;
  margin-top: 8px;
  
  a {
    font-size: 14px;
    color: rgb(8, 129, 255);
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      color: rgb(20, 38, 69);
    }
  }
`,Xi=()=>{const e=J(),[n,r]=(0,t.useState)({email:"",password:""}),[i,a]=(0,t.useState)({}),[o,s]=(0,t.useState)(!1),[l,c]=(0,t.useState)(""),[d,u]=(0,t.useState)(!1),[p,f]=(0,t.useState)(""),[h,m]=(0,t.useState)(!1);(0,t.useEffect)(()=>{document.title="Qompany - Sign in"},[]);const x=e=>{const{name:t,value:n}=e.target;r(e=>({...e,[t]:n})),i[t]&&a(e=>({...e,[t]:""})),c("")};return(0,_n.jsxs)(Li,{children:[(0,_n.jsx)(rr,{}),(0,_n.jsx)(Ui,{children:(0,_n.jsxs)(Mi,{children:[(0,_n.jsx)(Di,{children:"Sign in"}),(0,_n.jsx)(Yi,{children:"Welcome back! Please sign in to your account"}),(0,_n.jsx)(xi,{isVisible:!!l,message:l,type:"error",onClose:()=>c("")}),(0,_n.jsx)(xi,{isVisible:!!d,message:p,type:"success",onClose:()=>u(!1)}),(0,_n.jsxs)(Bi,{onSubmit:async t=>{if(t.preventDefault(),c(""),u(!1),(()=>{const e={};return n.email.trim()?/\S+@\S+\.\S+/.test(n.email)||(e.email="Email is invalid"):e.email="Email is required",n.password||(e.password="Password is required"),a(e),0===Object.keys(e).length})()){s(!0);try{const{ok:t,data:r}=await Yn.loginUser({email:n.email,password:n.password});t?(Hn.setAuthData(r.data),u(!0),f("Login successful! Redirecting to dashboard..."),setTimeout(()=>e("/dashboard"))):c(r.message||"Login failed.")}catch(r){console.error("Login error:",r),c("Network error. Please try again.")}finally{s(!1)}}},children:[(0,_n.jsxs)(Hi,{children:[(0,_n.jsx)(Fi,{htmlFor:"email",children:"Email address"}),(0,_n.jsx)(Qi,{type:"email",id:"email",name:"email",value:n.email,onChange:x,placeholder:"Enter your email",disabled:o}),i.email&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:i.email})]}),(0,_n.jsxs)(Hi,{children:[(0,_n.jsx)(Fi,{htmlFor:"password",children:"Password"}),(0,_n.jsxs)($i,{children:[(0,_n.jsx)(Wi,{type:h?"text":"password",id:"password",name:"password",value:n.password,onChange:x,placeholder:"Enter your password",disabled:o}),(0,_n.jsx)(Vi,{type:"button",onClick:()=>{m(!h)},tabIndex:-1,children:h?(0,_n.jsxs)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:[(0,_n.jsx)("path",{d:"M10 12a2 2 0 100-4 2 2 0 000 4z"}),(0,_n.jsx)("path",{fillRule:"evenodd",d:"M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z",clipRule:"evenodd"})]}):(0,_n.jsxs)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 20 20",children:[(0,_n.jsx)("path",{fillRule:"evenodd",d:"M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z",clipRule:"evenodd"}),(0,_n.jsx)("path",{d:"M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z"})]})})]}),i.password&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:i.password})]}),(0,_n.jsx)(qi,{children:(0,_n.jsx)("a",{href:"#forgot-password",children:"Forgot your password?"})}),(0,_n.jsx)(Gi,{type:"submit",disabled:o,children:o?"Signing in...":"Sign in"}),(0,_n.jsxs)(Ki,{children:["Don't have an account? ",(0,_n.jsx)(ke,{to:"/signup",children:"Sign up"})]})]})]})})]})};const Ji=class{constructor(){this.baseURL="https://iqompany.onrender.com/api",this.createFreePaymentURL="/payments/create-free-payment",this.paystackInitializeURL="/payments/paystack/initialize",this.paystackVerifyURL="/payments/paystack/verify"}async getAuthHeaders(){const e=await Hn.getValidAccessToken();return{"Content-Type":"application/json",accept:"application/json",...e?{authorization:`Bearer ${e}`}:{}}}async createFreePayment(e,t){try{var n=`${this.baseURL}${this.createFreePaymentURL}`;const r=await fetch(n,{method:"POST",headers:await this.getAuthHeaders(),body:JSON.stringify({userId:e,amountPaid:0,subscriptionPlanId:t})}),i=await r.json();return i.result?{ok:!0===i.result.success,data:{message:i.result.message,code:i.result.code,data:i.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(r){return console.error("Error creating free payment:",r),{ok:!1,status:500,data:null,message:"Network error occurred while creating free payment"}}}async initializePaystackPayment(e,t,n,r){try{const i=await fetch(`${this.baseURL}${this.paystackInitializeURL}`,{method:"POST",headers:await this.getAuthHeaders(),body:JSON.stringify({email:e,amount:t,userId:n,subscriptionPlanId:r})}),a=await i.json();return a.result?{ok:!0===a.result.success,data:{message:a.result.message,code:a.result.code,data:a.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(i){return console.error("Error initializing Paystack payment:",i),{ok:!1,status:500,data:null,message:"Network error occurred while initializing Paystack payment"}}}async verifyPaystackPayment(e){try{const t=await fetch(`${this.baseURL}${this.paystackVerifyURL}/${e}`,{method:"PUT",headers:await this.getAuthHeaders()}),n=await t.json();return n.result?{ok:!0===n.result.success,data:{message:n.result.message,code:n.result.code,data:n.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(t){return console.error("Error verifying Paystack payment:",t),{ok:!1,status:500,data:null,message:"Network error occurred while verifying Paystack payment"}}}};const Zi=class{constructor(){this.baseURL="https://iqompany.onrender.com/api",this.createUserSubscriptionURL="/user-subscriptions/create-user-subscription",this.getActiveUserSubscriptionURL="/user-subscriptions/get-active-user-subscription",this.getSubscriptionByUserIdURL="/user-subscriptions/get-user-subscriptions-by-user-id",this.cancelUserSubscriptionURL="/user-subscriptions/cancel-user-subscription"}async getAuthHeaders(){const e=await Hn.getValidAccessToken();return{"Content-Type":"application/json",accept:"application/json",...e?{authorization:`Bearer ${e}`}:{}}}async createUserSubscription(e,t,n,r,i){try{const a=await fetch(`${this.baseURL}${this.createUserSubscriptionURL}`,{method:"POST",headers:await this.getAuthHeaders(),body:JSON.stringify({userId:e,subscriptionPlanId:t,amountPaid:n,subscriptionType:r,paymentId:i})}),o=await a.json();return o.result?{ok:!0===o.result.success,data:{message:o.result.message,code:o.result.code,data:o.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(a){return{ok:!1,status:500,data:null,message:"Network error occurred while creating user subscription"}}}async getActiveUserSubscription(e){try{const t=await fetch(`${this.baseURL}${this.getActiveUserSubscriptionURL}/${e}`,{method:"GET",headers:await this.getAuthHeaders()}),n=await t.json();return n.result?{ok:!0===n.result.success,data:{message:n.result.message,code:n.result.code,data:n.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(t){return{ok:!1,status:500,data:null,message:"Network error occurred while getting active user subscription"}}}async getSubscriptionByUserId(e){try{const t=await fetch(`${this.baseURL}${this.getSubscriptionByUserIdURL}/${e}`,{method:"GET",headers:await this.getAuthHeaders()}),n=await t.json();return n.result?{ok:!0===n.result.success,data:{message:n.result.message,code:n.result.code,data:n.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(t){return{ok:!1,status:500,data:null,message:"Network error occurred while getting user subscription history"}}}async cancelUserSubscription(e){try{const t=await fetch(`${this.baseURL}${this.cancelUserSubscriptionURL}/${e}`,{method:"PUT",headers:await this.getAuthHeaders()}),n=await t.json();return n.result?{ok:!0===n.result.success,data:{message:n.result.message,code:n.result.code,data:n.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(t){return{ok:!1,status:500,data:null,message:"Network error occurred while cancelling user subscription"}}}},ea=pn.div`
  height: 100vh;
  background: radial-gradient(circle at center, #e2ebf8 0%, #e2ebf8 25%, white 50%, white 75%, white 100%);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`,ta=pn.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  min-height: 0;
`,na=pn.div`
  background: #ffffff;
  border-radius: 12px;
  max-width: 550px;
  width: 100%;
  padding: 32px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
  text-align: center;
`,ra=pn.h1`
  font-size: 20px;
  font-weight: 700;
  line-height: 36px;
  color: rgb(20 38 69);
  margin-bottom: 8px;
  text-align: left;
`,ia=pn.p`
  font-size: 12px;
  font-weight: 400;
  line-height: 24px;
  color: #6b7280;
  margin-bottom: 32px;
  text-align: left;
`,aa=pn.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,oa=pn.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,sa=pn.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  text-align: center;
  letter-spacing: 2px;
  font-weight: 600;
  &::placeholder {
    color: #9ca3af;
  }
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
  }
`,la=pn.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  &:hover {
    background-color: rgb(20, 38, 69);
  }
  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
  }
`,ca=pn.button`
  background: none;
  border: none;
  color: rgb(8, 129, 255);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: underline;
  margin-top: 16px;
  &:hover {
    color: rgb(20, 38, 69);
  }
  &:disabled {
    color: #9ca3af;
    cursor: not-allowed;
    text-decoration: none;
  }
`,da=()=>{var e;const{userId:n}=Z(),r=J(),i=q(),a=new Ji,o=new Zi,s=null===(e=i.state)||void 0===e?void 0:e.selectedPlanId;console.log("selectedPlanId",s);const[l,c]=(0,t.useState)(""),[d,u]=(0,t.useState)(!1),[p,f]=(0,t.useState)(""),[h,m]=(0,t.useState)(!1),[x,g]=(0,t.useState)(!1),[b,y]=(0,t.useState)("");(0,t.useEffect)(()=>{document.title="Qompany - Verify Email"},[]);return(0,_n.jsxs)(ea,{children:[(0,_n.jsx)(rr,{}),(0,_n.jsx)(ta,{children:(0,_n.jsxs)(na,{children:[(0,_n.jsx)(ra,{children:"Verify your email"}),(0,_n.jsx)(ia,{children:"Please, enter the code we sent to your inbox below to finish setting up your account."}),(0,_n.jsx)(xi,{isVisible:!!p,message:p,type:"error",onClose:()=>f("")}),(0,_n.jsx)(xi,{isVisible:!!h,message:"Email verified successfully! Redirecting...",type:"success",onClose:()=>m(!1)}),(0,_n.jsx)(xi,{isVisible:!!b,message:b,type:"success",onClose:()=>y("")}),(0,_n.jsxs)(aa,{onSubmit:async e=>{if(e.preventDefault(),5===l.length){u(!0),f("");try{const{ok:e,data:d}=await Yn.verifyToken(n,l);if(e){if(Hn.setAuthData(d.data),m(!0),s)try{var t,i;const e=await a.createFreePayment(n,s);console.log("paymentRes",e);const r=null===e||void 0===e||null===(t=e.data)||void 0===t||null===(i=t.data)||void 0===i?void 0:i._id;if(r){const e=await o.createUserSubscription(n,s,0,"monthly",r);console.log("userSubscriptionRes",e)}}catch(c){console.warn("Payment or subscription creation failed:",c)}setTimeout(()=>r("/dashboard"))}else f(d.message||"Verification failed. Please try again.")}catch(c){console.error("Verification error:",c),f("Network error. Please try again.")}finally{u(!1)}}else f("Please enter a 5-digit verification code")},children:[(0,_n.jsx)(oa,{children:(0,_n.jsx)(sa,{type:"text",id:"token",value:l,onChange:e=>{const t=e.target.value.replace(/\D/g,"").slice(0,6);c(t),p&&f("")},placeholder:"00000",disabled:d,maxLength:5,style:{textAlign:"center",fontSize:"20px",fontWeight:"600",letterSpacing:"9px"}})}),(0,_n.jsx)(la,{type:"submit",disabled:d||5!==l.length,children:d?"Verifying...":"Verify Email"})]}),(0,_n.jsx)("br",{}),(0,_n.jsx)(ca,{type:"button",onClick:async()=>{g(!0);try{const{ok:e,data:t}=await Yn.resendToken(n);y(e?t.message||"Verification code resent to your email!":t.message||"Failed to resend verification code. Please try again.")}catch(e){console.error("Resend token error:",e),y("Network error. Please try again.")}finally{g(!1)}},disabled:x,children:x?"Sending...":"Didn't receive the code? Resend"})]})})]})};const ua=new class{constructor(){this.baseUrl="https://iqompany.onrender.com/api",this.createCompanyPath="/companies/create-company",this.getCompaniesByUserIdPath="/companies/get-company-by-user-id",this.uploadKnowledgeBasePath="/companies/upload-doc",this.getCompanyBySlugPath="/companies/get-company-by-slug",this.getCompanyByIdPath="/companies/get-company-by-id"}async createCompany(e){let{userId:t,companyName:n,country:r,state:i,streetAddress:a,registrationNumber:o,websiteUrl:s}=e;const l=`${this.baseUrl}${this.createCompanyPath}`,c={userId:t,companyName:n,country:r,state:i,streetAddress:a,registrationNumber:o,websiteUrl:s},d=await Hn.getValidAccessToken(),u=new AbortController,p=setTimeout(()=>u.abort(),3e4);try{const e=await fetch(l,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json",...d?{authorization:`Bearer ${d}`}:{}},body:JSON.stringify(c),signal:u.signal});clearTimeout(p);const t=await e.json();return t.result?{ok:!0===t.result.success,data:{message:t.result.message,code:t.result.code,data:t.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(f){if(clearTimeout(p),"AbortError"===f.name)throw new Error("Request timed out. Please try again.");throw f}}async uploadKnowledgeBase(e,t){try{const n=await Hn.getValidAccessToken(),r=new FormData;r.append("fileBinary",t);const i=await new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{e(r.result)},r.onerror=n,r.readAsDataURL(t)});r.append("fileBase64",i);const a=`${this.baseUrl}${this.uploadKnowledgeBasePath}/${e}`,o=await fetch(a,{method:"POST",headers:{...n?{authorization:`Bearer ${n}`}:{}},body:r}),s=await o.json();return s.result?{ok:!0===s.result.success,data:{message:s.result.message,code:s.result.code,data:s.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(n){return{ok:!1,data:{message:n.message||"Network or server error",code:500,data:null}}}}async getCompaniesByUserId(e){try{const t=await Hn.getValidAccessToken(),n=`${this.baseUrl}${this.getCompaniesByUserIdPath}/${e}`,r=await fetch(n,{method:"GET",headers:{accept:"application/json",...t?{authorization:`Bearer ${t}`}:{}}}),i=await r.json();return i.result?{ok:!0===i.result.success,data:{message:i.result.message,code:i.result.code,data:i.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(t){return{ok:!1,data:{message:t.message||"Network or server error",code:500,data:null}}}}async getCompanyBySlug(e){const t=`${this.baseUrl}${this.getCompanyBySlugPath}/${e}`,n=new AbortController,r=setTimeout(()=>n.abort(),3e4);try{const e=await fetch(t,{method:"GET",headers:{accept:"application/json"},signal:n.signal});clearTimeout(r);const i=await e.json();return i.result?{ok:!0===i.result.success,data:{message:i.result.message,code:i.result.code,data:i.result.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(i){return clearTimeout(r),{ok:!1,data:null,message:i.message||"Network or server error"}}}async getCompanyById(e){const t=`${this.baseUrl}${this.getCompanyByIdPath}/${e}`,n=new AbortController,r=setTimeout(()=>n.abort(),3e4),i=await Hn.getValidAccessToken();try{const e=await fetch(t,{method:"GET",headers:{accept:"application/json",...i?{authorization:`Bearer ${i}`}:{}},signal:n.signal});clearTimeout(r);const a=await e.json();return a.result?{ok:!0===a.result.success,message:a.result.message,code:a.result.code,data:a.result.data}:{ok:!1,message:"Invalid response format",code:500,data:null}}catch(a){return clearTimeout(r),{ok:!1,data:null,message:a.message||"Network or server error"}}}},pa=ua;var fa={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},ha=t.createContext&&t.createContext(fa),ma=["attr","size","title"];function xa(e,t){if(null==e)return{};var n,r,i=function(e,t){if(null==e)return{};var n={};for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){if(t.indexOf(r)>=0)continue;n[r]=e[r]}return n}(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function ga(){return ga=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ga.apply(this,arguments)}function ba(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function ya(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?ba(Object(n),!0).forEach(function(t){va(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ba(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function va(e,t,n){return(t=function(e){var t=function(e,t){if("object"!=typeof e||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!=typeof r)return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:t+""}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _a(e){return e&&e.map((e,n)=>t.createElement(e.tag,ya({key:n},e.attr),_a(e.child)))}function wa(e){return n=>t.createElement(Pa,ga({attr:ya({},e.attr)},n),_a(e.child))}function Pa(e){var n=n=>{var r,{attr:i,size:a,title:o}=e,s=xa(e,ma),l=a||n.size||"1em";return n.className&&(r=n.className),e.className&&(r=(r?r+" ":"")+e.className),t.createElement("svg",ga({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,i,s,{className:r,style:ya(ya({color:e.color||n.color},n.style),e.style),height:l,width:l,xmlns:"http://www.w3.org/2000/svg"}),o&&t.createElement("title",null,o),e.children)};return void 0!==ha?t.createElement(ha.Consumer,null,e=>n(e)):n(fa)}function Aa(e){return wa({tag:"svg",attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z"},child:[]}]})(e)}function Sa(e){return wa({tag:"svg",attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M240.971 130.524l194.343 194.343c9.373 9.373 9.373 24.569 0 33.941l-22.667 22.667c-9.357 9.357-24.522 9.375-33.901.04L224 227.495 69.255 381.516c-9.379 9.335-24.544 9.317-33.901-.04l-22.667-22.667c-9.373-9.373-9.373-24.569 0-33.941L207.03 130.525c9.372-9.373 24.568-9.373 33.941-.001z"},child:[]}]})(e)}function Ca(e){return wa({tag:"svg",attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M416 192c0-88.4-93.1-160-208-160S0 103.6 0 192c0 34.3 14.1 65.9 38 92-13.4 30.2-35.5 54.2-35.8 54.5-2.2 2.3-2.8 5.7-1.5 8.7S4.8 352 8 352c36.6 0 66.9-12.3 88.7-25 32.2 15.7 70.3 25 111.3 25 114.9 0 208-71.6 208-160zm122 220c23.9-26 38-57.7 38-92 0-66.9-53.5-124.2-129.3-148.1.9 6.6 1.3 13.3 1.3 20.1 0 105.9-107.7 192-240 192-10.8 0-21.3-.8-31.7-1.9C207.8 439.6 281.8 480 368 480c41 0 79.1-9.2 111.3-25 21.8 12.7 52.1 25 88.7 25 3.2 0 6.1-1.9 7.3-4.8 1.3-2.9.7-6.3-1.5-8.7-.3-.3-22.4-24.2-35.8-54.5z"},child:[]}]})(e)}function Ea(e){return wa({tag:"svg",attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z"},child:[]}]})(e)}function Ta(e){return wa({tag:"svg",attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M433.941 65.941l-51.882-51.882A48 48 0 0 0 348.118 0H176c-26.51 0-48 21.49-48 48v48H48c-26.51 0-48 21.49-48 48v320c0 26.51 21.49 48 48 48h224c26.51 0 48-21.49 48-48v-48h80c26.51 0 48-21.49 48-48V99.882a48 48 0 0 0-14.059-33.941zM266 464H54a6 6 0 0 1-6-6V150a6 6 0 0 1 6-6h74v224c0 26.51 21.49 48 48 48h96v42a6 6 0 0 1-6 6zm128-96H182a6 6 0 0 1-6-6V54a6 6 0 0 1 6-6h106v88c0 13.255 10.745 24 24 24h88v202a6 6 0 0 1-6 6zm6-256h-64V48h9.632c1.591 0 3.117.632 4.243 1.757l48.368 48.368a6 6 0 0 1 1.757 4.243V112z"},child:[]}]})(e)}const ka=new class{constructor(){this.baseUrl="https://iqompany.onrender.com/api",this.createChatPath="/chats/create-chat",this.countChatsByCompanyIdPath="/chats/count-chats-by-company-id",this.getCompanyChatsPath="/chats/get-chats-by-company-id"}async createChat(e){let{companyId:t,sessionId:n,chatMessage:r}=e;const i=`${this.baseUrl}${this.createChatPath}`,a={companyId:t,sessionId:n,chatMessage:r},o=new AbortController,s=setTimeout(()=>o.abort(),6e4);try{const e=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify(a),signal:o.signal});clearTimeout(s);const t=await e.json();return t?{ok:!0===t.success,data:{message:t.message,code:t.code,data:t.data}}:{ok:!1,data:{message:"Invalid response format",code:500,data:null}}}catch(l){return clearTimeout(s),{ok:!1,data:null,message:l.message||"Network or server error"}}}async countChatsByCompanyId(e){const t=`${this.baseUrl}${this.countChatsByCompanyIdPath}/${e}`,n=new AbortController,r=setTimeout(()=>n.abort(),3e4),i=await Hn.getValidAccessToken();try{const e=await fetch(t,{method:"GET",headers:{"Content-Type":"application/json",accept:"application/json",...i?{authorization:`Bearer ${i}`}:{}},signal:n.signal});clearTimeout(r);const a=await e.json();return a?{ok:!0===a.success,data:a.data,message:a.message||""}:{ok:!1,data:null,message:"Invalid response format"}}catch(a){return clearTimeout(r),{ok:!1,data:null,message:a.message||"Network or server error"}}}async getCompanyChats(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};const{page:n=1,limit:r=20,dateFilter:i,startDate:a,endDate:o}=t;let s=`${this.baseUrl}${this.getCompanyChatsPath}/${e}?page=${n}&limit=${r}`;i&&(s+=`&dateFilter=${encodeURIComponent(i)}`,"custom"===i&&(a&&(s+=`&startDate=${encodeURIComponent(a)}`),o&&(s+=`&endDate=${encodeURIComponent(o)}`)));const l=new AbortController,c=setTimeout(()=>l.abort(),3e4),d=await Hn.getValidAccessToken();try{const e=await fetch(s,{method:"GET",headers:{accept:"application/json",...d?{authorization:`Bearer ${d}`}:{}},signal:l.signal});clearTimeout(c);const t=await e.json();return t?{ok:!0===t.success,data:t.data,message:t.message||""}:{ok:!1,data:null,message:"Invalid response format"}}catch(u){return clearTimeout(c),{ok:!1,data:null,message:u.message||"Network or server error"}}}},ja=ka,Ra=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"/login",t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];const n=Hn.isAuthenticated();return n||(t?Na(e):window.location.href=e),n},Na=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"/login";const t=document.createElement("div");t.style.cssText="\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    background: white;\n    padding: 20px;\n    border-radius: 8px;\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\n    z-index: 10000;\n    max-width: 400px;\n    text-align: center;\n    border: 1px solid #e5e7eb;\n  ",t.innerHTML=`\n    <div style="margin-bottom: 16px;">\n      <div style="font-size: 18px; font-weight: 600; color: #111827; margin-bottom: 8px;">\n        Session Expired\n      </div>\n      <div style="font-size: 14px; color: #6b7280; line-height: 1.5;">\n        Your session has expired. Please sign in again to continue.\n      </div>\n    </div>\n    <button \n      onclick="this.parentElement.remove(); window.location.href='${e}';"\n      style="\n        background: rgb(8, 129, 255);\n        color: white;\n        border: none;\n        padding: 10px 20px;\n        border-radius: 6px;\n        font-weight: 500;\n        cursor: pointer;\n        font-size: 14px;\n      "\n    >\n      Sign In\n    </button>\n  `,document.body.appendChild(t),setTimeout(()=>{document.body.contains(t)&&(t.remove(),window.location.href=e)},3e3)},Ia=un`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Oa=un`
  from {
    transform: translate(-50%, -50%) scale(0.9);
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
`,za=pn.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${Ia} 0.2s ease-out;

  @media (max-width: 768px) {
    padding: 24px;
    margin: 16px;
  }
`,La=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  animation: ${Oa} 0.2s ease-out;
  
  @media (max-width: 768px) {
    padding: 24px;
    margin: 16px;
  }
`,Ua=pn.div`
  margin-bottom: 20px;
`,Ma=pn.h2`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 8px 0;
`,Da=pn.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
`,Ya=pn.div`
  margin-bottom: 24px;
`,Ba=pn.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`,Ha=pn.button`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  min-width: 100px;
  min-height: 44px;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 8px 16px;
    font-size: 13px;
    min-height: 42px;
  }
  
  @media (max-width: 480px) {
    width: 100%;
    padding: 7px 14px;
    font-size: 12px;
    min-height: 40px;
  }
`,Fa=pn(Ha)`
  background: #ef4444;
  color: white;
  
  &:hover:not(:disabled) {
    background: #dc2626;
  }
`,Qa=pn(Ha)`
  background: #f3f4f6;
  color: #374151;
  
  &:hover:not(:disabled) {
    background: #e5e7eb;
  }
`,$a=pn.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: color 0.2s;
  min-width: 32px;
  min-height: 32px;
  
  &:hover {
    color: #6b7280;
  }
  
  @media (max-width: 768px) {
    font-size: 20px;
    min-width: 28px;
    min-height: 28px;
    padding: 3px;
  }
  
  @media (max-width: 480px) {
    font-size: 18px;
    min-width: 24px;
    min-height: 24px;
    padding: 2px;
  }
`,Wa=e=>{let{isOpen:t,onClose:n,title:r,description:i,children:a,onConfirm:o,onCancel:s,confirmText:l="Confirm",cancelText:c="Cancel",confirmButtonVariant:d="primary",isLoading:u=!1,showCloseButton:p=!0}=e;if(!t)return null;return(0,_n.jsx)(za,{onClick:e=>{e.target===e.currentTarget&&n()},children:(0,_n.jsxs)(La,{children:[p&&(0,_n.jsx)($a,{onClick:n,disabled:u,children:"\xd7"}),(r||i)&&(0,_n.jsxs)(Ua,{children:[r&&(0,_n.jsx)(Ma,{children:r}),i&&(0,_n.jsx)(Da,{children:i})]}),a&&(0,_n.jsx)(Ya,{children:a}),(o||s)&&(0,_n.jsxs)(Ba,{children:[(0,_n.jsx)(Qa,{onClick:()=>{s?s():n()},disabled:u,children:c}),(0,_n.jsx)(Fa,{onClick:()=>{o&&o()},disabled:u,children:u?"Processing...":l})]})]})})},Va=()=>(0,_n.jsx)("span",{role:"img","aria-label":"globe",children:"\ud83c\udf0d"}),Ga=()=>(0,_n.jsx)("span",{role:"img","aria-label":"user",children:"\ud83d\udc64"}),Ka=pn.div`
  padding: 8px 0;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 6px 0;
  }
  
  @media (max-width: 480px) {
    padding: 4px 0;
  }
`,qa=pn.button`
  margin-top: 12px;
  background: ${e=>e.disabled?"#9ca3af":"#3B82F6"};
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: background 0.2s;
  min-height: 32px;
  
  &:hover {
    background: ${e=>e.disabled?"#9ca3af":"#2563eb"};
  }
  
  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 12px;
    min-height: 30px;
  }
  
  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 11px;
    min-height: 28px;
  }
`,Xa=pn.a`
  color: #2563eb;
  text-decoration: underline;
  font-size: 13px;
  margin-left: 6px;
  &:hover {
    color: #1d4ed8;
  }
`,Ja=pn.div`
  border-radius: 12px;
  border: 1px solid ${e=>{let{docPaths:t}=e;return(e=>null==e?"#D1D5DB":"rgb(8, 129, 255);")(t)}};
  background: #FFFFFF;
  padding: 16px;
  margin-bottom: 30px;
  transition: box-shadow 0.2s, background 0.2s, border-color 0.2s;
  position: relative;
  &:hover {
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    background: #F1F9FF;
  }
  
  @media (max-width: 768px) {
    padding: 14px;
    margin-bottom: 24px;
    border-radius: 10px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
    margin-bottom: 20px;
    border-radius: 8px;
  }
  
  @media (max-width: 360px) {
    padding: 10px;
    margin-bottom: 16px;
  }
`,Za=pn.div`
  background: ${e=>e.disabled?"#9ca3af":"rgb(20, 38, 69)"};
  color: #fff;
  font-size: 13px;
  border-radius: 8px;
  padding: 2px 10px;
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: background 0.2s;
  
  &:hover {
    background: ${e=>e.disabled?"#9ca3af":"#065f46"};
    text-decoration: ${e=>e.disabled?"none":"underline"};
  }
  
  @media (max-width: 600px) {
    font-size: 12px;
    padding: 4px 8px;
  }
  
  @media (max-width: 480px) {
    font-size: 11px;
    padding: 3px 6px;
  }
`,eo=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,to=pn.span`
  font-weight: bold;
  font-size: 16px;
  color: #111827;
  word-wrap: break-word;
  line-height: 1.3;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.25;
  }
  
  @media (max-width: 360px) {
    font-size: 13px;
  }
`,no=pn.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  font-size: 13px;
  color: #4B5563;
  margin-top: 10px;
  
  @media (max-width: 768px) {
    gap: 10px;
    font-size: 12px;
    margin-top: 8px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
    font-size: 11px;
    margin-top: 6px;
  }
  
  @media (max-width: 360px) {
    gap: 6px;
    font-size: 10px;
  }
`,ro=pn.span`
  display: flex;
  align-items: center;
  gap: 4px;
`,io=pn.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
`,ao=pn.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  
  @media (max-width: 600px) {
    align-self: flex-start;
    margin-bottom: 8px;
  }
  
  @media (max-width: 480px) {
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 6px;
  }
`,oo=pn.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    gap: 20px;
    margin-bottom: 20px;
  }
  
  @media (max-width: 480px) {
    gap: 16px;
    margin-bottom: 16px;
  }
`,so=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  
  @media (max-width: 768px) {
    padding: 24px;
    gap: 20px;
  }
  
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 16px;
  }
  
  @media (max-width: 480px) {
    padding: 18px 12px;
    gap: 14px;
  }
  
  @media (max-width: 360px) {
    padding: 16px 10px;
    gap: 12px;
  }
`,lo=pn.div`
  flex: 1;
`,co=pn.h2`
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 22px;
    margin-bottom: 6px;
  }
  
  @media (max-width: 480px) {
    font-size: 20px;
    margin-bottom: 4px;
  }
  
  @media (max-width: 360px) {
    font-size: 18px;
  }
`,uo=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  line-height: 1.5;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.4;
  }
  
  @media (max-width: 360px) {
    font-size: 13px;
  }
`,po=pn.button`
  height: 48px;
  padding: 0 32px;
  border-radius: 8px;
  background-color: ${e=>e.disabled?"#9ca3af":"rgb(8, 129, 255)"};
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  border: none;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  box-shadow: ${e=>e.disabled?"none":"0 2px 8px rgba(8, 129, 255, 0.08)"};
  transition: background 0.2s;
  margin-left: 32px;
  
  &:hover {
    background-color: ${e=>e.disabled?"#9ca3af":"rgb(20, 38, 69)"};
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 15px;
    padding: 0 24px;
  }
  
  @media (max-width: 600px) {
    margin-left: 0;
    width: 100%;
    max-width: 320px;
    height: 42px;
    font-size: 14px;
    padding: 0 20px;
  }
`,fo=pn.div`
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 24px;
  box-sizing: border-box;
  width: 100%;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  @media (max-width: 768px) {
    gap: 16px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
  }
`,ho=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  box-sizing: border-box;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 24px;
    margin-bottom: 20px;
    border-radius: 10px;
  }
  
  @media (max-width: 480px) {
    padding: 20px;
    margin-bottom: 16px;
    border-radius: 8px;
  }
  
  @media (max-width: 360px) {
    padding: 16px;
    margin-bottom: 12px;
  }
`,mo=pn.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    font-size: 17px;
    margin-bottom: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
    margin-bottom: 12px;
  }
  
  @media (max-width: 360px) {
    font-size: 15px;
    margin-bottom: 10px;
  }
`,xo=pn.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
  background: #f9fafb;
  border-radius: 12px;
  border: 2px dashed #d1d5db;
  margin: 16px 0;
  
  @media (max-width: 768px) {
    padding: 32px 16px;
  }
`,go=pn.div`
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    svg {
      width: 48px;
      height: 48px;
    }
  }
`,bo=pn.h3`
  font-size: 20px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 8px 0;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
    margin: 0 0 6px 0;
  }
  
  @media (max-width: 360px) {
    font-size: 15px;
    margin: 0 0 4px 0;
  }
`,yo=pn.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 24px 0;
  line-height: 1.5;
  max-width: 400px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 13px;
    margin-bottom: 20px;
    max-width: 350px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
    margin-bottom: 16px;
    max-width: 300px;
    line-height: 1.4;
  }
  
  @media (max-width: 360px) {
    font-size: 11px;
    margin-bottom: 14px;
    max-width: 250px;
  }
`,vo=pn.button`
  background: ${e=>e.disabled?"#9ca3af":"rgb(8, 129, 255)"};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: all 0.2s ease;
  box-shadow: ${e=>e.disabled?"none":"0 2px 4px rgba(8, 129, 255, 0.1)"};
  min-height: 48px;
  
  &:hover {
    background: ${e=>e.disabled?"#9ca3af":"rgb(20, 38, 69)"};
    transform: ${e=>e.disabled?"none":"translateY(-1px)"};
  }
  
  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 13px;
    min-height: 44px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 16px;
    font-size: 12px;
    min-height: 42px;
  }
`,_o=pn.a`
  color: #2563eb;
  font-size: 13px;
  text-decoration: underline;
  &:hover { color: #1d4ed8; }
`,wo=()=>(0,_n.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 20 20",fill:"none",style:{verticalAlign:"middle",marginRight:4},children:[(0,_n.jsx)("rect",{x:"3",y:"3",width:"14",height:"14",rx:"2",fill:"#F87171"}),(0,_n.jsx)("text",{x:"6",y:"13",fontSize:"8",fill:"#fff",children:"PDF"})]}),Po=()=>(0,_n.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 20 20",fill:"none",style:{verticalAlign:"middle",marginRight:4},children:[(0,_n.jsx)("rect",{x:"3",y:"3",width:"14",height:"14",rx:"2",fill:"#60A5FA"}),(0,_n.jsx)("text",{x:"6",y:"13",fontSize:"8",fill:"#fff",children:"DOC"})]}),Ao=e=>{let{size:t=16,color:n="currentColor"}=e;return(0,_n.jsxs)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:n,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,_n.jsx)("path",{d:"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}),(0,_n.jsx)("path",{d:"m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"})]})},So=pn.button`
  margin-left: 8px;
  background: transparent;
  border: none;
  padding: 4px;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  vertical-align: middle;
  flex-shrink: 0;
  
  &:hover {
    background: ${e=>e.disabled?"transparent":"rgba(0, 0, 0, 0.05)"};
    transform: ${e=>e.disabled?"none":"scale(1.1)"};
  }
  
  &:disabled {
    opacity: 0.4;
  }
  
  @media (max-width: 600px) {
    margin-left: 6px;
    padding: 6px;
    min-height: 28px;
    min-width: 28px;
  }
  
  @media (max-width: 480px) {
    margin-left: 4px;
    padding: 4px;
    min-height: 26px;
    min-width: 26px;
  }
`,Co=pn.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgb(20, 38, 69);
  color: #fff;
  border: none;
  border-radius: 6px;
  margin-left: 10px;
  width: 32px;
  height: 28px;
  font-size: 16px;
  cursor: pointer;
  position: relative;
  transition: background 0.2s;
  
  &:hover {
    background: rgb(8, 129, 255);
  }
  
  text-decoration: none;
  
  @media (max-width: 600px) {
    margin-left: 0;
    width: 30px;
    height: 26px;
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    width: 28px;
    height: 24px;
    font-size: 13px;
  }
`,Eo=pn.button`
  background: rgb(8, 129, 255);
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 12px;
  min-height: 32px;
  
  &:hover {
    background: rgb(20, 38, 69);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 12px;
    min-height: 30px;
  }
  
  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 11px;
    min-height: 28px;
  }
`,To=pn.button`
  background: #ef4444;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 12px;
  min-height: 32px;
  
  &:hover {
    background: #dc2626;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 12px;
    min-height: 30px;
  }
  
  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 11px;
    min-height: 28px;
  }
`,ko=pn.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  margin-top: 12px;
  
  ${e=>"cancelled"===e.status?"\n        background: #fef2f2;\n        color: #dc2626;\n        border: 1px solid #fecaca;\n      ":"active"===e.status?"\n        background: #f0fdf4;\n        color: #16a34a;\n        border: 1px solid #bbf7d0;\n      ":"\n        background: #f3f4f6;\n        color: #6b7280;\n        border: 1px solid #d1d5db;\n      "}
`,jo=pn.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
`,Ro=pn.div`
  visibility: hidden;
  opacity: 0;
  width: 400px;
  background: rgb(159, 173, 195);
  color: #fff;
  text-align: left;
  border-radius: 6px;
  padding: 8px 12px;
  position: absolute;
  z-index: 10;
  left: 110%;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  pointer-events: none;
  transition: opacity 0.2s;

  ${Co}:hover & {
    visibility: visible;
    opacity: 1;
  }
`,No=pn.div`
  display: flex;
  align-items: center;
  gap: 10px;
  
  @media (max-width: 600px) {
    display: none; /* Hide in title row on mobile */
  }
`,Io=pn.div`
  display: none;
  
  @media (max-width: 600px) {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    padding-left: 0;
  }
  
  @media (max-width: 480px) {
    gap: 6px;
    margin-top: 6px;
  }
`,Oo=pn.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
  
  @media (max-width: 768px) {
    padding-top: 24px;
  }
  
  @media (max-width: 480px) {
    padding-top: 20px;
  }
`,zo=()=>{const e=J(),n=q();(0,t.useEffect)(()=>{document.title="Qompany - Dashboard"},[]),(0,t.useEffect)(()=>{Ra("/login",!0)},[]);const r=Hn.getUser(),i=Hn.getUserDisplayName(),a=Hn.getUserRole(),[o,s]=t.useState([]),[l,c]=t.useState(!0),[d,u]=t.useState(""),[p,f]=t.useState({}),[h,m]=t.useState(null),[x,g]=t.useState(!0),[b,y]=t.useState(""),[v,_]=t.useState(!1),[w,P]=t.useState(!1),[A,S]=t.useState({show:!1,message:"",type:"info"});(0,t.useEffect)(()=>{(async()=>{if(null!==r&&void 0!==r&&r.userId){c(!0),u("");try{const e=await pa.getCompaniesByUserId(r.userId);e.ok?s(e.data.data||[]):u("No companies found. Please create a company.")}catch(e){u("Network error. Please try again.")}finally{c(!1)}}})()},[null===r||void 0===r?void 0:r.userId]),(0,t.useEffect)(()=>{(async()=>{if(null!==r&&void 0!==r&&r.userId){g(!0),y("");try{const e=new Zi,t=await e.getActiveUserSubscription(r.userId);t.ok?m(t.data.data):y("No active subscription found.")}catch(e){y("Network error. Please try again.")}finally{g(!1)}}})()},[null===r||void 0===r?void 0:r.userId]),(0,t.useEffect)(()=>{var t,r;"upgrade"===(null===(t=n.state)||void 0===t?void 0:t.action)&&null!==(r=n.state)&&void 0!==r&&r.selectedPlanId&&e(n.pathname,{replace:!0})},[n.state,e,n.pathname]),t.useEffect(()=>{if(!o||0===o.length)return;let e=!0;return(async()=>{const t={};await Promise.all(o.map(async e=>{if(e._id)try{const n=await ja.countChatsByCompanyId(e._id);n.ok&&"number"===typeof n.data.count?t[e._id]=0===n.data.count?"0":n.data.count.toString():t[e._id]="0"}catch{t[e._id]="0"}})),e&&f(t)})(),()=>{e=!1}},[o]);const C=()=>{var e;if(!h)return!0;const t=(null===(e=h.subscriptionPlanId)||void 0===e?void 0:e.companyCount)||0;return o.length>=t},E=()=>{var e;if(!h)return"Active subscription required to create companies";const t=(null===(e=h.subscriptionPlanId)||void 0===e?void 0:e.companyCount)||0;return o.length>=t?`You have reached the maximum number of companies (${t}) for your current plan. Upgrade to create more companies.`:""},T=()=>{var e;if(!h||!h.subscriptionPlanId)return!1;const t=(null===(e=h.subscriptionPlanId.subscriptionPlanName)||void 0===e?void 0:e.toLowerCase())||"",n=h.subscriptionPlanId.price||0;return t.includes("free")||0===n},k=t=>{e(`/upload-knowledge-base/${t}`)},j=()=>{v||P(!1)};return(0,_n.jsx)(Oo,{children:(0,_n.jsxs)(ir,{children:[(0,_n.jsx)(oo,{children:(0,_n.jsxs)(so,{children:[(0,_n.jsxs)(lo,{children:[(0,_n.jsxs)(co,{children:[(()=>{const e=(new Date).getHours();return e<12?"Good morning":e<18?"Good afternoon":"Good evening"})(),", ",i,"! \ud83d\udc4b"]}),(0,_n.jsx)(uo,{children:"Welcome to your Qompany dashboard. Here's what's happening with your account."})]}),(0,_n.jsx)(po,{onClick:()=>e("/create-company"),disabled:C(),title:E(),children:"+ Create Company"})]})}),(0,_n.jsxs)(fo,{children:[(0,_n.jsxs)(ho,{children:[(0,_n.jsx)(mo,{children:"My Companies"}),(0,_n.jsx)(Ka,{children:l?(0,_n.jsx)("div",{children:"Loading companies..."}):d||0===o.length?(0,_n.jsxs)(xo,{children:[(0,_n.jsx)(go,{children:(0,_n.jsxs)("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",children:[(0,_n.jsx)("circle",{cx:"32",cy:"32",r:"32",fill:"#F3F4F6"}),(0,_n.jsx)("path",{d:"M32 16C23.2 16 16 23.2 16 32C16 40.8 23.2 48 32 48C40.8 48 48 40.8 48 32C48 23.2 40.8 16 32 16ZM34 42H30V38H34V42ZM34 34H30V22H34V34Z",fill:"#9CA3AF"})]})}),(0,_n.jsx)(bo,{children:"No Companies Yet"}),(0,_n.jsx)(yo,{children:"Get started by creating a company to upload knowledge base and start chatting with AI."}),(0,_n.jsx)(vo,{onClick:()=>e("/create-company"),disabled:C(),title:E(),children:"+ Create Company"})]}):o.map((t,n)=>(0,_n.jsxs)(Ja,{docPaths:t.docPaths,children:[(0,_n.jsxs)(eo,{children:[(0,_n.jsx)("div",{children:(0,_n.jsx)(to,{children:t.companyName||t.name||"Unnamed Company"})}),(0,_n.jsxs)(No,{children:[(0,_n.jsxs)(Za,{onClick:()=>h?e(`/company-chats/${t._id}`):null,disabled:!h,title:h?"":"Active subscription required to view chats",children:[void 0===p[t._id]?"...":p[t._id]," Questions"]}),t.chatUrl&&"string"===typeof t.docPaths&&""!==t.docPaths.trim()&&(0,_n.jsxs)(Co,{href:t.chatUrl,target:"_blank",rel:"noopener noreferrer",children:[(0,_n.jsx)(Ca,{}),(0,_n.jsxs)(Ro,{children:["Open a chat with your company AI assistant. Ask questions and get instant answers about this company.",(0,_n.jsx)("br",{}),"You can add this on your website, so that your customers can chat with your AI assistant."]})]})]})]}),(0,_n.jsxs)(no,{children:[(0,_n.jsxs)(ro,{children:[(0,_n.jsx)(Ga,{}),t.ownerName||t.owner||i||"N/A"]}),(0,_n.jsxs)(ro,{children:[(0,_n.jsx)(Va,{}),t.country||"N/A"]}),t.websiteUrl&&(0,_n.jsx)(ro,{children:(0,_n.jsx)(Xa,{href:t.websiteUrl.startsWith("http")?t.websiteUrl:`https://${t.websiteUrl}`,target:"_blank",rel:"noopener noreferrer",children:t.websiteUrl.replace(/^https?:\/\//,"")})})]}),(0,_n.jsx)("br",{}),(0,_n.jsxs)(io,{children:["string"===typeof t.docPaths&&""!==t.docPaths.trim()&&(0,_n.jsxs)(ao,{children:[t.docPaths.toLowerCase().endsWith(".pdf")?(0,_n.jsx)(wo,{}):t.docPaths.toLowerCase().endsWith(".doc")||t.docPaths.toLowerCase().endsWith(".docx")?(0,_n.jsx)(Po,{}):null,(0,_n.jsx)(_o,{href:t.docPaths,target:"_blank",rel:"noopener noreferrer",children:t.companyName+" Knowledge Base"}),(0,_n.jsx)(So,{onClick:()=>k(t._id),disabled:!h,title:h?"Change Document":"Active subscription required to change documents",children:(0,_n.jsx)(Ao,{size:18,color:h?"rgb(20, 38, 69)":"#9ca3af"})})]}),null==t.docPaths&&(0,_n.jsx)(qa,{onClick:()=>k(t._id),disabled:!h,title:h?"":"Active subscription required to upload knowledge base",children:"Upload Knowledge Base"})]}),(0,_n.jsxs)(Io,{children:[(0,_n.jsxs)(Za,{onClick:()=>h?e(`/company-chats/${t._id}`):null,disabled:!h,title:h?"":"Active subscription required to view chats",children:[void 0===p[t._id]?"...":p[t._id]," Questions"]}),t.chatUrl&&"string"===typeof t.docPaths&&""!==t.docPaths.trim()&&(0,_n.jsxs)(Co,{href:t.chatUrl,target:"_blank",rel:"noopener noreferrer",children:[(0,_n.jsx)(Ca,{}),(0,_n.jsxs)(Ro,{children:["Open a chat with your company AI assistant. Ask questions and get instant answers about this company.",(0,_n.jsx)("br",{}),"You can add this on your website, so that your customers can chat with your AI assistant."]})]})]})]},t._id||n))})]}),(0,_n.jsxs)(ho,{children:[(0,_n.jsx)(mo,{children:"Account Information"}),(0,_n.jsxs)("div",{style:{marginBottom:"16px"},children:[(0,_n.jsx)("div",{style:{fontSize:"12px",color:"#6b7280",marginBottom:"4px"},children:"Full Name"}),(0,_n.jsx)("div",{style:{fontSize:"14px",fontWeight:"500",color:"#111827"},children:(null===r||void 0===r?void 0:r.fullname)||"Not provided"})]}),(0,_n.jsxs)("div",{style:{marginBottom:"16px"},children:[(0,_n.jsx)("div",{style:{fontSize:"12px",color:"#6b7280",marginBottom:"4px"},children:"Email Address"}),(0,_n.jsx)("div",{style:{fontSize:"14px",fontWeight:"500",color:"#111827"},children:(null===r||void 0===r?void 0:r.email)||"Not provided"})]}),(0,_n.jsxs)("div",{style:{marginBottom:"16px"},children:[(0,_n.jsx)("div",{style:{fontSize:"12px",color:"#6b7280",marginBottom:"4px"},children:"User ID"}),(0,_n.jsx)("div",{style:{fontSize:"12px",fontFamily:"monospace",color:"#6b7280"},children:(null===r||void 0===r?void 0:r.userId)||"Not available"})]}),(0,_n.jsxs)("div",{children:[(0,_n.jsx)("div",{style:{fontSize:"12px",color:"#6b7280",marginBottom:"4px"},children:"Role"}),(0,_n.jsx)("div",{style:{fontSize:"14px",fontWeight:"500",color:"#111827"},children:a.charAt(0).toUpperCase()+a.slice(1)})]}),(0,_n.jsxs)("div",{style:{marginTop:"24px",paddingTop:"16px",borderTop:"1px solid #e5e7eb"},children:[(0,_n.jsx)("div",{style:{fontSize:"12px",color:"#6b7280",marginBottom:"4px"},children:"Subscription Status"}),x?(0,_n.jsx)("div",{style:{fontSize:"14px",color:"#6b7280"},children:"Loading..."}):b?(0,_n.jsx)("div",{style:{fontSize:"14px",color:"#ef4444"},children:b}):h?(0,_n.jsxs)("div",{children:[h.subscriptionPlanId&&(0,_n.jsx)("div",{style:{fontSize:"12px",fontWeight:"500",color:"#111827",marginBottom:"4px"},children:h.subscriptionPlanId.subscriptionPlanName||"N/A"}),h.isCancelled?(0,_n.jsxs)("div",{style:{fontSize:"12px",fontWeight:"500",color:"#dc2626",marginBottom:"4px"},children:["Ends: ",new Date(h.subscriptionEndDate).toLocaleDateString()]}):h.createdAt&&(0,_n.jsxs)("div",{style:{fontSize:"12px",fontWeight:"500",color:"#111827",marginBottom:"4px"},children:["Ends: ",new Date(h.subscriptionEndDate).toLocaleDateString()]})]}):(0,_n.jsx)("div",{style:{fontSize:"14px",color:"#6b7280"},children:"No active subscription"}),(0,_n.jsx)("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"},children:h&&h.isCancelled?(0,_n.jsxs)(ko,{status:"cancelled",children:[(0,_n.jsx)(jo,{children:"\u26a0\ufe0f"}),"Subscription Cancelled"]}):!h||h.isCancelled||T()?(0,_n.jsx)(Eo,{onClick:()=>{e("/upgrade-plan")},disabled:x,children:x?"Loading...":h?(T(),"Upgrade Subscription"):"Get Subscription"}):(0,_n.jsx)(To,{onClick:()=>{h&&null!==r&&void 0!==r&&r.userId&&P(!0)},disabled:v,children:v?"Cancelling...":"Cancel Subscription"})})]})]})]}),(0,_n.jsx)(Wa,{isOpen:w,onClose:j,title:"Cancel Subscription",description:"Are you sure you want to cancel your subscription?",onConfirm:async()=>{_(!0);try{const e=new Zi;(await e.cancelUserSubscription(null===r||void 0===r?void 0:r.userId)).ok?(m(e=>e?{...e,isCancelled:!0}:null),P(!1),S({show:!0,message:"Your subscription has been cancelled successfully. We will send you an email with the details.",type:"success"})):S({show:!0,message:"Failed to cancel subscription. Please try again or contact support.",type:"error"})}catch(e){console.error("Error cancelling subscription:",e),S({show:!0,message:"An error occurred while cancelling your subscription. Please try again.",type:"error"})}finally{_(!1)}},onCancel:j,confirmText:"Yes, Cancel",cancelText:"Keep Subscription",isLoading:v,showCloseButton:!v,children:(0,_n.jsxs)("div",{style:{margin:"16px 0"},children:[(0,_n.jsx)("p",{style:{color:"#ef4444",fontSize:"14px",lineHeight:"1.5",margin:"0 0 12px 0",fontWeight:"500"},children:"\u26a0\ufe0f This action cannot be undone"}),(0,_n.jsx)("p",{style:{color:"#6b7280",fontSize:"14px",lineHeight:"1.5",margin:"0"},children:"You will lose access to premium features at the end of your current billing period."})]})}),(0,_n.jsx)(xi,{message:A.message,type:A.type,isVisible:A.show,onClose:()=>{S(e=>({...e,show:!1}))},autoHideDuration:5e3})]})})},Lo=(pn.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
`,pn.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 24px;
  
  @media (max-width: 640px) {
    padding: 0 16px;
  }
  
  @media (max-width: 768px) {
    padding: 0 20px;
  }
`),Uo=pn.div`
  padding-top: 80px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  margin-left: ${e=>e.isAdmin?"130px":"0"};
  transition: margin-left 0.3s ease;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`,Mo=pn.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`,Do=pn.div`
  display: flex;
  gap: 16px;
  @media (max-width: 700px) {
    flex-direction: column;
    gap: 8px;
  }
`,Yo=pn.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Bo=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  max-width: 600px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
`,Ho=pn.h1`
  font-size: 24px;
  font-weight: 700;
  color: rgb(20 38 69);
  margin-bottom: 8px;
`,Fo=pn.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Qo=pn.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,$o=pn.label`
  font-size: 14px;
  font-weight: 500;
  color: #111;
`,Wo=pn.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111;
  transition: border-color 0.3s ease;
  &::placeholder { color: #9ca3af; }
  &:focus { outline: none; border-color: rgb(8, 129, 255); }
`,Vo=pn.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  &:hover { background-color: rgb(20, 38, 69); }
  &:disabled { background-color: #9ca3af; cursor: not-allowed; }
`,Go=pn.span`
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  font-size: 22px;
  margin-right: 12px;
  color: rgb(20 38 69);
  transition: color 0.2s;
  &:hover {
    color: rgb(8, 129, 255);
  }
`,Ko=["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"],qo=()=>{const e=J(),n=Hn.getUser(),[r,i]=(0,t.useState)({companyName:"",country:"Nigeria",state:"",streetAddress:"",registrationNumber:"",websiteUrl:""}),[a,o]=(0,t.useState)({}),[s,l]=(0,t.useState)(!1),[c,d]=(0,t.useState)(""),[u,p]=(0,t.useState)(!1);(0,t.useEffect)(()=>{document.title="Qompany - Create Company"},[]),(0,t.useEffect)(()=>{Ra("/login",!0)},[]);const f=e=>{const{name:t,value:n}=e.target;i(e=>({...e,[t]:n})),a[t]&&o(e=>({...e,[t]:""})),d("")};return(0,_n.jsx)(Uo,{isAdmin:"admin"===Hn.getUserRole(),children:(0,_n.jsx)(Lo,{children:(0,_n.jsxs)(Bo,{children:[(0,_n.jsxs)("div",{style:{display:"flex",alignItems:"center",marginBottom:8},children:[(0,_n.jsx)(Go,{onClick:()=>e("/dashboard"),title:"Back to dashboard",children:"\u2190"}),(0,_n.jsx)(Ho,{style:{marginBottom:0},children:"Create Company"})]}),(0,_n.jsx)("br",{}),(0,_n.jsx)(xi,{isVisible:!!c,message:c,type:"error",onClose:()=>d("")}),(0,_n.jsx)(xi,{isVisible:!!u,message:"Company created successfully! Redirecting...",type:"success",onClose:()=>p(!1)}),(0,_n.jsxs)(Fo,{onSubmit:async t=>{if(t.preventDefault(),d(""),p(!1),(()=>{const e={};return r.companyName.trim()||(e.companyName="Company name is required"),r.country||(e.country="Country is required"),r.state||(e.state="State is required"),r.streetAddress.trim()||(e.streetAddress="Street address is required"),r.registrationNumber.trim()||(e.registrationNumber="Registration number is required"),r.websiteUrl.trim()||(e.websiteUrl="Website URL is required"),o(e),0===Object.keys(e).length})()){l(!0);try{const{ok:t,data:i}=await pa.createCompany({userId:n.userId,...r});t?(p(!0),setTimeout(()=>{e(`/upload-knowledge-base/${i.data._id}`)},2e3)):d(i.message||"Failed to create company.")}catch(i){d("Network error. Please try again.")}finally{l(!1)}}},children:[(0,_n.jsxs)(Qo,{children:[(0,_n.jsx)($o,{htmlFor:"companyName",children:"Company Name"}),(0,_n.jsx)(Wo,{id:"companyName",name:"companyName",value:r.companyName,onChange:f,placeholder:"Enter company name",disabled:s}),a.companyName&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:a.companyName})]}),(0,_n.jsxs)(Mo,{children:[(0,_n.jsxs)(Qo,{children:[(0,_n.jsx)($o,{htmlFor:"registrationNumber",children:"Registration Number"}),(0,_n.jsx)(Wo,{id:"registrationNumber",name:"registrationNumber",value:r.registrationNumber,onChange:f,placeholder:"Enter registration number",disabled:s}),a.registrationNumber&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:a.registrationNumber})]}),(0,_n.jsxs)(Qo,{children:[(0,_n.jsx)($o,{htmlFor:"websiteUrl",children:"Website URL"}),(0,_n.jsx)(Wo,{id:"websiteUrl",name:"websiteUrl",value:r.websiteUrl,onChange:f,placeholder:"Enter website URL",disabled:s}),a.websiteUrl&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:a.websiteUrl})]})]}),(0,_n.jsxs)(Qo,{children:[(0,_n.jsx)($o,{htmlFor:"streetAddress",children:"Street Address"}),(0,_n.jsx)(Wo,{id:"streetAddress",name:"streetAddress",value:r.streetAddress,onChange:f,placeholder:"Enter street address",disabled:s}),a.streetAddress&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:a.streetAddress})]}),(0,_n.jsxs)(Do,{children:[(0,_n.jsxs)(Yo,{children:[(0,_n.jsx)($o,{htmlFor:"country",children:"Country"}),(0,_n.jsx)(Wo,{id:"country",name:"country",value:"Nigeria",disabled:!0})]}),(0,_n.jsxs)(Yo,{children:[(0,_n.jsx)($o,{htmlFor:"state",children:"State"}),(0,_n.jsxs)("select",{id:"state",name:"state",value:r.state,onChange:e=>{i(t=>({...t,state:e.target.value})),a.state&&o(e=>({...e,state:""}))},disabled:s,style:{height:"48px",borderRadius:"8px",border:"1px solid #e5e7eb",fontSize:"14px",padding:"12px 16px",color:"#111"},children:[(0,_n.jsx)("option",{value:"",children:"Select state..."}),Ko.map(e=>(0,_n.jsx)("option",{value:e,children:e},e))]}),a.state&&(0,_n.jsx)("span",{style:{color:"red",fontSize:"12px"},children:a.state})]})]}),(0,_n.jsx)("br",{}),(0,_n.jsx)(Vo,{type:"submit",disabled:s,children:s?"Creating company...":"Create Company"})]})]})})})},Xo=e=>(0,_n.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:e.size||24,height:e.size||24,...e,children:[(0,_n.jsx)("circle",{cx:"12",cy:"12",r:"10",stroke:e.color||"#999",strokeWidth:"2",fill:"none"}),(0,_n.jsx)("path",{d:"M12 8v8M8 12h8",stroke:e.color||"#999",strokeWidth:"2",strokeLinecap:"round"})]}),Jo=e=>(0,_n.jsx)("svg",{viewBox:"0 0 20 20",fill:"none",width:e.size||20,height:e.size||20,...e,children:(0,_n.jsx)("path",{d:"M7 13.5V7.75A2.75 2.75 0 0 1 9.75 5h0A2.75 2.75 0 0 1 12.5 7.75v6.5A4.75 4.75 0 0 1 7.75 19h0A4.75 4.75 0 0 1 3 14.25v-7.5A6.75 6.75 0 0 1 9.75 0h0A6.75 6.75 0 0 1 16.5 6.75V15",stroke:e.color||"#FF5722",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),Zo=e=>(0,_n.jsxs)("svg",{viewBox:"0 0 20 20",fill:"none",width:e.size||18,height:e.size||18,...e,children:[(0,_n.jsx)("rect",{x:"5",y:"7",width:"10",height:"8",rx:"2",stroke:e.color||"#888",strokeWidth:"1.5"}),(0,_n.jsx)("path",{d:"M3 7h14M8 10v3M12 10v3M7 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",stroke:e.color||"#888",strokeWidth:"1.5",strokeLinecap:"round"})]}),es=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  max-width: 600px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 8px;
    margin-bottom: 16px;
    max-width: 100%;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
    margin-bottom: 12px;
    border-radius: 6px;
  }
  
  @media (max-width: 320px) {
    padding: 12px;
    margin-bottom: 8px;
  }
`,ts=pn.h1`
  font-size: 18px;
  font-weight: 700;
  color: rgb(20 38 69);
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 16px;
  }
  
  @media (max-width: 480px) {
    font-size: 15px;
  }
`,ns=pn.p`
  font-size: 13px;
  color: #6B7280;
  margin-bottom: 18px;
  line-height: 1.6;
  padding-left: 18px;
  
  ul {
    margin: 0;
    padding-left: 18px;
  }
  
  li {
    margin-bottom: 6px;
  }
  
  @media (max-width: 768px) {
    font-size: 12px;
    padding-left: 12px;
    margin-bottom: 16px;
    
    ul {
      padding-left: 12px;
    }
  }
  
  @media (max-width: 480px) {
    font-size: 11px;
    padding-left: 8px;
    margin-bottom: 12px;
    
    ul {
      padding-left: 8px;
    }
    
    li {
      margin-bottom: 4px;
    }
  }
`,rs=pn.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  @media (max-width: 768px) {
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`,is=pn.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  min-height: 44px; /* Ensure touch-friendly minimum size */
  width: 100%;
  
  &:hover { 
    background-color: rgb(20, 38, 69); 
  }
  
  &:disabled { 
    background-color: #9ca3af; 
    cursor: not-allowed; 
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    height: 40px;
    font-size: 12px;
  }
  
  @media (max-width: 320px) {
    height: 38px;
    font-size: 11px;
  }
`,as=(pn.div`
  padding: 24px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #E0E0E0;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  max-width: 700px;
  width: 100%;
  font-family: 'Inter', sans-serif;
  
  @media (max-width: 768px) {
    padding: 16px;
    border-radius: 8px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
  }
`,pn.div`
  height: 150px;
  border: 2px dashed #D0D0D0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #888888;
  font-size: 14px;
  cursor: pointer;
  background: #fff;
  transition: border-color 0.2s;
  padding: 16px;
  width: 100%;
  box-sizing: border-box;
  
  &:hover {
    border-color: #FF5722;
    color: #FF5722;
  }
  
  @media (max-width: 768px) {
    height: 120px;
    font-size: 13px;
    padding: 12px;
    min-height: 120px;
  }
  
  @media (max-width: 480px) {
    height: 100px;
    font-size: 12px;
    padding: 8px;
    min-height: 100px;
    
    /* Make text more readable on small screens */
    > div:first-child {
      font-weight: 500;
    }
  }
  
  @media (max-width: 320px) {
    height: 90px;
    font-size: 11px;
    padding: 6px;
    min-height: 90px;
    
    > div {
      line-height: 1.3;
    }
  }
`),os=pn.div`
  margin-top: 16px;
  border: 1px solid #EFEFEF;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  background: #FAFAFA;
  
  @media (max-width: 768px) {
    margin-top: 12px;
    padding: 12px;
    align-items: flex-start;
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    margin-top: 8px;
    padding: 10px;
    gap: 8px;
  }
`,ss=pn.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 8px;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
  }
  
  @media (max-width: 480px) {
    gap: 6px;
  }
`,ls=pn.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  @media (max-width: 768px) {
    gap: 8px;
  }
  
  @media (max-width: 480px) {
    gap: 6px;
  }
`,cs=pn.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding-left: 28px; /* Align with icon + gap */
  }
  
  @media (max-width: 480px) {
    padding-left: 26px; /* Adjust for smaller icon */
    gap: 6px;
  }
`,ds=pn.span`
  color: #333;
  font-size: 15px;
  font-family: 'Inter', sans-serif;
  word-break: break-word;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 13px;
  }
`,us=pn.span`
  color: #888;
  font-size: 13px;
  
  @media (max-width: 768px) {
    font-size: 12px;
  }
  
  @media (max-width: 480px) {
    font-size: 11px;
  }
`,ps=pn.button`
  background: none;
  border: none;
  color: #888;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 12px;
  min-height: 44px; /* Touch-friendly */
  padding: 8px;
  border-radius: 4px;
  
  &:hover {
    color: #FF5722;
    background-color: rgba(255, 87, 34, 0.1);
  }
  
  @media (max-width: 768px) {
    margin-left: 8px;
    align-self: flex-end;
    min-height: 40px;
    padding: 6px;
  }
  
  @media (max-width: 480px) {
    margin-left: 0;
    align-self: flex-start;
    min-height: 36px;
    padding: 4px;
    font-size: 14px;
  }
`,fs=pn.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    max-width: 100%;
  }
  
  @media (max-width: 640px) {
    padding: 0 16px;
  }
  
  @media (max-width: 480px) {
    padding: 0 12px;
  }
  
  @media (max-width: 320px) {
    padding: 0 8px;
  }
`,hs=pn.div`
  padding-top: 80px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  margin-left: ${e=>e.isAdmin?"130px":"0"};
  transition: margin-left 0.3s ease;
  overflow-x: hidden; /* Prevent horizontal scroll */
  
  @media (max-width: 1024px) {
    margin-left: 0;
    padding-top: 70px;
  }
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding-top: 60px;
  }
  
  @media (max-width: 480px) {
    padding-top: 50px;
  }
  
  @media (max-width: 320px) {
    padding-top: 40px;
  }
`,ms=()=>{const{companyId:e}=Z(),n=J(),[r,i]=(0,t.useState)(null),[a,o]=(0,t.useState)(!1),[s,l]=(0,t.useState)(""),[c,d]=(0,t.useState)(!1),[u,p]=(0,t.useState)(null),[f,h]=(0,t.useState)(!0),[m,x]=(0,t.useState)(7);(0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,t.useEffect)(()=>{(async()=>{const e=Hn.getUser();if(null!==e&&void 0!==e&&e.userId)try{const n=new Zi,r=await n.getActiveUserSubscription(e.userId);if(r.ok&&r.data.data){var t;const e=r.data.data;p(e);const n=(null===(t=e.subscriptionPlanId)||void 0===t?void 0:t.maxDocSize)||7;x(n)}}catch(n){console.error("Error fetching user subscription:",n)}finally{h(!1)}else h(!1)})()},[]);const g=e=>{const t=e.target.files[0];t&&"application/pdf"!==t.type?(l("Only PDF files are allowed."),i(null)):t&&t.size>1024*m*1024?(l(`File size must be less than ${m} MB.`),i(null)):(l(""),i(t))};return(0,_n.jsx)(hs,{isAdmin:"admin"===Hn.getUserRole(),children:(0,_n.jsx)(fs,{children:(0,_n.jsxs)(es,{children:[(0,_n.jsx)(ts,{children:"Upload Company Knowledge Base"}),(0,_n.jsx)(ns,{as:"div",children:(0,_n.jsxs)("ul",{children:[(0,_n.jsx)("li",{children:"Upload your company's knowledge base documents (PDF, DOC, or DOCX)."}),(0,_n.jsx)("li",{children:"This helps our system understand your business and provide smarter answers."}),(0,_n.jsx)("li",{children:"The more relevant information you provide, the more value you'll get from our platform."})]})}),(0,_n.jsx)("br",{}),(0,_n.jsx)(xi,{isVisible:!!s,message:s,type:"error",onClose:()=>l("")}),(0,_n.jsx)(xi,{isVisible:!!c,message:"Document uploaded successfully! Redirecting...",type:"success",onClose:()=>d(!1)}),(0,_n.jsxs)(rs,{onSubmit:async t=>{if(t.preventDefault(),l(""),d(!1),r){o(!0);try{const t=await pa.uploadKnowledgeBase(e,r);if(t.ok)d(!0),setTimeout(()=>n("/dashboard"));else{const e=await t.json();l(e.message||"Failed to upload document.")}}catch(i){l("Network error. Please try again.")}finally{o(!1)}}else l("Please select a file to upload.")},style:{gap:0},children:[(0,_n.jsxs)(as,{onClick:()=>!a&&document.getElementById("file-upload-input").click(),onDrop:e=>{if(e.preventDefault(),a)return;const t=e.dataTransfer.files[0];t&&g({target:{files:[t]}})},onDragOver:e=>e.preventDefault(),style:{marginBottom:r?0:24},children:[(0,_n.jsx)(Xo,{style:{fontSize:24,color:"#999",marginBottom:8}}),(0,_n.jsx)("div",{children:"Drag & drop or click to choose files"}),(0,_n.jsx)("div",{style:{color:"#bbb",fontSize:13,marginTop:4},children:f?"Loading...":`Max file size: ${m} MB`}),(0,_n.jsx)("input",{id:"file-upload-input",type:"file",accept:".pdf,application/pdf",style:{display:"none"},onChange:g,disabled:a})]}),r&&(0,_n.jsx)(_n.Fragment,{children:(0,_n.jsxs)(os,{children:[(0,_n.jsxs)(ss,{children:[(0,_n.jsxs)(ls,{children:[(0,_n.jsx)(Jo,{style:{color:"#FF5722",fontSize:20}}),(0,_n.jsx)(ds,{children:r.name})]}),(0,_n.jsxs)(cs,{children:[(0,_n.jsx)(us,{children:r.type.replace("application/",".")}),(0,_n.jsxs)(us,{children:[(r.size/1024/1024).toFixed(2)," MB"]})]})]}),(0,_n.jsx)(ps,{type:"button",onClick:()=>i(null),title:"Remove file",children:(0,_n.jsx)(Zo,{style:{fontSize:18}})})]})}),(0,_n.jsx)(is,{type:"submit",disabled:a||!r,style:{marginTop:24},children:a?"Uploading...":"Upload"})]})]})})})},xs=["What does this company do?","Can you explain your pricing plans?","What are your core values?","How can I contact support?","Where are you located?","What is your refund policy?","Who is on your leadership team?","How do I get started?","What industries do you serve?","How secure is my data?","Can I integrate with other tools?","What makes your AI unique?","How do I reset my password?","What is your privacy policy?","How do I schedule a demo?","What languages do you support?","How do I update my company info?","What is your uptime guarantee?","How do I delete my account?","What is your cancellation policy?","How do I invite team members?","Can I export my data?","What is your onboarding process?","How do I contact sales?","What is your mission statement?","How do I access analytics?","What support options are available?","How do I change my subscription?","What is your roadmap?","How do I report a bug?","What is your refund process?"];const gs=pn.div`
  background: #fff;
  min-height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
`,bs=pn.div`
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
`,ys=pn.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  background: #fff;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px 18px 32px;
  box-sizing: border-box;
  @media (max-width: 600px) {
    padding: 10px 10px 10px 10px;
  }
`,vs=pn.div`
  font-size: 1.5rem;
  font-weight: 600;
  color:rgb(8, 129, 255);
  letter-spacing: 0.01em;
  @media (max-width: 600px) {
    font-size: 1.2rem;
  }
`,_s=pn.div`
  background: #fff;
  border-radius: 16px;
  border: 1px solid rgb(211, 211, 211);
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  transition: bottom 0.3s;
  ${e=>{let{atBase:t}=e;return t&&"\n    position: fixed;\n    left: 50%;\n    bottom: 50px;\n    transform: translateX(-50%);\n    margin: 0 auto;\n    border-radius: 16px;\n    z-index: 101;\n    border: 1px solid rgb(173, 173, 173);\n    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);\n  "}}
`,ws=pn.div`
  width: 100%;
  position: relative;
  border-radius: 12px;
  background: #fff;
  padding: 0 12px;
  display: flex;
  flex-direction: column;
`,Ps=pn.textarea`
  width: 100%;
  border: none;
  outline: none;
  font-size: 14px;
  font-family: 'Inter', sans-serif;
  color: #1A1A1A;
  background: transparent;
  padding: 14px 0 48px 0;
  resize: none;
  line-height: 1.5;
  overflow: hidden;
  box-sizing: border-box;
  &::placeholder {
    color: #7A7A7A;
  }
`,As=pn.div`
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0 auto 16px auto;
  padding: 0 0 8px 0;
  position: relative;
  min-height: 120px;
  ${e=>{let{atBase:t}=e;return t&&"\n    position: fixed;\n    top: 64px; /* header height */\n    left: 0;\n    right: 0;\n    margin: 0 auto;\n    max-width: 800px;\n    z-index: 100;\n    pointer-events: auto;\n    bottom: 140px; /* height of SearchCard + larger gap */\n    max-height: calc(100vh - 64px - 140px);\n    overflow-y: auto;\n    padding-bottom: 5%;\n    padding-top: 2%;\n  "}}
`,Ss=pn.div`
  display: flex;
  justify-content: ${e=>{let{isUser:t}=e;return t?"flex-end":"flex-start"}};
  margin-top: ${e=>{let{isResponseGap:t}=e;return t?"20px":"0"}};
`,Cs=pn.div`
  width: ${e=>{let{isUser:t}=e;return t?"70%":"100%"}};
  padding: 12px 18px;
  border-radius: 18px;
  line-height: 30px;
  font-size: 13px;
  background: ${e=>{let{isUser:t}=e;return t?"#f1f7ff":"transparent"}};
  border: ${e=>{let{isUser:t}=e;return t?"1.5px solid whitesmoke":"none"}};
  color: #222;
  margin-bottom: 2px;
  word-break: break-word;
`,Es=pn.button`
  position: absolute;
  right: 20px;
  bottom: 8px;
  background: rgb(8, 129, 255);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  margin-left: 8px;
  &:hover {
    background: rgb(20, 38, 69);
  }
`,Ts=pn.footer`
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #9A9A9A;
  margin-top: 32px;
`,ks=pn.div`
  font-size: 14px;
  color: #9A9A9A;
  a {
    color: rgb(8, 129, 255);
    text-decoration: none;
    font-weight: 600;
  }
  @media (max-width: 600px) {
    font-size: 12px;
  }
`,js=pn.footer`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  text-align: center;
  font-size: 12px;
  color: #9A9A9A;
  background: #fff;
  padding: 12px 0 12px 0;
  z-index: 300;
`,Rs=pn.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin: 16px 0 0 0;
`,Ns=pn.button`
  background: #F0F0F0;
  color: #1A1A1A;
  border: none;
  border-radius: 999px;
  padding: 7px 18px;
  font-size: 14px;
  font-family: 'Inter', sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: rgb(8, 129, 255);
    color: #fff;
  }
`,Is=pn.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
`,Os=pn.img`
  width: 16px;
  height: 16px;
  border-radius: 10px;
  border: 1px solid rgb(8, 129, 255);
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
`,zs=pn.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #888;
  font-size: 13px;
  margin-bottom: 2px;
  padding: 12px 18px;
  border-radius: 18px;
`,Ls=un`
  0% { opacity: 0.2; }
  20% { opacity: 1; }
  100% { opacity: 0.2; }
`,Us=pn.span`
  display: inline-block;
  margin-left: 6px;
  span {
    display: inline-block;
    font-size: 1rem;
    font-weight: 600;
    margin-right: 2px;
    line-height: 1;
    color: #222;
    animation: ${Ls} 1.2s infinite;
  }
  span:nth-child(2) { animation-delay: 0.2s; }
  span:nth-child(3) { animation-delay: 0.4s; }
`,Ms=pn.span`
  display: inline-flex;
  align-items: center;
  margin-left: 10px;
  color: #888;
  cursor: pointer;
  font-size: 1.1em;
  transition: color 0.2s;
  &:hover {
    color: rgb(8, 129, 255);
  }
`,Ds=pn.span`
  margin-left: 8px;
  color: #1A1A1A;
  font-size: 12px;
  background: #f5f5f5;
  border-radius: 6px;
  padding: 2px 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
`,Ys=pn.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 6px;
`;function Bs(e){let{text:n,animate:r,rich:i}=e;const[a,o]=(0,t.useState)(r?"":n),s=(0,t.useRef)(0),l=(0,t.useRef)(null);return(0,t.useEffect)(()=>{if(!r)return void o(n);o(""),s.current=0;let e=!1;return function t(){e||(o(n.slice(0,s.current+1)),s.current<n.length-1&&(s.current+=1,setTimeout(t,8)))}(),()=>{e=!0}},[n,r]),(0,t.useEffect)(()=>{r&&l.current&&l.current.scrollIntoView({behavior:"smooth"})},[a,r]),i?(0,_n.jsx)("span",{dangerouslySetInnerHTML:{__html:a},ref:l}):(0,_n.jsxs)("span",{children:[a,(0,_n.jsx)("span",{ref:l})]})}function Hs(e){let{text:n,isTypewriter:r,animate:i,timestamp:a}=e;const[o,s]=(0,t.useState)(!1),[l,c]=(0,t.useState)(!1);function d(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="absolute",t.style.left="-9999px",document.body.appendChild(t),t.select(),document.execCommand("copy"),document.body.removeChild(t),s(!0),setTimeout(()=>s(!1),1200)}catch(t){alert("Copy not supported in this browser.")}}return(0,_n.jsxs)(_n.Fragment,{children:[r?(0,_n.jsx)(Bs,{text:n,animate:i,rich:!0}):(0,_n.jsx)("span",{dangerouslySetInnerHTML:{__html:n}}),(0,_n.jsxs)(Ys,{children:[(0,_n.jsx)(Ms,{title:"Copy response",onClick:()=>{const e=function(e){const t=document.createElement("div");return t.innerHTML=e,t.textContent||t.innerText||""}(n);navigator.clipboard&&"function"===typeof navigator.clipboard.writeText?navigator.clipboard.writeText(e).then(()=>{s(!0),setTimeout(()=>s(!1),1200)}).catch(()=>{d(e)}):d(e)},children:(0,_n.jsx)(Ta,{})}),o&&(0,_n.jsx)(Ds,{children:"Copied!"})]})]})}function Fs(e){return e?e.replace(/(?:\r\n|\r|\n)/g,"<br/>"):""}const Qs=()=>{const[e,n]=(0,t.useState)(""),r=(0,t.useRef)(null),[i,a]=(0,t.useState)(""),[o,s]=(0,t.useState)(""),[l,c]=(0,t.useState)(!0),[d,u]=(0,t.useState)([]),p=(0,t.useRef)(null),f=(0,t.useRef)(null),h=(0,t.useRef)(null);(0,t.useEffect)(()=>{(async()=>{const e=window.location.hostname;let t="";const n=e.split(".");if(e.startsWith("www.")?n.length>2&&(t=n[1]):n.length>1&&"localhost"!==e&&"127.0.0.1"!==e&&(t=n[0]),t)try{const e=await pa.getCompanyBySlug(t);e.ok&&e.data?(a(e.data.data.companyName||""),s(e.data.data._id||"")):a("")}catch{a("")}})()},[]),(0,t.useEffect)(()=>{r.current=function(){if(window.crypto&&window.crypto.randomUUID)return window.crypto.randomUUID();return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"===e?t:3&t|8).toString(16)})}()},[]);const m=t.useMemo(()=>function(e,t){const n=[],r=new Set;for(;n.length<t&&r.size<e.length;){const t=Math.floor(Math.random()*e.length);r.has(t)||(r.add(t),n.push(e[t]))}return n}(xs,5),[]),[x,g]=(0,t.useState)(!1),b=async t=>{t.preventDefault();const i=e.trim();if(i.length>0){c(!1),u(e=>[...e,{text:i,isUser:!0}]),n(""),g(!0);try{const e=r.current,t=await ja.createChat({companyId:o,sessionId:e,chatMessage:i});g(!1);let n="Sorry, no response.";t.ok&&t.data&&t.data.data&&"string"===typeof t.data.data?n=t.data.data:t.ok&&t.data&&t.data.data&&t.data.data.response?n=t.data.data.response:t.data&&t.data.message&&(n=t.data.message),u(e=>[...e,{text:Fs(n),isUser:!1,timestamp:(new Date).toISOString()}])}catch(a){g(!1),u(e=>[...e,{text:"Sorry, there was an error getting a response.",isUser:!1}])}}};return t.useEffect(()=>{h.current&&(h.current.style.height="auto",h.current.style.height=h.current.scrollHeight+"px")},[e]),(0,t.useEffect)(()=>{!l&&f.current&&f.current.scrollIntoView({behavior:"smooth"})},[d,l]),(0,t.useEffect)(()=>{const e=document.body.style.background;return document.body.style.background="#fff",()=>{document.body.style.background=e}},[]),(0,t.useEffect)(()=>{const e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}},[]),(0,_n.jsxs)(gs,{children:[(0,_n.jsxs)(ys,{children:[(0,_n.jsx)(vs,{children:i}),!l&&(0,_n.jsxs)(ks,{children:["Powered by ",(0,_n.jsx)("a",{href:"https://qompany.ai",target:"_blank",rel:"noopener noreferrer",children:"Qompany"})]})]}),(0,_n.jsxs)(bs,{children:[!l&&(0,_n.jsxs)(As,{id:"chat-area",atBase:!0,ref:p,children:[d.map((e,t)=>{const n=!e.isUser&&t>0&&d[t-1].isUser;if(!e.isUser){const r=t===d.length-1&&!x;return(0,_n.jsxs)(Is,{style:{marginTop:n?20:0},children:[(0,_n.jsx)(Os,{src:"/favicon.png",alt:"AI"}),(0,_n.jsx)(Cs,{isUser:!1,children:(0,_n.jsx)(Hs,{text:e.text,isTypewriter:r,animate:r,timestamp:e.timestamp})})]},t)}return(0,_n.jsx)(Ss,{isUser:e.isUser,isResponseGap:n,children:(0,_n.jsx)(Cs,{isUser:e.isUser,children:e.text})},t)}),x&&(0,_n.jsxs)(Is,{children:[(0,_n.jsx)(Os,{src:"/favicon.png",alt:"AI"}),(0,_n.jsxs)(zs,{children:["Thinking",(0,_n.jsxs)(Us,{children:[(0,_n.jsx)("span",{children:"."}),(0,_n.jsx)("span",{children:"."}),(0,_n.jsx)("span",{children:"."})]})]})]}),(0,_n.jsx)("div",{ref:f})]}),(0,_n.jsx)(_s,{atBase:!l,style:{minHeight:h.current?h.current.scrollHeight+40:void 0},children:(0,_n.jsx)("form",{style:{width:"100%"},onSubmit:b,children:(0,_n.jsxs)(ws,{children:[(0,_n.jsx)(Ps,{ref:h,placeholder:"Ask a question...",autoFocus:!0,rows:1,value:e,onChange:e=>{n(e.target.value),h.current&&(h.current.style.height="auto",h.current.style.height=h.current.scrollHeight+"px"),0===e.target.value.length&&c(!0)},maxLength:1e3,onKeyDown:e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),b(e))}}),(0,_n.jsxs)("div",{style:{width:"100%",textAlign:"left",fontSize:"12px",color:e.length>=1e3?"red":"#888",marginTop:"2px",marginBottom:"-12px",paddingRight:"8px"},children:[e.length,"/1000"]}),(0,_n.jsx)(Es,{"aria-label":"Send",type:"submit",children:(0,_n.jsx)(Ea,{})})]})})}),l&&(0,_n.jsx)(Rs,{children:m.map((e,t)=>(0,_n.jsx)(Ns,{onClick:()=>{return t=e,n(""),setTimeout(()=>n(t),0),void(h.current&&h.current.focus());var t},children:e},t))})]}),l&&(0,_n.jsxs)(Ts,{children:["Powered by ",(0,_n.jsx)("a",{href:"https://qompany.ai",target:"_blank",rel:"noopener noreferrer",style:{color:"rgb(8, 129, 255)",textDecoration:"none"},children:"Qompany."}),"  T&C applies."]}),!l&&(0,_n.jsxs)(js,{children:[(0,_n.jsx)("b",{style:{color:"rgb(8, 129, 255)"},children:i})," knowledge. Mistakes might happen in our response."]})]})},$s=pn.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 24px;
  
  @media (max-width: 640px) {
    padding: 0 16px;
  }
  
  @media (max-width: 768px) {
    padding: 0 20px;
  }
`,Ws=pn.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  margin-left: ${e=>e.isAdmin?"130px":"0"};
  transition: margin-left 0.3s ease;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`,Vs=pn.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
`,Gs=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 8px;
  }
`,Ks=pn.div`
  flex: 1;
`,qs=pn.h2`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`,Xs=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
`,Js=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
  }
`,Zs=pn.div`
  background: rgb(20, 38, 69);
  color: lightgray;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #e9ecef;
  font-size: 15px;
  min-width: fit-content;
  
  @media (max-width: 768px) {
    font-size: 14px;
    padding: 6px 10px;
  }
  
  @media (max-width: 480px) {
    font-size: 13px;
    padding: 5px 8px;
  }
`,el=pn.div`
  font-size: 16px;
  font-weight: 600;
  color: rgb(50, 51, 52);
  letter-spacing: 0.2px;
  white-space: nowrap;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
  }
`,tl=pn.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 24px;
  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
  }
`,nl=pn.div`
  grid-column: 1/-1;
  text-align: center;
  color: #888;
  font-size: 17px;
  padding: 32px;
  background: #f8fafc;
  border-radius: 20px;
`,rl=pn.div`
  padding: 24px;
  border-radius: 20px;
  border: 1px solid rgb(141, 195, 253);
  background: #fff;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  font-family: 'Satoshi', sans-serif;
  display: flex;
  flex-direction: column;
  min-height: 220px;
  justify-content: space-between;
  &:hover {
    cursor: pointer;
    box-shadow: 0 8px 32px rgba(8, 129, 255, 0.18), 0 2px 12px rgba(0,0,0,0.07);
    transform: translateY(-8px) scale(1.035);
  }
`,il=pn.div`
  font-size: 12px;
  font-weight: 600;
  color: #0881ff;
  letter-spacing: 1px;
  text-transform: uppercase;
  opacity: 0.6;
  margin-bottom: 10px;
`,al=pn.div`
  font-size: 14px;
  color: #222;
`,ol=pn.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,sl=pn.div`
  font-size: 12px;
  opacity: 0.7;
`,ll=pn.div`
  font-size: 14px;
`,cl=pn.button`
  background-color:rgb(20, 38, 69);;
  color: #fff;
  border: none;
  border-radius: 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  cursor: pointer;
`,dl=pn.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 32px;
  gap: 12px;
`,ul=pn.button`
  padding: 8px 24px;
  border-radius: 24px;
  border: none;
  background: #0881ff;
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  box-shadow: 0 2px 8px rgba(8, 129, 255, 0.08);
  transition: background 0.2s, box-shadow 0.2s, color 0.2s;
  margin: 0 4px;
  outline: none;
  &:hover:not(:disabled) {
    background: #005ecb;
    color: #fff;
    box-shadow: 0 4px 16px rgba(8, 129, 255, 0.15);
    cursor: pointer;
  }
  &:disabled {
    background: #e5e7eb;
    color: #aaa;
    cursor: not-allowed;
    box-shadow: none;
  }
`,pl=pn.nav`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
`,fl=pn(ke)`
  color: #2563eb;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`,hl=pn.span`
  margin: 0 4px;
  color: #9ca3af;
`,ml=pn.span`
  color: #111827;
  font-weight: 500;
`,xl=()=>(0,_n.jsxs)(pl,{"aria-label":"breadcrumb",children:[(0,_n.jsx)(fl,{to:"/dashboard",children:"Dashboard"}),(0,_n.jsx)(hl,{children:">"}),(0,_n.jsx)(ml,{children:"Company Questions"})]}),gl=e=>{let{companyName:t}=e;return(0,_n.jsx)(Vs,{children:(0,_n.jsxs)(Gs,{children:[(0,_n.jsxs)(Ks,{children:[(0,_n.jsx)(qs,{children:t?`${t} Questions`:"Loading..."}),(0,_n.jsx)(Xs,{children:"See what users are asking about your company. Questions are ordered by latest."})]}),(0,_n.jsx)(xl,{})]})})},bl=["#F8FAFC","#FDF6F0","#F0F7FD","#F6F8F0"],yl=pn.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
  align-items: center;
  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 10px;
    justify-items: stretch;
  }
`,vl=pn.button`
  padding: 7px 18px;
  border-radius: 20px;
  border: none;
  background: ${e=>{let{active:t}=e;return t?"#0881ff":"#f3f4f6"}};
  color: ${e=>{let{active:t}=e;return t?"#fff":"#222"}};
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
  &:hover {
    background: #005ecb;
    color: #fff;
  }
`,_l=pn.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8, 129, 255, 0.07);
  padding: 24px 20px 18px 20px;
  margin-bottom: 32px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,wl=pn.div`
  font-size: 16px;
  font-weight: 700;
  color: #222;
  margin-bottom: 14px;
`,Pl=pn.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  margin-bottom: 14px;
`,Al=pn.span`
  margin-left: 8px;
  font-size: 16px;
  transition: transform 0.2s;
  display: flex;
  align-items: center;
  ${e=>{let{open:t}=e;return t?"transform: rotate(0deg);":"transform: rotate(-90deg);"}}
`,Sl=pn.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.25);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`,Cl=pn.div`
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(8, 129, 255, 0.18), 0 2px 12px rgba(0,0,0,0.07);
  padding: 36px 32px 28px 32px;
  min-width: 320px;
  width: 70%;
  max-width: 95vw;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  display: grid;
  grid-template-columns: 70% 30%;
  gap: 40px;
  @media (max-width: 600px) {
    width: 98vw;
    min-width: 0;
    padding: 20px 8px 16px 8px;
    display: block;
    grid-template-columns: none;
    gap: 0;
  }
`,El=pn.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 22px;
  color: #888;
  cursor: pointer;
  &:hover { color: #111; }
`,Tl=pn.h3`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 18px;
`,kl=pn.div`
  margin-bottom: 12px;
`,jl=pn.div`
  font-size: 14px;
  color: #2563eb;
  margin-bottom: 2px;
`,Rl=pn.div`
  font-size: 15px;
  color: #222;
  word-break: break-word;
  margin-bottom: 10px;
  line-height: 2;
`,Nl=pn.input`
  padding: 7px 12px;
  border-radius: 8px;
  border: 1.5px solid #e5e7eb;
  background: #f8fafc;
  font-size: 14px;
  color: #222;
  outline: none;
  margin: 0 4px;
  transition: border 0.18s, box-shadow 0.18s;
  &:focus {
    border: 1.5px solid #0881ff;
    box-shadow: 0 0 0 2px rgba(8, 129, 255, 0.08);
  }
`,Il=e=>{let{chat:t,idx:n,onClick:r}=e,i=null;if(t.sentAt&&t.receivedAt){const e=new Date(t.sentAt).getTime(),n=new Date(t.receivedAt).getTime()-e;!isNaN(n)&&n>=0&&(i=n<1e3?`${n} ms`:`${(n/1e3).toFixed(2)} s`)}const a=bl[n%bl.length];return(0,_n.jsxs)(rl,{style:{background:a},onClick:()=>r(t),children:[(0,_n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8},children:[(0,_n.jsx)(il,{children:"QUESTION"}),i&&(0,_n.jsx)("div",{style:{fontSize:"12px",color:"#0881ff",minWidth:80,textAlign:"right"},children:i})]}),(0,_n.jsx)(al,{children:t.chatMessage}),(0,_n.jsxs)(ol,{children:[(0,_n.jsxs)("div",{children:[(0,_n.jsx)(sl,{children:"Time"}),(0,_n.jsx)(ll,{children:t.createdAt?new Date(t.createdAt).toLocaleString():"N/A"})]}),(0,_n.jsx)(cl,{title:"View details",tabIndex:-1,type:"button",children:(0,_n.jsx)("svg",{width:"18",height:"18",fill:"none",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",children:(0,_n.jsx)("path",{d:"M7.5 5l5 5-5 5",stroke:"#fff",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]})},Ol=e=>{let{chats:t,onCardClick:n}=e;return(0,_n.jsx)(tl,{children:0===t.length?(0,_n.jsx)(nl,{children:"No questions found for this company."}):t.map((e,t)=>(0,_n.jsx)(Il,{chat:e,idx:t,onClick:n},e._id||t))})};const zl=[{label:"All",value:"all"},{label:"Last 5 mins",value:"5m"},{label:"Last 30 mins",value:"30m"},{label:"Last 1 hour",value:"1h"},{label:"Last 12 hours",value:"12h"},{label:"Last 1 day",value:"1d"},{label:"Last 4 days",value:"4d"},{label:"Last 1 week",value:"1w"},{label:"Last 1 month",value:"1mo"},{label:"Last 3 months",value:"3mo"},{label:"Last 6 months",value:"6mo"},{label:"Custom",value:"custom"}],Ll=()=>{var e;const{companyId:n}=Z(),[r,i]=(0,t.useState)(!0),[a,o]=(0,t.useState)(""),[s,l]=(0,t.useState)([]),[c,d]=(0,t.useState)(1),[u,p]=(0,t.useState)(0),[f,h]=(0,t.useState)(""),[m,x]=(0,t.useState)(null),[g,b]=(0,t.useState)(""),[y,v]=(0,t.useState)({from:"",to:""}),[_,w]=(0,t.useState)(!1),[P,A]=(0,t.useState)(null),[S,C]=(0,t.useState)(!0);(0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,t.useEffect)(()=>{(async()=>{const e=Hn.getUser();if(null!==e&&void 0!==e&&e.userId)try{const t=new Zi,n=await t.getActiveUserSubscription(e.userId);if(n.ok&&n.data.data){const e=n.data.data;A(e)}}catch(t){console.error("Error fetching user subscription:",t)}finally{C(!1)}else C(!1)})()},[]);const E=()=>{var e;return null===P||void 0===P||null===(e=P.subscriptionPlanId)||void 0===e?void 0:e.maxQuestionListing};(0,t.useEffect)(()=>{(async()=>{if(n)try{const e=await pa.getCompanyById(n);e.ok?h(e.data.companyName):h("Company")}catch{h("Company")}})()},[n]),(0,t.useEffect)(()=>{n&&(async()=>{i(!0),o("");let e=10>=E()?E():10,t={page:c,limit:e};g&&(t.dateFilter=g,"custom"===g&&(y.from&&(t.startDate=y.from),y.to&&(t.endDate=y.to)));try{const e=await ja.getCompanyChats(n,t);var r,a,s,d,u;if(e.ok)l((null===(r=e.data)||void 0===r?void 0:r.chats)||e.data||[]),p((null===(a=e.data)||void 0===a?void 0:a.total)||(null===(s=e.data)||void 0===s?void 0:s.count)||(null!==(d=e.data)&&void 0!==d&&d.chats?e.data.chats.length:(null===(u=e.data)||void 0===u?void 0:u.length)||0));else o(e.message||"Failed to fetch chats.")}catch(f){o("Network error.")}finally{i(!1)}})()},[n,c,g,y]);const T=10>=E()?E():10,k=Math.max(1,Math.ceil(E()/T));return(0,_n.jsx)(Ws,{isAdmin:"admin"===Hn.getUserRole(),children:(0,_n.jsxs)($s,{children:[(0,_n.jsx)(gl,{companyName:f}),(0,_n.jsxs)(_l,{children:[(0,_n.jsxs)(Pl,{onClick:()=>w(e=>!e),children:[(0,_n.jsx)(wl,{style:{marginBottom:0},children:"Filter Options"}),(0,_n.jsx)(Al,{open:_,children:_?(0,_n.jsx)(Aa,{}):(0,_n.jsx)(Sa,{})})]}),(0,_n.jsx)("br",{}),_&&(0,_n.jsxs)(yl,{children:[zl.map(e=>(0,_n.jsx)(vl,{active:g===e.value,onClick:()=>{return t=e.value,b(t),void d(1);var t},children:e.label},e.value)),"custom"===g&&(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(Nl,{type:"date",value:y.from,onChange:e=>v(t=>({...t,from:e.target.value})),style:{marginLeft:12,marginRight:6}}),(0,_n.jsx)("span",{style:{fontWeight:500,color:"#222"},children:"to"}),(0,_n.jsx)(Nl,{type:"date",value:y.to,onChange:e=>v(t=>({...t,to:e.target.value})),style:{marginLeft:6}})]})]})]}),(0,_n.jsxs)("div",{className:"container",style:{margin:"0 auto",padding:24},children:[(0,_n.jsxs)(Js,{children:[P&&(0,_n.jsxs)(Zs,{children:[(0,_n.jsxs)("span",{style:{fontWeight:"600",color:"white"},children:[null===(e=P.subscriptionPlanId)||void 0===e?void 0:e.subscriptionPlanName," Plan"]})," \u2022 ","Max Questions listing: ",E()]}),(0,_n.jsxs)(el,{children:["Total Chats: ",u]})]}),(0,_n.jsx)("br",{}),r&&(0,_n.jsx)("div",{children:"Loading chats..."}),a&&(0,_n.jsx)("div",{style:{color:"red",marginBottom:16},children:a}),!r&&!a&&(0,_n.jsx)(Ol,{chats:s,onCardClick:x}),(0,_n.jsxs)(dl,{children:[(0,_n.jsx)(ul,{onClick:()=>d(e=>Math.max(1,e-1)),disabled:1===c,children:"Previous"}),(0,_n.jsxs)("span",{style:{fontSize:15,fontWeight:500},children:["Page ",c," of ",k]}),(0,_n.jsx)(ul,{onClick:()=>d(e=>e<k?e+1:e),disabled:c===k||s.length<10,children:"Next"})]})]}),m&&(0,_n.jsx)(Sl,{onClick:()=>x(null),children:(0,_n.jsxs)(Cl,{onClick:e=>e.stopPropagation(),children:[(0,_n.jsxs)("div",{style:{gridColumn:"1/2"},children:[(0,_n.jsx)(Tl,{children:"Chat Details"}),(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Question"}),(0,_n.jsx)(Rl,{children:m.chatMessage})]}),m.response&&(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Response"}),(0,_n.jsx)(Rl,{as:"div",style:{padding:0},children:(0,_n.jsx)("span",{style:{display:"block",fontSize:14,color:"#222"},dangerouslySetInnerHTML:{__html:(j=m.response,j?j.replace(/\n/g,"<br>"):"")}})})]})]}),(0,_n.jsxs)("div",{className:"modal-meta-col",children:[(0,_n.jsx)(Tl,{style:{fontSize:14,color:"rgb(50, 51, 52)"},children:" Logs"}),(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Sent At"}),(0,_n.jsx)(Rl,{children:m.sentAt?new Date(m.sentAt).toLocaleString():"N/A"})]}),(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Received At"}),(0,_n.jsx)(Rl,{children:m.receivedAt?new Date(m.receivedAt).toLocaleString():"N/A"})]}),(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Response Time"}),(0,_n.jsx)(Rl,{children:m.sentAt&&m.receivedAt?new Date(m.receivedAt)-new Date(m.sentAt)<1e3?new Date(m.receivedAt)-new Date(m.sentAt)+" ms":`${((new Date(m.receivedAt)-new Date(m.sentAt))/1e3).toFixed(2)} s`:"N/A"})]}),(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Session ID"}),(0,_n.jsx)(Rl,{children:m.sessionId||"N/A"})]}),(0,_n.jsxs)(kl,{children:[(0,_n.jsx)(jl,{children:"Chat ID"}),(0,_n.jsx)(Rl,{children:m._id||"N/A"})]})]}),(0,_n.jsx)(El,{onClick:()=>x(null),title:"Close",children:"\xd7"})]})})]})});var j};if("undefined"!==typeof document&&!document.getElementById("modal-meta-col-style")){const e=document.createElement("style");e.id="modal-meta-col-style",e.innerHTML="\n  .modal-meta-col {\n    grid-column: 2/3;\n    align-self: flex-start;\n    padding-left: 24px;\n    border-left: 1.5px solid #f0f0f0;\n  }\n  @media (max-width: 600px) {\n    .modal-meta-col {\n      grid-column: auto;\n      padding-left: 0;\n      border-left: none;\n      margin-top: 24px;\n    }\n  }\n",document.head.appendChild(e)}const Ul=pn.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
`,Ml=e=>{let{children:t}=e;return(0,_n.jsx)(Ul,{children:(0,_n.jsx)(ir,{children:t})})},Dl=pn.div`
  padding: 24px;
  margin: 0 auto;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
  }
`,Yl=pn.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 10px;
`,Bl=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 8px;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    gap: 16px;
  }
`,Hl=pn.div`
  flex: 1;
`,Fl=pn.h2`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`,Ql=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`,$l=pn.div`
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
    margin-bottom: 12px;
  }
`,Wl=(pn.div`
  background: #f8fafc;
  border: 2px solid #3B82F6;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 24px;
  }
`,pn.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
`,pn.div`
  display: flex;
  justify-content: center;
  gap: 32px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 16px;
  }
`,pn.div`
  text-align: center;
`,pn.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
`,pn.div`
  font-size: 14px;
  font-weight: 600;
  color: #111827;
`,pn.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  margin-top: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 16px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
    margin-top: 12px;
  }
`),Vl=pn.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 400px;
  position: relative;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
  
  ${e=>e.isCurrentPlan&&"\n    border-color: #3B82F6;\n    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);\n  "}
  
  @media (max-width: 768px) {
    padding: 16px;
    min-height: 320px;
    border-radius: 8px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
    min-height: 280px;
    border-radius: 6px;
  }
`,Gl=pn.div`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #3B82F6;
  color: white;
  padding: 4px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  z-index: 10;
`,Kl=pn.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`,ql=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
    margin-bottom: 12px;
  }
`,Xl=pn.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 16px;
  }
`,Jl=pn.div`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
  }
`,Zl=pn.span`
  font-size: 16px;
  color: #6b7280;
  font-weight: 400;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`,ec=pn.p`
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
  font-weight: 500;
`,tc=pn.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 6px;
    margin-bottom: 16px;
  }
`,nc=pn.li`
  color: #374151;
  font-size: 13px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  
  &:before {
    content: "✓";
    color: #10b981;
    font-weight: bold;
    margin-right: 6px;
    font-size: 12px;
  }
  
  &.highlight {
    color: #059669;
    font-weight: 500;
    
    &:before {
      color: #059669;
    }
  }
`,rc=pn.div`
  display: flex;
  gap: 12px;
  margin-top: auto;
  border-top: 1px solid #f3f4f6;
  padding-top: 16px;
  
  @media (max-width: 768px) {
    flex-direction: row;
    gap: 8px;
    justify-content: space-between;
    padding-top: 12px;
  }
`,ic=pn.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: ${e=>e.isCurrentPlan?"default":"pointer"};
  transition: all 0.2s ease;
  border: none;
  flex: 1;
  height: 40px;
  
  &.current {
    background: #6b7280;
    color: white;
    &:hover { background: #6b7280; }
  }
  
  &.upgrade {
    background: rgb(20, 38, 69);
    color: white;
    &:hover { background: rgb(20, 38, 69); }
  }
  
  @media (max-width: 768px) {
    padding: 8px 12px;
    font-size: 12px;
    border-radius: 4px;
    min-height: 36px;
    height: auto;
  }
  
  @media (max-width: 480px) {
    padding: 6px 10px;
    font-size: 11px;
    min-height: 32px;
  }
`,ac=pn.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`,oc=pn.div`
  text-align: center;
  padding: 40px;
  color: #dc2626;
  background: #fef2f2;
  border-radius: 8px;
  margin: 24px 0;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin: 16px 0;
  }
`,sc=pn.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`,lc=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 20px;
    width: 95%;
    max-height: 95vh;
  }
`,cc=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`,dc=pn.h2`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
  }
`,uc=pn.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
  border-radius: 4px;
  
  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`,pc=pn.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: row;
    gap: 8px;
    justify-content: space-between;
  }
  
  @media (max-width: 480px) {
    flex-direction: row;
    gap: 6px;
  }
`,fc=pn.button`
  padding: 12px 24px;
  border: 1px solid #d1d5db;
  background: white;
  color: #374151;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  flex: 1;
  
  &:hover {
    background: #f9fafb;
  }
  
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 12px;
    font-size: 12px;
  }
`,hc=pn.button`
  padding: 12px 24px;
  border: none;
  background: rgb(8, 129, 255);
  color: white;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  flex: 1;
  
  &:hover {
    background: rgb(20, 38, 69);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 12px;
    font-size: 12px;
  }
`,mc=pn.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1001;
  border-radius: 12px;
`,xc=pn.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f4f6;
  border-top: 4px solid rgb(8, 129, 255);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`,gc=pn.div`
  margin-left: 12px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
`,bc=pn.nav`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
`,yc=pn(ke)`
  color: #2563eb;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`,vc=pn.span`
  margin: 0 4px;
  color: #9ca3af;
`,_c=pn.span`
  color: #111827;
  font-weight: 500;
`,wc=()=>(0,_n.jsxs)(bc,{"aria-label":"breadcrumb",children:[(0,_n.jsx)(yc,{to:"/dashboard",children:"Dashboard"}),(0,_n.jsx)(vc,{children:">"}),(0,_n.jsx)(_c,{children:"Upgrade Plan"})]}),Pc=()=>{const[e,n]=(0,t.useState)([]),[r,i]=(0,t.useState)(null),[a,o]=(0,t.useState)(!0),[s,l]=(0,t.useState)(null),[c,d]=(0,t.useState)(!1),[u,p]=(0,t.useState)(null),[f,h]=(0,t.useState)(!1),m=(J(),new Fn),x=new Zi,g=Hn.getUser();(0,t.useEffect)(()=>{Ra("/login",!0)},[]);(0,t.useEffect)(()=>{(async()=>{try{o(!0),l(null);const e=await m.getAllSubscriptionPlans({page:1,limit:10});if(!e.ok)return void l("Failed to fetch subscription plans");{const t=(e.data.subscriptionPlans||[]).filter(e=>e.isActive).sort((e,t)=>e.price-t.price);n(t)}if(null!==g&&void 0!==g&&g.userId){const e=await x.getActiveUserSubscription(g.userId);e.ok&&i(e.data.data)}}catch(e){console.error("Error fetching data:",e),l("An error occurred while fetching data")}finally{o(!1)}})()},[]);const b=e=>0===e?"Free":e.toLocaleString("en-NG",{style:"currency",currency:"NGN",minimumFractionDigits:0}),y=e=>{const t=[],n=e.subscriptionPlanName.toLowerCase().includes("pro")||e.subscriptionPlanName.toLowerCase().includes("professional");return e.companyCount>0&&t.push(`${e.companyCount} company${e.companyCount>1?"s":""}`),n?t.push("Unlimited daily questions"):e.dailyQuestionCount>0&&t.push(`${e.dailyQuestionCount} daily questions`),e.teamMemberCount>0&&t.push(`${e.teamMemberCount} team member${e.teamMemberCount>1?"s":""}`),e.maxDocSize>0&&t.push(`${e.maxDocSize}MB max document size`),n?t.push("Unlimited question listings"):e.maxQuestionListing>0&&t.push(`${e.maxQuestionListing} question listings`),e.supportLevel&&"None"!==e.supportLevel&&t.push(`${e.supportLevel} support`),e.analyticsLevel&&"None"!==e.analyticsLevel&&t.push(`${e.analyticsLevel} analytics`),e.isWebScraping&&t.push("Web scraping"),e.isAdvanceAi&&t.push("Advanced AI"),e.isApiAccess&&t.push("API access"),e.isCustomBranding&&t.push("Custom branding"),t},v=()=>{d(!1),p(null)},_=e=>!!r&&r.subscriptionPlanId._id===e._id;return a?(0,_n.jsx)(Ml,{children:(0,_n.jsx)(Dl,{children:(0,_n.jsx)(ac,{children:(0,_n.jsx)("p",{children:"Loading pricing information..."})})})}):s?(0,_n.jsx)(Ml,{children:(0,_n.jsx)(Dl,{children:(0,_n.jsx)(oc,{children:(0,_n.jsxs)("p",{children:["Error: ",s]})})})}):(0,_n.jsxs)(Ml,{children:[(0,_n.jsxs)(Dl,{children:[(0,_n.jsx)(Yl,{children:(0,_n.jsxs)(Bl,{children:[(0,_n.jsxs)(Hl,{children:[(0,_n.jsx)(Fl,{children:"Upgrade Your Plan"}),(0,_n.jsx)(Ql,{children:"Choose a plan that better suits your business needs. Upgrade anytime to unlock more features."})]}),(0,_n.jsx)(wc,{})]})}),(0,_n.jsx)("br",{}),(0,_n.jsxs)($l,{children:[r&&(()=>{const t=e.find(e=>e._id===r.subscriptionPlanId._id);return t?(0,_n.jsxs)("div",{style:{marginBottom:"32px"},children:[(0,_n.jsx)("h3",{style:{fontSize:"18px",fontWeight:"600",color:"#111827",marginBottom:"16px"},children:"Your Current Plan"}),(0,_n.jsxs)("div",{style:{background:"white",borderRadius:"12px",padding:"32px",boxShadow:"0 1px 3px rgba(0, 0, 0, 0.1)",border:"2px solid #3B82F6",position:"relative",width:"100%",minHeight:"auto"},children:[(0,_n.jsx)(Gl,{children:"Current Plan"}),(0,_n.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"24px",flexWrap:"wrap"},children:[(0,_n.jsxs)("div",{style:{flex:"1"},children:[(0,_n.jsxs)("div",{style:{display:"flex",alignItems:"baseline",gap:"8px",marginBottom:"8px"},children:[(0,_n.jsx)("h3",{style:{fontSize:"20px",fontWeight:"700",color:"#111827",margin:"0"},children:t.subscriptionPlanName}),(0,_n.jsxs)("span",{style:{fontSize:"16px",color:"#6b7280",fontWeight:"400"},children:[b(t.price),"/month"]})]}),(0,_n.jsxs)("p",{style:{color:"#6b7280",fontSize:"14px",margin:"0"},children:[t.subscriptionPlanName," plan with ",t.dailyQuestionCount," daily questions"]})]}),(0,_n.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"8px",flex:"1",maxWidth:"600px"},children:y(t).map((e,t)=>(0,_n.jsxs)("div",{style:{color:"#374151",fontSize:"13px",display:"flex",alignItems:"center",gap:"6px"},children:[(0,_n.jsx)("span",{style:{color:"#10b981",fontWeight:"bold",fontSize:"12px"},children:"\u2713"}),e]},t))})]})]})]}):null})(),(0,_n.jsxs)("div",{children:[(0,_n.jsx)("h3",{style:{fontSize:"18px",fontWeight:"600",color:"#111827",marginBottom:"16px"},children:"Available Plans"}),(0,_n.jsx)(Wl,{children:e.filter(e=>!_(e)&&e.price>0).map(e=>{const t=y(e),n=_(e);return(0,_n.jsxs)(Vl,{isCurrentPlan:n,children:[n&&(0,_n.jsx)(Gl,{children:"Current Plan"}),(0,_n.jsxs)(Kl,{children:[(0,_n.jsx)(ql,{children:(0,_n.jsx)(Xl,{children:e.subscriptionPlanName})}),(0,_n.jsxs)(Jl,{children:[b(e.price),(0,_n.jsx)(Zl,{children:"/month"})]}),(0,_n.jsxs)(ec,{children:[e.subscriptionPlanName," plan with ",e.dailyQuestionCount," daily questions"]}),(0,_n.jsx)(tc,{children:t.map((e,t)=>(0,_n.jsx)(nc,{className:t<2?"highlight":"",children:e},t))})]}),(0,_n.jsx)(rc,{children:n?(0,_n.jsx)("div",{style:{textAlign:"center",padding:"8px 16px",color:"#6b7280",fontSize:"14px",fontWeight:"500",border:"1px solid #e5e7eb",borderRadius:"6px",background:"#f9fafb"},children:"Current Plan"}):(0,_n.jsx)(ic,{className:"upgrade",onClick:()=>(e=>{p(e),d(!0)})(e),children:"Upgrade"})})]},e._id)})})]})]})]}),c&&u&&(0,_n.jsx)(sc,{onClick:v,children:(0,_n.jsxs)(lc,{onClick:e=>e.stopPropagation(),children:[f&&(0,_n.jsxs)(mc,{children:[(0,_n.jsx)(xc,{}),(0,_n.jsx)(gc,{children:"Initializing payment..."})]}),(0,_n.jsxs)(cc,{children:[(0,_n.jsxs)(dc,{children:["Upgrade to ",u.subscriptionPlanName]}),(0,_n.jsx)(uc,{onClick:v,children:"\xd7"})]}),(0,_n.jsxs)("div",{children:[(0,_n.jsxs)("div",{style:{display:"flex",alignItems:"baseline",gap:"8px",marginBottom:"16px"},children:[(0,_n.jsx)("h3",{style:{fontSize:"20px",fontWeight:"700",color:"#111827",margin:"0"},children:b(u.price)}),(0,_n.jsx)("span",{style:{fontSize:"14px",color:"#6b7280",fontWeight:"400"},children:"/month"})]}),(0,_n.jsxs)("p",{style:{color:"#6b7280",fontSize:"14px",margin:"0 0 20px 0",lineHeight:"1.5"},children:[u.subscriptionPlanName," plan with ",u.dailyQuestionCount," daily questions"]}),(0,_n.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:"12px",marginBottom:"20px"},children:y(u).map((e,t)=>(0,_n.jsxs)("div",{style:{color:"#374151",fontSize:"14px",display:"flex",alignItems:"center",gap:"8px"},children:[(0,_n.jsx)("span",{style:{color:"#10b981",fontWeight:"bold",fontSize:"14px"},children:"\u2713"}),e]},t))})]}),(0,_n.jsxs)(pc,{children:[(0,_n.jsx)(fc,{onClick:v,disabled:f,children:"Cancel"}),(0,_n.jsx)(hc,{onClick:async()=>{try{h(!0);const e=Hn.getUser();if(!e)throw new Error("User not authenticated");const t=new Ji,n=await t.initializePaystackPayment(e.email,u.price,e.userId,u._id);if(!(n.ok&&n.data.data&&n.data.data.authorization_url))throw new Error(n.data.message||"Failed to initialize payment");window.location.href=n.data.data.authorization_url}catch(s){console.error("Payment initialization error:",s),alert("Payment initialization failed: "+s.message)}finally{h(!1)}},disabled:f,children:f?"Processing...":"Pay Now"})]})]})})]})},Ac=pn.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  text-align: center;
  background: linear-gradient(to bottom, white, #f9fafb);
  padding: 24px;
  
  @media (max-width: 768px) {
    padding: 16px;
  }
`,Sc=pn.img`
  width: 64px;
  height: 64px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
    margin-bottom: 20px;
  }
`,Cc=pn.h2`
  font-size: 24px;
  font-weight: 600;
  color: rgb(20, 38, 69);
  margin: 10px 0 30px 0;
  
  @media (min-width: 768px) {
    font-size: 30px;
  }
`,Ec=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 20px 0;
  line-height: 1.5;
 max-width: 600px;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`,Tc=pn.p`
  font-size: 14px;
  color: #9ca3af;
  margin: 0 0 34px 0;
  
  @media (max-width: 768px) {
    font-size: 12px;
    margin-bottom: 20px;
  }
`,kc=pn.div`
  width: 60px;
  height: 60px;
  border: 6px solid #f3f4f6;
  border-top: 6px solid rgb(8, 129, 255);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 24px;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`,jc=pn.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  font-size: 40px;
  font-weight: bold;
  background: #fef2f2;
  color: #dc2626;
`,Rc=pn.button`
  padding: 12px 24px;
  border: none;
  background: rgb(20, 38, 69);
  color: white;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  
  &:hover {
    background: #e5e7eb;
color: rgb(20, 38, 69);
  }
  
  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 13px;
  }
`,Nc=pn.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
  margin-bottom: 26px;
  text-align: left;
`,Ic=pn.h4`
  font-size: 14px;
  font-weight: 600;
  color: #dc2626;
  margin: 0 0 8px 0;
`,Oc=pn.p`
  font-size: 13px;
  color: #991b1b;
  margin: 0;
  line-height: 1.4;
`,zc=()=>{const[e]=Ne(),n=J(),[r,i]=(0,t.useState)("loading"),[a,o]=(0,t.useState)(""),[s,l]=(0,t.useState)(""),[c,d]=(0,t.useState)(null),[u,p]=(0,t.useState)(""),f=(0,t.useRef)(!1),h=(0,t.useRef)(!1);(0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,t.useEffect)(()=>{if(f.current||h.current)return;const t=e.get("trxref"),n=e.get("reference");if(!t&&!n)return i("error"),o("Missing payment reference parameters"),l("No trxref or reference parameter found in the URL"),void(h.current=!0);(async()=>{f.current=!0;try{const r=t||n;p(r);const a=new Ji,s=await a.verifyPaystackPayment(r);if(s.ok)try{const e=Hn.getUser();if(!e)throw new Error("User not authenticated");const t=new Zi;(await t.createUserSubscription(e.userId,s.data.data.subscriptionPlanId._id,s.data.data.amountPaid,"monthly",s.data.data._id)).ok?(i("success"),o("Payment verified successfully! Your subscription has been activated."),s.data.data&&s.data.data.subscriptionPlan&&d(s.data.data.subscriptionPlan)):(i("error"),o("Payment verified but subscription creation failed"),l("Your payment was successful, but we encountered an issue activating your subscription. Please contact support."))}catch(e){console.error("Subscription creation error:",e),i("error"),o("Payment verified but subscription creation failed"),l("Your payment was successful, but we encountered an issue activating your subscription. Please contact support.")}else i("error"),o("Payment verification failed"),l("Your payment is pending. Please wait for it to be confirmed, if it is not confirmed within 10 minutes, please contact support.");h.current=!0}catch(r){console.error("Payment verification error:",r),i("error"),o("Payment verification failed"),l(r.message||"Network error occurred during verification"),h.current=!0}finally{f.current=!1}})()},[]);const m=()=>{n("/dashboard")};return(0,_n.jsxs)(Ac,{children:["loading"===r&&(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(kc,{}),(0,_n.jsx)(Cc,{children:"Verifying Payment"}),(0,_n.jsx)(Ec,{children:"Please wait while we verify your payment with our payment processor..."})]}),"success"===r&&(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(Sc,{as:"span",role:"img","aria-label":"Success Checkmark",children:(0,_n.jsxs)("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",children:[(0,_n.jsx)("circle",{cx:"32",cy:"32",r:"32",fill:"#E6F9F0"}),(0,_n.jsx)("path",{d:"M20 34.5L29 43L44 25",stroke:"#1BC47D",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round"})]})}),(0,_n.jsx)(Cc,{children:"Thank you for your purchase"}),(0,_n.jsxs)(Ec,{children:["Your account has been upgraded to ",(0,_n.jsx)("b",{style:{color:"rgb(20, 38, 69)"},children:(null===c||void 0===c?void 0:c.subscriptionPlanName)||"Business Monthly Plan"}),". You'll be receiving an email shortly with purchase details."]}),(0,_n.jsxs)(Tc,{children:["Payment Reference: ",u||"N/A"]}),(0,_n.jsx)(Rc,{onClick:m,children:"Go to Dashboard \u2192"})]}),"error"===r&&(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(jc,{"aria-label":"Error",role:"img",children:(0,_n.jsxs)("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",children:[(0,_n.jsx)("circle",{cx:"32",cy:"32",r:"32",fill:"#FEE2E2"}),(0,_n.jsx)("line",{x1:"20",y1:"20",x2:"44",y2:"44",stroke:"#DC2626",strokeWidth:"4",strokeLinecap:"round"}),(0,_n.jsx)("line",{x1:"44",y1:"20",x2:"20",y2:"44",stroke:"#DC2626",strokeWidth:"4",strokeLinecap:"round"})]})}),(0,_n.jsx)(Cc,{children:"Payment Verification Failed"}),(0,_n.jsx)(Ec,{children:a}),s&&(0,_n.jsxs)(Nc,{children:[(0,_n.jsx)(Ic,{children:"Error Details:"}),(0,_n.jsx)(Oc,{children:s})]}),(0,_n.jsxs)("div",{style:{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"},children:[(0,_n.jsx)(Rc,{onClick:()=>{window.location.reload()},children:"Check Status Again"}),(0,_n.jsx)(Rc,{onClick:m,children:"Go to Dashboard \u2192"})]})]})]})},Lc=pn.div`
  width: 100%;
  margin-left: ${e=>e.isAdmin?"100px":"0"};
  padding: 24px;
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding: 16px;
  }
`,Uc=pn.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 10px;
`,Mc=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 8px;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    gap: 16px;
  }
`,Dc=pn.div`
  flex: 1;
`,Yc=pn.h2`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`,Bc=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`,Hc=pn.nav`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
`,Fc=pn.button`
  background: none;
  border: none;
  color: #2563eb;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  
  &:hover {
    text-decoration: underline;
  }
`,Qc=pn.span`
  margin: 0 4px;
  color: #9ca3af;
`,$c=pn.span`
  color: #111827;
  font-weight: 500;
`,Wc=()=>(0,_n.jsxs)(Hc,{"aria-label":"breadcrumb",children:[(0,_n.jsx)(Fc,{onClick:()=>window.history.back(),children:"Dashboard"}),(0,_n.jsx)(Qc,{children:">"}),(0,_n.jsx)($c,{children:"Subscription History"})]}),Vc=pn.div`
  border-radius: 12px;
  margin-bottom: 24px;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
`,Gc=pn.div`
  padding: 32px;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`,Kc=pn.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f4f6;
  border-top: 4px solid rgb(8, 129, 255);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`,qc=pn.div`
  text-align: center;
  padding: 48px 24px;
  color: #6b7280;
`,Xc=pn.div`
  font-size: 48px;
  margin-bottom: 16px;
`,Jc=pn.h3`
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 8px 0;
`,Zc=pn.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,ed=pn.div`
  border: 2px solid ${e=>e.isActive?"#16a34a":"#e5e7eb"};
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  background: #f9fafb;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border-color: ${e=>e.isActive?"#15803d":"#d1d5db"};
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`,td=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`,nd=pn.h3`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`,rd=pn.span`
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  
  &.active {
    background: #dcfce7;
    color: #16a34a;
  }
  
  &.expired {
    background: #fef2f2;
    color: #dc2626;
  }
  
  &.cancelled {
    background: #f3f4f6;
    color: #6b7280;
  }
`,id=pn.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,ad=pn.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,od=pn.span`
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
`,sd=pn.span`
  font-size: 14px;
  color: #111827;
  font-weight: 500;
`,ld=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`,cd=pn.div`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
`,dd=pn.div`
  font-size: 12px;
  color: #6b7280;
`,ud=pn.div`
  text-align: center;
  padding: 40px;
  color: #dc2626;
  background: #fef2f2;
  border-radius: 8px;
  margin: 24px 0;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin: 16px 0;
  }
`,pd=()=>{const[e,n]=(0,t.useState)([]),[r,i]=(0,t.useState)(!0),[a,o]=(0,t.useState)(null);J();(0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,t.useEffect)(()=>{(async()=>{try{i(!0);const e=Hn.getUser();if(!e)return void o("User not authenticated");const t=new Zi,r=await t.getSubscriptionByUserId(e.userId);r.ok?n(r.data.data||[]):o(r.data.message||"Failed to fetch subscription history")}catch(a){console.error("Error fetching subscription history:",a),o("Network error occurred while fetching subscription history")}finally{i(!1)}})()},[]);const s=e=>{const t=new Date,n=new Date(e.subscriptionEndDate);return"active"===e.subscriptionStatus&&n>t},l=e=>{const t=new Date,n=new Date(e.subscriptionEndDate);return"cancelled"===e.subscriptionStatus?(0,_n.jsx)(rd,{className:"cancelled",children:"Cancelled"}):"active"===e.subscriptionStatus&&n>t?(0,_n.jsx)(rd,{className:"active",children:"Active"}):(0,_n.jsx)(rd,{className:"expired",children:"Expired"})},c=e=>new Date(e).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}),d=Hn.getUser(),u="admin"===(null===d||void 0===d?void 0:d.role);return(0,_n.jsx)(Ml,{children:(0,_n.jsxs)(Lc,{isAdmin:u,children:[(0,_n.jsx)(Uc,{children:(0,_n.jsxs)(Mc,{children:[(0,_n.jsxs)(Dc,{children:[(0,_n.jsx)(Yc,{children:"Subscription History"}),(0,_n.jsx)(Bc,{children:"View your past and current subscription plans"})]}),(0,_n.jsx)(Wc,{})]})}),(0,_n.jsx)("br",{}),(0,_n.jsx)(Vc,{children:(0,_n.jsx)(Gc,{children:r?(0,_n.jsxs)("div",{style:{textAlign:"center",padding:"40px"},children:[(0,_n.jsx)(Kc,{}),(0,_n.jsx)("p",{style:{marginTop:"16px",color:"#6b7280"},children:"Loading subscription history..."})]}):a?(0,_n.jsxs)(ud,{children:[(0,_n.jsx)("h3",{children:"Error Loading History"}),(0,_n.jsx)("p",{children:a})]}):0===e.length?(0,_n.jsxs)(qc,{children:[(0,_n.jsx)(Xc,{children:"\ud83d\udccb"}),(0,_n.jsx)(Jc,{children:"No Subscription History"}),(0,_n.jsx)(Zc,{children:"You haven't had any subscriptions yet. Start by upgrading your plan."})]}):e.map((e,t)=>{var n,r,i,a,o;return(0,_n.jsxs)(ed,{isActive:s(e),children:[(0,_n.jsxs)(td,{children:[(0,_n.jsx)(nd,{children:(null===(n=e.subscriptionPlanId)||void 0===n?void 0:n.subscriptionPlanName)||"Unknown Plan"}),l(e)]}),(0,_n.jsxs)(id,{children:[(0,_n.jsxs)(ad,{children:[(0,_n.jsx)(od,{children:"Start Date"}),(0,_n.jsx)(sd,{children:e.subscriptionStartDate?c(e.subscriptionStartDate):"N/A"})]}),(0,_n.jsxs)(ad,{children:[(0,_n.jsx)(od,{children:"End Date"}),(0,_n.jsx)(sd,{children:e.subscriptionEndDate?c(e.subscriptionEndDate):"N/A"})]}),(0,_n.jsxs)(ad,{children:[(0,_n.jsx)(od,{children:"Subscription Type"}),(0,_n.jsx)(sd,{children:e.subscriptionType?e.subscriptionType.charAt(0).toUpperCase()+e.subscriptionType.slice(1):"Monthly"})]}),(0,_n.jsxs)(ad,{children:[(0,_n.jsx)(od,{children:"Payment Reference"}),(0,_n.jsx)(sd,{children:(null===(r=e.paymentId)||void 0===r?void 0:r.reference)||"N/A"})]})]}),(0,_n.jsxs)(ld,{children:[(0,_n.jsxs)("div",{children:[(0,_n.jsx)(cd,{children:e.amountPaid?(o=e.amountPaid,new Intl.NumberFormat("en-US",{style:"currency",currency:"NGN"}).format(o)):"N/A"}),(0,_n.jsxs)(dd,{children:["Paid on ",null!==(i=e.paymentId)&&void 0!==i&&i.paidAt?`${c(e.paymentId.paidAt)} at ${new Date(e.paymentId.paidAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!0}).toLowerCase()}`:"N/A"]})]}),(0,_n.jsx)("div",{style:{textAlign:"right"},children:(0,_n.jsxs)("div",{style:{fontSize:"14px",color:"#6b7280",fontWeight:"500"},children:["Status: ",(null===(a=e.paymentId)||void 0===a?void 0:a.transactionStatus)||"N/A"]})})]})]},e._id||t)})})})]})})},fd=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
`,hd=pn.h2`
  font-size: 24px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 20px;
    text-align: center;
  }
`,md=pn.div`
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 16px;
  }
`,xd=pn.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
`,gd=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 8px;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    gap: 16px;
  }
`,bd=pn.div`
  flex: 1;
`,yd=pn.h2`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`,vd=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`,_d=pn.nav`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
`,wd=pn(ke)`
  color: #2563eb;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`,Pd=pn.span`
  margin: 0 4px;
  color: #9ca3af;
`,Ad=pn.span`
  color: #111827;
  font-weight: 500;
`,Sd=()=>(0,_n.jsxs)(_d,{"aria-label":"breadcrumb",children:[(0,_n.jsx)(wd,{to:"/dashboard",children:"Dashboard"}),(0,_n.jsx)(Pd,{children:">"}),(0,_n.jsx)(Ad,{children:"Subscription Plans"})]}),Cd=()=>(0,_n.jsx)(xd,{children:(0,_n.jsxs)(gd,{children:[(0,_n.jsxs)(bd,{children:[(0,_n.jsx)(yd,{children:"Subscription Plans Management"}),(0,_n.jsx)(vd,{children:"Create, edit, and manage subscription plans for your platform. Configure pricing, features, and billing cycles."})]}),(0,_n.jsx)(Sd,{})]})}),Ed=pn.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  margin-top: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 16px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
    margin-top: 12px;
  }
`,Td=pn.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 400px;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
    padding: 16px;
    min-height: 320px;
    border-radius: 8px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
    min-height: 280px;
    border-radius: 6px;
  }
`,kd=pn.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`,jd=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
    margin-bottom: 12px;
  }
`,Rd=pn.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 16px;
  }
`,Nd=pn.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${e=>e.active?"#dcfce7":"#fef2f2"};
  color: ${e=>e.active?"#166534":"#dc2626"};
`,Id=pn.div`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
  }
`,Od=pn.span`
  font-size: 16px;
  color: #6b7280;
  font-weight: 400;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`,zd=pn.p`
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
  font-weight: 500;
`,Ld=pn.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 6px;
    margin-bottom: 16px;
  }
`,Ud=pn.li`
  color: #374151;
  font-size: 13px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  
  &:before {
    content: "✓";
    color: #10b981;
    font-weight: bold;
    margin-right: 6px;
    font-size: 12px;
  }
  
  &.highlight {
    color: #059669;
    font-weight: 500;
    
    &:before {
      color: #059669;
    }
  }
`,Md=pn.div`
  display: flex;
  gap: 12px;
  margin-top: auto;
  border-top: 1px solid #f3f4f6;
  padding-top: 16px;
  
  @media (max-width: 768px) {
    flex-direction: row;
    gap: 8px;
    justify-content: space-between;
    padding-top: 12px;
  }
`,Dd=pn.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  flex: 1;
  
  &.edit {
    background: rgb(20, 38, 69);
    color: white;
    &:hover { background: #2563eb; }
  }
  
  &.delete {
    background: rgb(20, 38, 69);;
    color: white;
    &:hover { background: #dc2626; }
  }
  
  @media (max-width: 768px) {
    padding: 8px 12px;
    font-size: 12px;
    border-radius: 4px;
    min-height: 36px;
  }
  
  @media (max-width: 480px) {
    padding: 6px 10px;
    font-size: 11px;
    min-height: 32px;
  }
`,Yd=pn.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`,Bd=pn.div`
  text-align: center;
  padding: 40px;
  color: #dc2626;
  background: #fef2f2;
  border-radius: 8px;
  margin: 24px 0;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin: 16px 0;
  }
`,Hd=pn.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`,Fd=pn.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    margin-top: 24px;
  }
`,Qd=pn.button`
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    background: #f9fafb;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,$d=pn.span`
  color: #6b7280;
  font-size: 14px;
  
  @media (max-width: 768px) {
    text-align: center;
  }
`,Wd=pn.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`,Vd=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 20px;
    width: 95%;
    max-height: 95vh;
  }
`,Gd=pn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`,Kd=pn.h2`
  font-size: 24px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`,qd=pn.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
  border-radius: 4px;
  
  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`,Xd=pn.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Jd=pn.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Zd=pn.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,eu=pn.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`,tu=pn.input`
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`,nu=pn.select`
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`,ru=pn.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,iu=pn.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,au=pn.input`
  width: 16px;
  height: 16px;
  accent-color: #3b82f6;
`,ou=pn.label`
  font-size: 14px;
  color: #374151;
  cursor: pointer;
`,su=pn.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`,lu=pn.button`
  padding: 12px 24px;
  border: 1px solid #d1d5db;
  background: white;
  color: #374151;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    background: #f9fafb;
  }
`,cu=pn.button`
  padding: 12px 24px;
  border: none;
  background: black;
  color: white;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    background: #374151;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`,du=pn.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`,uu=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  width: 90%;
  max-width: 500px;
  text-align: center;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 20px;
    width: 95%;
  }
`,pu=pn.h3`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 16px 0;
`,fu=pn.p`
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 24px 0;
  line-height: 1.5;
`,hu=pn.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`,mu=pn.button`
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  
  &.cancel {
    background: #f3f4f6;
    color: #374151;
    
    &:hover {
      background: #e5e7eb;
    }
  }
  
  &.confirm {
    background: #dc2626;
    color: white;
    
    &:hover {
      background: #b91c1c;
    }
    
    &:disabled {
      background: #9ca3af;
      cursor: not-allowed;
    }
  }
`,xu=e=>{let{isOpen:t,onClose:n,formData:r,onInputChange:i,onCheckboxChange:a,onSubmit:o,isCreating:s}=e;return t?(0,_n.jsx)(Wd,{onClick:n,children:(0,_n.jsxs)(Vd,{onClick:e=>e.stopPropagation(),children:[(0,_n.jsxs)(Gd,{children:[(0,_n.jsx)(Kd,{children:"Create Subscription Plan"}),(0,_n.jsx)(qd,{onClick:n,children:"\xd7"})]}),(0,_n.jsxs)(Xd,{onSubmit:o,children:[(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Plan Name *"}),(0,_n.jsx)(tu,{type:"text",value:r.subscriptionPlanName,onChange:e=>i("subscriptionPlanName",e.target.value),placeholder:"e.g., Basic, Pro, Enterprise",required:!0})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Price ($)"}),(0,_n.jsx)(tu,{type:"number",step:"0.01",min:"0",value:r.price,onChange:e=>i("price",parseFloat(e.target.value)||0),placeholder:"0.00"})]})]}),(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Company Count"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.companyCount,onChange:e=>i("companyCount",parseInt(e.target.value)||1)})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Team Member Count"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.teamMemberCount,onChange:e=>i("teamMemberCount",parseInt(e.target.value)||1)})]})]}),(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Daily Question Count"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.dailyQuestionCount,onChange:e=>i("dailyQuestionCount",parseInt(e.target.value)||100)})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Max Question Listing"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.maxQuestionListing,onChange:e=>i("maxQuestionListing",parseInt(e.target.value)||10)})]})]}),(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Max Document Size (MB)"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.maxDocSize,onChange:e=>i("maxDocSize",parseInt(e.target.value)||10)})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Support Level"}),(0,_n.jsxs)(nu,{value:r.supportLevel,onChange:e=>i("supportLevel",e.target.value),children:[(0,_n.jsx)("option",{value:"None",children:"None"}),(0,_n.jsx)("option",{value:"Low",children:"Low"}),(0,_n.jsx)("option",{value:"Medium",children:"Medium"}),(0,_n.jsx)("option",{value:"High",children:"High"})]})]})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Analytics Level"}),(0,_n.jsxs)(nu,{value:r.analyticsLevel,onChange:e=>i("analyticsLevel",e.target.value),children:[(0,_n.jsx)("option",{value:"None",children:"None"}),(0,_n.jsx)("option",{value:"Low",children:"Low"}),(0,_n.jsx)("option",{value:"Medium",children:"Medium"}),(0,_n.jsx)("option",{value:"High",children:"High"})]})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Premium Features"}),(0,_n.jsxs)(ru,{children:[(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isWebScraping,onChange:e=>a("isWebScraping",e.target.checked)}),(0,_n.jsx)(ou,{children:"Web Scraping"})]}),(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isAdvanceAi,onChange:e=>a("isAdvanceAi",e.target.checked)}),(0,_n.jsx)(ou,{children:"Advanced AI"})]}),(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isApiAccess,onChange:e=>a("isApiAccess",e.target.checked)}),(0,_n.jsx)(ou,{children:"API Access"})]}),(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isCustomBranding,onChange:e=>a("isCustomBranding",e.target.checked)}),(0,_n.jsx)(ou,{children:"Custom Branding"})]})]})]}),(0,_n.jsx)(Zd,{children:(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{disabled:!0,type:"checkbox",checked:r.isActive,onChange:e=>a("isActive",e.target.checked)}),(0,_n.jsx)(ou,{children:"Active Plan"})]})}),(0,_n.jsxs)(su,{children:[(0,_n.jsx)(lu,{type:"button",onClick:n,children:"Cancel"}),(0,_n.jsx)(cu,{type:"submit",disabled:s||!r.subscriptionPlanName,children:s?"Creating...":"Create Plan"})]})]})]})}):null},gu=e=>{let{isOpen:t,onClose:n,formData:r,onInputChange:i,onCheckboxChange:a,onSubmit:o,isEditing:s}=e;return t?(0,_n.jsx)(Wd,{onClick:n,children:(0,_n.jsxs)(Vd,{onClick:e=>e.stopPropagation(),children:[(0,_n.jsxs)(Gd,{children:[(0,_n.jsx)(Kd,{children:"Edit Subscription Plan"}),(0,_n.jsx)(qd,{onClick:n,children:"\xd7"})]}),(0,_n.jsxs)(Xd,{onSubmit:o,children:[(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Plan Name *"}),(0,_n.jsx)(tu,{type:"text",value:r.subscriptionPlanName,onChange:e=>i("subscriptionPlanName",e.target.value),placeholder:"e.g., Basic, Pro, Enterprise",required:!0})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Price ($)"}),(0,_n.jsx)(tu,{type:"number",step:"0.01",min:"0",value:r.price,onChange:e=>i("price",parseFloat(e.target.value)||0),placeholder:"0.00"})]})]}),(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Company Count"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.companyCount,onChange:e=>i("companyCount",parseInt(e.target.value)||1)})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Team Member Count"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.teamMemberCount,onChange:e=>i("teamMemberCount",parseInt(e.target.value)||1)})]})]}),(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Daily Question Count"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.dailyQuestionCount,onChange:e=>i("dailyQuestionCount",parseInt(e.target.value)||100)})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Max Question Listing"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.maxQuestionListing,onChange:e=>i("maxQuestionListing",parseInt(e.target.value)||10)})]})]}),(0,_n.jsxs)(Jd,{children:[(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Max Document Size (MB)"}),(0,_n.jsx)(tu,{type:"number",min:"1",value:r.maxDocSize,onChange:e=>i("maxDocSize",parseInt(e.target.value)||10)})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Support Level"}),(0,_n.jsxs)(nu,{value:r.supportLevel,onChange:e=>i("supportLevel",e.target.value),children:[(0,_n.jsx)("option",{value:"None",children:"None"}),(0,_n.jsx)("option",{value:"Low",children:"Low"}),(0,_n.jsx)("option",{value:"Medium",children:"Medium"}),(0,_n.jsx)("option",{value:"High",children:"High"})]})]})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Analytics Level"}),(0,_n.jsxs)(nu,{value:r.analyticsLevel,onChange:e=>i("analyticsLevel",e.target.value),children:[(0,_n.jsx)("option",{value:"None",children:"None"}),(0,_n.jsx)("option",{value:"Low",children:"Low"}),(0,_n.jsx)("option",{value:"Medium",children:"Medium"}),(0,_n.jsx)("option",{value:"High",children:"High"})]})]}),(0,_n.jsxs)(Zd,{children:[(0,_n.jsx)(eu,{children:"Premium Features"}),(0,_n.jsxs)(ru,{children:[(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isWebScraping,onChange:e=>a("isWebScraping",e.target.checked)}),(0,_n.jsx)(ou,{children:"Web Scraping"})]}),(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isAdvanceAi,onChange:e=>a("isAdvanceAi",e.target.checked)}),(0,_n.jsx)(ou,{children:"Advanced AI"})]}),(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isApiAccess,onChange:e=>a("isApiAccess",e.target.checked)}),(0,_n.jsx)(ou,{children:"API Access"})]}),(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isCustomBranding,onChange:e=>a("isCustomBranding",e.target.checked)}),(0,_n.jsx)(ou,{children:"Custom Branding"})]})]})]}),(0,_n.jsx)(Zd,{children:(0,_n.jsxs)(iu,{children:[(0,_n.jsx)(au,{type:"checkbox",checked:r.isActive,onChange:e=>a("isActive",e.target.checked)}),(0,_n.jsx)(ou,{children:"Active Plan"})]})}),(0,_n.jsxs)(su,{children:[(0,_n.jsx)(lu,{type:"button",onClick:n,children:"Cancel"}),(0,_n.jsx)(cu,{type:"submit",disabled:s||!r.subscriptionPlanName,children:s?"Updating...":"Update Plan"})]})]})]})}):null},bu=e=>{let{isOpen:t,onClose:n,planToDelete:r,onConfirm:i,isDeleting:a}=e;return t?(0,_n.jsx)(du,{onClick:n,children:(0,_n.jsxs)(uu,{onClick:e=>e.stopPropagation(),children:[(0,_n.jsx)(pu,{children:"Delete Subscription Plan"}),(0,_n.jsx)("br",{}),(0,_n.jsxs)(fu,{children:['Are you sure you want to delete the "',null===r||void 0===r?void 0:r.subscriptionPlanName,'" plan? This action cannot be undone.']}),(0,_n.jsx)("br",{}),(0,_n.jsxs)(hu,{children:[(0,_n.jsx)(mu,{className:"cancel",onClick:n,disabled:a,children:"No, Cancel"}),(0,_n.jsx)(mu,{className:"confirm",onClick:i,disabled:a,children:a?"Deleting...":"Yes, Delete"})]})]})}):null},yu=()=>{const[e,n]=(0,t.useState)([]),[r,i]=(0,t.useState)(!0),[a,o]=(0,t.useState)(null),[s,l]=(0,t.useState)(!1),[c,d]=(0,t.useState)(!1),[u,p]=(0,t.useState)(!1),[f,h]=(0,t.useState)(!1),[m,x]=(0,t.useState)(null),[g,b]=(0,t.useState)(!1),[y,v]=(0,t.useState)(!1),[_,w]=(0,t.useState)(null),[P,A]=(0,t.useState)({page:1,limit:10,total:0,totalPages:0}),[S,C]=(0,t.useState)({subscriptionPlanName:"",companyCount:1,price:0,dailyQuestionCount:100,maxDocSize:10,maxQuestionListing:10,supportLevel:"None",analyticsLevel:"None",isWebScraping:!1,isAdvanceAi:!1,isApiAccess:!1,isCustomBranding:!1,teamMemberCount:1,isActive:!0}),E=new Fn;(0,t.useEffect)(()=>{Ra("/login",!0)},[]);const T=async function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:10;try{i(!0),o(null);const r=await E.getAllSubscriptionPlans({page:e,limit:t});r.ok?(n(r.data.subscriptionPlans||[]),A({page:parseInt(r.data.page)||e,limit:parseInt(r.data.limit)||t,total:r.data.total||0,totalPages:r.data.totalPages||0})):o(r.data.message||"Failed to fetch subscription plans")}catch(r){console.error("Error fetching plans:",r),o(r.message||"An error occurred while fetching subscription plans")}finally{i(!1)}};(0,t.useEffect)(()=>{T()},[]);const k=e=>{e>=1&&e<=P.totalPages&&T(e,P.limit)},j=(0,t.useCallback)((e,t)=>{C(n=>({...n,[e]:t}))},[]),R=(0,t.useCallback)((e,t)=>{C(n=>({...n,[e]:t}))},[]),N=(0,t.useCallback)(()=>{l(!1)},[]),I=(0,t.useCallback)(()=>{b(!1),w(null),C({subscriptionPlanName:"",companyCount:1,price:0,dailyQuestionCount:100,maxDocSize:10,maxQuestionListing:10,supportLevel:"None",analyticsLevel:"None",isWebScraping:!1,isAdvanceAi:!1,isApiAccess:!1,isCustomBranding:!1,teamMemberCount:1,isActive:!0})},[]);return(0,_n.jsxs)(Ml,{children:[(0,_n.jsx)(Cd,{}),(0,_n.jsxs)(md,{children:[(0,_n.jsxs)(fd,{children:[(0,_n.jsx)(hd,{children:"Subscription Plans"}),(0,_n.jsx)(Dd,{className:"edit",style:{background:"rgb(8, 129, 255)",flex:"none",whiteSpace:"nowrap"},onClick:()=>l(!0),children:"+ Create Plan"})]}),(0,_n.jsx)("br",{}),r&&(0,_n.jsx)(Yd,{children:(0,_n.jsx)("p",{children:"Loading subscription plans..."})}),a&&(0,_n.jsxs)(Bd,{children:[(0,_n.jsxs)("p",{children:["Error: ",a]}),(0,_n.jsx)(Dd,{className:"view",onClick:()=>T(),children:"Retry"})]}),!r&&!a&&0===e.length&&(0,_n.jsxs)(Hd,{children:[(0,_n.jsx)("p",{children:"No subscription plans found."}),(0,_n.jsx)("p",{children:"Create your first subscription plan to get started."})]}),!r&&!a&&e.length>0&&(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(Ed,{children:e.map(e=>(0,_n.jsxs)(Td,{children:[(0,_n.jsxs)(kd,{children:[(0,_n.jsxs)(jd,{children:[(0,_n.jsx)(Rd,{children:e.subscriptionPlanName}),(0,_n.jsx)(Nd,{active:e.isActive,children:e.isActive?"Active":"Inactive"})]}),(0,_n.jsxs)(Id,{children:[e.price.toLocaleString("en-NG",{style:"currency",currency:"NGN",minimumFractionDigits:2}),(0,_n.jsx)(Od,{children:"/month"})]}),(0,_n.jsxs)(zd,{children:[e.subscriptionPlanName," plan with ",e.dailyQuestionCount," daily questions"]}),(0,_n.jsxs)(Ld,{children:[(0,_n.jsxs)(Ud,{className:"highlight",children:[e.companyCount," company",e.companyCount>1?"s":""]}),(0,_n.jsxs)(Ud,{className:"highlight",children:[e.dailyQuestionCount," daily questions"]}),(0,_n.jsxs)(Ud,{children:[e.maxDocSize,"MB max document size"]}),(0,_n.jsxs)(Ud,{children:[e.teamMemberCount," team member",e.teamMemberCount>1?"s":""]}),(0,_n.jsxs)(Ud,{children:[e.maxQuestionListing," question listings"]}),(0,_n.jsxs)(Ud,{children:[e.supportLevel," support"]}),e.isWebScraping&&(0,_n.jsx)(Ud,{children:"Web scraping"}),e.isAdvanceAi&&(0,_n.jsx)(Ud,{children:"Advanced AI"}),e.isApiAccess&&(0,_n.jsx)(Ud,{children:"API access"}),e.isCustomBranding&&(0,_n.jsx)(Ud,{children:"Custom branding"}),(0,_n.jsxs)(Ud,{children:[e.analyticsLevel," analytics"]})]})]}),(0,_n.jsxs)(Md,{children:[(0,_n.jsx)(Dd,{className:"edit",onClick:()=>(e=>{w(e),C({subscriptionPlanName:e.subscriptionPlanName||"",companyCount:e.companyCount||1,price:e.price||0,dailyQuestionCount:e.dailyQuestionCount||100,maxDocSize:e.maxDocSize||10,maxQuestionListing:e.maxQuestionListing||10,supportLevel:e.supportLevel||"None",analyticsLevel:e.analyticsLevel||"None",isWebScraping:e.isWebScraping||!1,isAdvanceAi:e.isAdvanceAi||!1,isApiAccess:e.isApiAccess||!1,isCustomBranding:e.isCustomBranding||!1,teamMemberCount:e.teamMemberCount||1,isActive:void 0===e.isActive||e.isActive}),b(!0)})(e),children:"Edit"}),(0,_n.jsx)(Dd,{className:"delete",onClick:()=>(e=>{x(e),p(!0)})(e),children:"Delete"})]})]},e._id))}),P.totalPages<=1?null:(0,_n.jsxs)(Fd,{children:[(0,_n.jsx)(Qd,{onClick:()=>k(P.page-1),disabled:P.page<=1,children:"Previous"}),(0,_n.jsxs)($d,{children:["Page ",P.page," of ",P.totalPages," (",P.total," total plans)"]}),(0,_n.jsx)(Qd,{onClick:()=>k(P.page+1),disabled:P.page>=P.totalPages,children:"Next"})]})]})]}),(0,_n.jsx)(xu,{isOpen:s,onClose:N,formData:S,onInputChange:j,onCheckboxChange:R,onSubmit:async e=>{e.preventDefault(),d(!0);try{const e=await E.createSubscriptionPlan(S);e.ok?(l(!1),C({subscriptionPlanName:"",companyCount:1,price:0,dailyQuestionCount:100,maxDocSize:10,maxQuestionListing:10,supportLevel:"None",analyticsLevel:"None",isWebScraping:!1,isAdvanceAi:!1,isApiAccess:!1,isCustomBranding:!1,teamMemberCount:1,isActive:!0}),T(P.page,P.limit)):alert(e.data.message||"Failed to create subscription plan")}catch(t){console.error("Error creating plan:",t),alert(t.message||"An error occurred while creating the plan")}finally{d(!1)}},isCreating:c}),(0,_n.jsx)(bu,{isOpen:u,onClose:()=>{p(!1),x(null)},planToDelete:m,onConfirm:async()=>{if(m){h(!0);try{const e=await E.deleteSubscriptionPlan(m._id);e.ok?(p(!1),x(null),T(P.page,P.limit)):alert(e.data.message||"Failed to delete subscription plan")}catch(e){console.error("Error deleting plan:",e),alert(e.message||"An error occurred while deleting the plan")}finally{h(!1)}}},isDeleting:f}),(0,_n.jsx)(gu,{isOpen:g,onClose:I,formData:S,onInputChange:j,onCheckboxChange:R,onSubmit:async e=>{if(e.preventDefault(),_){v(!0);try{const e=await E.updateSubscriptionPlan(_._id,S);if(e.ok)b(!1),w(null),C({subscriptionPlanName:"",companyCount:1,price:0,dailyQuestionCount:100,maxDocSize:10,maxQuestionListing:10,supportLevel:"None",analyticsLevel:"None",isWebScraping:!1,isAdvanceAi:!1,isApiAccess:!1,isCustomBranding:!1,teamMemberCount:1,isActive:!0}),T(P.page,P.limit);else{var t;const n=(null===(t=e.data)||void 0===t?void 0:t.message)||"Failed to update subscription plan";console.error("Update failed:",n),alert(`Update failed: ${n}`)}}catch(n){console.error("Error updating plan:",n),alert("An error occurred while updating the plan")}finally{v(!1)}}},isEditing:y})]})},vu=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`,_u=()=>((0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,_n.jsx)(Ml,{children:(0,_n.jsxs)(vu,{children:[(0,_n.jsx)("h2",{children:"Payments Management"}),(0,_n.jsx)("p",{children:"This page will contain the payments management interface."}),(0,_n.jsx)("p",{children:"Features to be implemented:"}),(0,_n.jsxs)("ul",{children:[(0,_n.jsx)("li",{children:"View payment transactions"}),(0,_n.jsx)("li",{children:"Process refunds"}),(0,_n.jsx)("li",{children:"Generate payment reports"}),(0,_n.jsx)("li",{children:"Manage payment methods"}),(0,_n.jsx)("li",{children:"Handle payment disputes"})]})]})})),wu=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`,Pu=()=>((0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,_n.jsx)(Ml,{children:(0,_n.jsxs)(wu,{children:[(0,_n.jsx)("h2",{children:"Users Management"}),(0,_n.jsx)("p",{children:"This page will contain the users management interface."}),(0,_n.jsx)("p",{children:"Features to be implemented:"}),(0,_n.jsxs)("ul",{children:[(0,_n.jsx)("li",{children:"View all user accounts"}),(0,_n.jsx)("li",{children:"Edit user information"}),(0,_n.jsx)("li",{children:"Manage user roles and permissions"}),(0,_n.jsx)("li",{children:"Suspend/activate user accounts"}),(0,_n.jsx)("li",{children:"View user activity logs"})]})]})})),Au=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`,Su=()=>((0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,_n.jsx)(Ml,{children:(0,_n.jsxs)(Au,{children:[(0,_n.jsx)("h2",{children:"Companies Management"}),(0,_n.jsx)("p",{children:"This page will contain the companies management interface."}),(0,_n.jsx)("p",{children:"Features to be implemented:"}),(0,_n.jsxs)("ul",{children:[(0,_n.jsx)("li",{children:"View all company accounts"}),(0,_n.jsx)("li",{children:"Edit company information"}),(0,_n.jsx)("li",{children:"Manage company subscriptions"}),(0,_n.jsx)("li",{children:"View company analytics"}),(0,_n.jsx)("li",{children:"Manage company knowledge bases"})]})]})})),Cu=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`,Eu=()=>((0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,_n.jsx)(Ml,{children:(0,_n.jsxs)(Cu,{children:[(0,_n.jsx)("h2",{children:"Chats Management"}),(0,_n.jsx)("p",{children:"This page will contain the chats management interface."}),(0,_n.jsx)("p",{children:"Features to be implemented:"}),(0,_n.jsxs)("ul",{children:[(0,_n.jsx)("li",{children:"View all chat conversations"}),(0,_n.jsx)("li",{children:"Monitor chat performance"}),(0,_n.jsx)("li",{children:"Review chat quality"}),(0,_n.jsx)("li",{children:"Export chat data"}),(0,_n.jsx)("li",{children:"Manage chat settings"})]})]})})),Tu=pn.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`,ku=()=>((0,t.useEffect)(()=>{Ra("/login",!0)},[]),(0,_n.jsx)(Ml,{children:(0,_n.jsxs)(Tu,{children:[(0,_n.jsx)("h2",{children:"User Subscriptions Management"}),(0,_n.jsx)("p",{children:"This page will contain the user subscriptions management interface."}),(0,_n.jsx)("p",{children:"Features to be implemented:"}),(0,_n.jsxs)("ul",{children:[(0,_n.jsx)("li",{children:"View all user subscriptions"}),(0,_n.jsx)("li",{children:"Manage subscription status"}),(0,_n.jsx)("li",{children:"Handle subscription upgrades/downgrades"}),(0,_n.jsx)("li",{children:"Process subscription cancellations"}),(0,_n.jsx)("li",{children:"Generate subscription reports"})]})]})})),ju=e=>{let{children:t}=e;const n=Hn.isAuthenticated(),r=Hn.getUserRole();return n?"admin"!==r?(0,_n.jsx)(he,{to:"/dashboard",replace:!0}):t:(0,_n.jsx)(he,{to:"/login",replace:!0})},Ru=pn.div`
  margin-left: ${e=>e.isAdminRoute?"280px":"0"};
  transition: margin-left 0.3s ease;
  min-height: 100vh;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`,Nu=e=>{let{children:t}=e;const n=q(),r=n.pathname.startsWith("/admin"),i="/dashboard"===n.pathname,a="/upgrade-plan"===n.pathname,o="admin"===Hn.getUserRole()&&(r||i||a);return(0,_n.jsx)(Ru,{isAdminRoute:o,children:t})},Iu=()=>"/about-us"!==q().pathname?(0,_n.jsx)(rr,{}):null;const Ou=function(){const e=e=>{let{children:t}=e;return Hn.isAuthenticated()?t:(window.location.href="/login",null)};return(0,_n.jsxs)(Ce,{children:[(0,_n.jsx)(vn,{}),(0,_n.jsx)(Iu,{}),(0,_n.jsx)(Nu,{children:(0,_n.jsxs)(ge,{children:[(0,_n.jsx)(me,{path:"/",element:(0,_n.jsx)(ci,{})}),(0,_n.jsx)(me,{path:"/signup",element:(0,_n.jsx)(zi,{})}),(0,_n.jsx)(me,{path:"/login",element:(0,_n.jsx)(Xi,{})}),(0,_n.jsx)(me,{path:"/verify-token/:userId",element:(0,_n.jsx)(da,{})}),(0,_n.jsx)(me,{path:"/dashboard",element:(0,_n.jsx)(zo,{})}),(0,_n.jsx)(me,{path:"/create-company",element:(0,_n.jsx)(e,{children:(0,_n.jsx)(qo,{})})}),(0,_n.jsx)(me,{path:"/upload-knowledge-base/:companyId",element:(0,_n.jsx)(ms,{})}),(0,_n.jsx)(me,{path:"/about-us",element:(0,_n.jsx)(Qs,{})}),(0,_n.jsx)(me,{path:"/company-chats/:companyId",element:(0,_n.jsx)(Ll,{})}),(0,_n.jsx)(me,{path:"/upgrade-plan",element:(0,_n.jsx)(Pc,{})}),(0,_n.jsx)(me,{path:"/verify-payment",element:(0,_n.jsx)(zc,{})}),(0,_n.jsx)(me,{path:"/subscription-history",element:(0,_n.jsx)(pd,{})}),(0,_n.jsx)(me,{path:"/admin/subscription-plans",element:(0,_n.jsx)(ju,{children:(0,_n.jsx)(yu,{})})}),(0,_n.jsx)(me,{path:"/admin/payments",element:(0,_n.jsx)(ju,{children:(0,_n.jsx)(_u,{})})}),(0,_n.jsx)(me,{path:"/admin/users",element:(0,_n.jsx)(ju,{children:(0,_n.jsx)(Pu,{})})}),(0,_n.jsx)(me,{path:"/admin/companies",element:(0,_n.jsx)(ju,{children:(0,_n.jsx)(Su,{})})}),(0,_n.jsx)(me,{path:"/admin/chats",element:(0,_n.jsx)(ju,{children:(0,_n.jsx)(Eu,{})})}),(0,_n.jsx)(me,{path:"/admin/user-subscriptions",element:(0,_n.jsx)(ju,{children:(0,_n.jsx)(ku,{})})})]})})]})};i.createRoot(document.getElementById("root")).render((0,_n.jsx)(t.StrictMode,{children:(0,_n.jsx)(Ou,{})}))})()})();
//# sourceMappingURL=main.b8bedcb1.js.map