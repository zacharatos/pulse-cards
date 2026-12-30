function e(e,t,i,o){var n,a=arguments.length,r=a<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,o);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(a<3?n(r):a>3?n(t,i,r):n(t,i))||r);return a>3&&r&&Object.defineProperty(t,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),n=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(t,e))}return e}toString(){return this.cssText}};const r=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,o)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new a(i,e,o)},s=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,o))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:u,getOwnPropertySymbols:p,getPrototypeOf:h}=Object,m=globalThis,_=m.trustedTypes,g=_?_.emptyScript:"",f=m.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!c(e,t),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(e,i,t);void 0!==o&&l(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){const{get:o,set:n}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:o,set(t){const a=o?.call(this);n?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=h(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...u(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,o)=>{if(i)e.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of o){const o=document.createElement("style"),n=t.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=i.cssText,e.appendChild(o)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(void 0!==o&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,o=i._$Eh.get(e);if(void 0!==o&&this._$Em!==o){const e=i.getPropertyOptions(o),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=o;const a=n.fromAttribute(t,e.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(e,t,i,o=!1,n){if(void 0!==e){const a=this.constructor;if(!1===o&&(n=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??y)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:n},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==n||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===o&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,o=this[t];!0!==e||this._$AL.has(t)||void 0===o||this.C(t,void 0,i,o)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,k=e=>e,A=$.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+E,N=`<${M}>`,T=document,z=()=>T.createComment(""),P=e=>null===e||"object"!=typeof e&&"function"!=typeof e,O=Array.isArray,L="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,I=/>/g,R=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,q=/"/g,U=/^(?:script|style|textarea|title)$/i,F=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),W=F(1),B=F(2),Y=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),V=new WeakMap,X=T.createTreeWalker(T,129);function K(e,t){if(!O(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,o=[];let n,a=2===t?"<svg>":3===t?"<math>":"",r=D;for(let t=0;t<i;t++){const i=e[t];let s,c,l=-1,d=0;for(;d<i.length&&(r.lastIndex=d,c=r.exec(i),null!==c);)d=r.lastIndex,r===D?"!--"===c[1]?r=j:void 0!==c[1]?r=I:void 0!==c[2]?(U.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=R):void 0!==c[3]&&(r=R):r===R?">"===c[0]?(r=n??D,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,s=c[1],r=void 0===c[3]?R:'"'===c[3]?q:H):r===q||r===H?r=R:r===j||r===I?r=D:(r=R,n=void 0);const u=r===R&&e[t+1].startsWith("/>")?" ":"";a+=r===D?i+N:l>=0?(o.push(s),i.slice(0,l)+C+i.slice(l)+E+u):i+E+(-2===l?t:u)}return[K(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),o]};class Z{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let n=0,a=0;const r=e.length-1,s=this.parts,[c,l]=J(e,t);if(this.el=Z.createElement(c,i),X.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(o=X.nextNode())&&s.length<r;){if(1===o.nodeType){if(o.hasAttributes())for(const e of o.getAttributeNames())if(e.endsWith(C)){const t=l[a++],i=o.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);s.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?oe:"?"===r[1]?ne:"@"===r[1]?ae:ie}),o.removeAttribute(e)}else e.startsWith(E)&&(s.push({type:6,index:n}),o.removeAttribute(e));if(U.test(o.tagName)){const e=o.textContent.split(E),t=e.length-1;if(t>0){o.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)o.append(e[i],z()),X.nextNode(),s.push({type:2,index:++n});o.append(e[t],z())}}}else if(8===o.nodeType)if(o.data===M)s.push({type:2,index:n});else{let e=-1;for(;-1!==(e=o.data.indexOf(E,e+1));)s.push({type:7,index:n}),e+=E.length-1}n++}}static createElement(e,t){const i=T.createElement("template");return i.innerHTML=e,i}}function Q(e,t,i=e,o){if(t===Y)return t;let n=void 0!==o?i._$Co?.[o]:i._$Cl;const a=P(t)?void 0:t._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(e),n._$AT(e,i,o)),void 0!==o?(i._$Co??=[])[o]=n:i._$Cl=n),void 0!==n&&(t=Q(e,n._$AS(e,t.values),n,o)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,o=(e?.creationScope??T).importNode(t,!0);X.currentNode=o;let n=X.nextNode(),a=0,r=0,s=i[0];for(;void 0!==s;){if(a===s.index){let t;2===s.type?t=new te(n,n.nextSibling,this,e):1===s.type?t=new s.ctor(n,s.name,s.strings,this,e):6===s.type&&(t=new re(n,this,e)),this._$AV.push(t),s=i[++r]}a!==s?.index&&(n=X.nextNode(),a++)}return X.currentNode=T,o}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,o){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),P(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==Y&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>O(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&P(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,o="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(t);else{const e=new ee(o,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=V.get(e.strings);return void 0===t&&V.set(e.strings,t=new Z(e)),t}k(e){O(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,o=0;for(const n of e)o===t.length?t.push(i=new te(this.O(z()),this.O(z()),this,this.options)):i=t[o],i._$AI(n),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,n){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,o){const n=this.strings;let a=!1;if(void 0===n)e=Q(this,e,t,0),a=!P(e)||e!==this._$AH&&e!==Y,a&&(this._$AH=e);else{const o=e;let r,s;for(e=n[0],r=0;r<n.length-1;r++)s=Q(this,o[i+r],t,r),s===Y&&(s=this._$AH[r]),a||=!P(s)||s!==this._$AH[r],s===G?e=G:e!==G&&(e+=(s??"")+n[r+1]),this._$AH[r]=s}a&&!o&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class oe extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class ne extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class ae extends ie{constructor(e,t,i,o,n){super(e,t,i,o,n),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??G)===Y)return;const i=this._$AH,o=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==G&&(i===G||o);o&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const se=$.litHtmlPolyfillSupport;se?.(Z,te),($.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;let le=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const o=i?.renderBefore??t;let n=o._$litPart$;if(void 0===n){const e=i?.renderBefore??null;o._$litPart$=n=new te(t.insertBefore(z(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Y}};le._$litElement$=!0,le.finalized=!0,ce.litElementHydrateSupport?.({LitElement:le});const de=ce.litElementPolyfillSupport;de?.({LitElement:le}),(ce.litElementVersions??=[]).push("4.2.2");const ue={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:y},pe=(e=ue,t,i)=>{const{kind:o,metadata:n}=i;let a=globalThis.litPropertyMetadata.get(n);if(void 0===a&&globalThis.litPropertyMetadata.set(n,a=new Map),"setter"===o&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===o){const{name:o}=i;return{set(i){const n=t.get.call(this);t.set.call(this,i),this.requestUpdate(o,n,e,!0,i)},init(t){return void 0!==t&&this.C(o,void 0,e,t),t}}}if("setter"===o){const{name:o}=i;return function(i){const n=this[o];t.call(this,i),this.requestUpdate(o,n,e,!0,i)}}throw Error("Unsupported decorator location: "+o)};function he(e){return(t,i)=>"object"==typeof i?pe(e,t,i):((e,t,i)=>{const o=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),o?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function me(e){return he({...e,state:!0,attribute:!1})}const _e=1,ge=6,fe=e=>(...t)=>({_$litDirective$:e,values:t});let ve=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const be=fe(class extends ve{constructor(e){if(super(e),e.type!==_e||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e)));for(const e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}const i=e.element.classList;for(const e of this.st)e in t||(i.remove(e),this.st.delete(e));for(const e in t){const o=!!t[e];o===this.st.has(e)||this.nt?.has(e)||(o?(i.add(e),this.st.add(e)):(i.remove(e),this.st.delete(e)))}return Y}}),ye={},we=fe(class extends ve{constructor(){super(...arguments),this.key=G}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(((e,t=ye)=>{e._$AH=t})(e),this.key=t),i}}),xe="important",$e=" !"+xe,ke=fe(class extends ve{constructor(e){if(super(e),e.type!==_e||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const o=e[i];return null==o?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){const{style:i}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?i.removeProperty(e):i[e]=null);for(const e in t){const o=t[e];if(null!=o){this.ft.add(e);const t="string"==typeof o&&o.endsWith($e);e.includes("-")||t?i.setProperty(e,t?o.slice(0,-11):o,t?xe:""):i[e]=o}}return Y}}),Ae={active:!1,include:new Set,exclude:new Set,match:"any",fromDevice:!0,includeNames:[]};function Se(e){return(Array.isArray(e)?e:null==e?[]:[e]).map(e=>String(e).trim()).filter(Boolean)}function Ce(e){return!!e&&(Se(e.include).length>0||Se(e.exclude).length>0)}function Ee(e,t){if(!t)return e;const i=t.find(t=>t.label_id===e);if(i)return i.label_id;const o=e.toLowerCase(),n=t.find(e=>e.name.toLowerCase()===o);return n?n.label_id:e}function Me(e,t){if(!Ce(e))return Ae;const i=Se(e.include),o=Se(e.exclude);return{active:!0,include:new Set(i.map(e=>Ee(e,t))),exclude:new Set(o.map(e=>Ee(e,t))),match:"all"===e.match?"all":"any",fromDevice:!1!==e.from_device,includeNames:i}}function Ne(e,t,i){if(!i.active)return!0;const o=new Set(e??[]);if(i.fromDevice)for(const e of t??[])o.add(e);for(const e of i.exclude)if(o.has(e))return!1;if(0===i.include.size)return!0;const n=[...i.include];return"all"===i.match?n.every(e=>o.has(e)):n.some(e=>o.has(e))}let Te;const ze=["moisture","smoke","gas","carbon_monoxide","safety","problem","tamper"],Pe=["alerts","motion","doors","windows","climate","lights","switches","fans","covers","locks","media","batteries"],Oe=["motion","doors","windows"],Le=["illuminance","aqi","carbon_dioxide","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","nitrogen_monoxide","nitrous_oxide","ozone","sulphur_dioxide","pressure","power","energy","sound_pressure"],De=new Set(["power","energy","gas","water","current"]),je=new Set(["unavailable","unknown"]);function Ie(e,t,i=[],o=Ae){const n=[],a=[];let r=0;const s=new Set(i);for(const i of Object.values(e.entities||{})){if(i.hidden||s.has(i.entity_id))continue;if(!e.states[i.entity_id])continue;const c=i.device_id?e.devices?.[i.device_id]:void 0;if((i.area_id??c?.area_id)!==t)continue;if("config"===i.entity_category)continue;const l="diagnostic"!==i.entity_category;l&&r++,Ne(i.labels,c?.labels,o)&&(a.push(i.entity_id),l&&n.push(i.entity_id))}return{primary:n,withDiagnostic:a,unfilteredCount:r}}const Re=e=>e.split(".")[0],He=e=>e.attributes.device_class,qe=e=>!!e&&!je.has(e.state);function Ue(e,t,i){return t.filter(t=>{const o=e.states[t];return"binary_sensor"===Re(t)&&!!o&&i.includes(He(o)??"")})}function Fe(e,t,i,o){const n=i.filter(t=>{const i=e.states[t];return qe(i)&&o(i)});let a;for(const t of i){const i=Date.parse(e.states[t]?.last_changed??"");!Number.isNaN(i)&&(void 0===a||i>a)&&(a=i)}return{id:t,entities:i,active:n,lastChanged:a}}function We(e,t,i){const o=i.primary,n=e=>o.filter(t=>Re(t)===e),a={},r=e=>{e.entities.length&&(a[e.id]=e)},s=t.presence_entities?.length?t.presence_entities.filter(t=>e.states[t]):Ue(e,o,["occupancy","presence"]),c=Ue(e,o,["motion"]);r(Fe(e,"presence",s.length?s:c,e=>["on","home","detected"].includes(e.state))),r(Fe(e,"motion",c,e=>"on"===e.state)),r(Fe(e,"doors",Ue(e,o,["door","garage_door","opening"]),e=>"on"===e.state)),r(Fe(e,"windows",Ue(e,o,["window"]),e=>"on"===e.state)),r(Fe(e,"covers",n("cover"),e=>["open","opening"].includes(e.state))),r(Fe(e,"locks",n("lock"),e=>["unlocked","open","opening","jammed"].includes(e.state))),r(Fe(e,"lights",n("light"),e=>"on"===e.state)),r(Fe(e,"fans",n("fan"),e=>"on"===e.state)),r(Fe(e,"switches",n("switch"),e=>"on"===e.state)),r(Fe(e,"media",n("media_player"),e=>"playing"===e.state)),r(Fe(e,"climate",n("climate"),e=>["heating","cooling","drying","fan"].includes(String(e.attributes.hvac_action??""))||!e.attributes.hvac_action&&"off"!==e.state)),r(Fe(e,"alerts",Ue(e,o,t.alert_classes??ze),e=>"on"===e.state));const l=t.battery_threshold??20,d=i.withDiagnostic.filter(t=>{const i=e.states[t];return"battery"===He(i)&&("sensor"===Re(t)||"binary_sensor"===Re(t))});return r(Fe(e,"batteries",d,e=>"binary_sensor"===Re(e.entity_id)?"on"===e.state:Number(e.state)<=l)),a}function Be(e,t,i,o){if(o&&e.states[o]){const t=e.states[o],n=Number(t.state);if(!qe(t)||Number.isNaN(n))return;return{deviceClass:i,value:n,unit:String(t.attributes.unit_of_measurement??""),entities:[o]}}const n=t.primary.map(t=>e.states[t]).filter(e=>"sensor"===Re(e.entity_id)&&He(e)===i&&qe(e)&&!Number.isNaN(Number(e.state)));if(!n.length)return;const a=String(n[0].attributes.unit_of_measurement??""),r=n.filter(e=>String(e.attributes.unit_of_measurement??"")===a),s=r.map(e=>Number(e.state)),c=De.has(i)?s.reduce((e,t)=>e+t,0):function(e){const t=[...e].sort((e,t)=>e-t),i=Math.floor(t.length/2);return t.length%2?t[i]:(t[i-1]+t[i])/2}(s);return{deviceClass:i,value:c,unit:a,entities:r.map(e=>e.entity_id)}}function Ye(e,t=[]){const i=[];for(const o of t){const t=e.states[o];if(!t)continue;const n=Number(t.state);qe(t)&&""!==t.state&&!Number.isNaN(n)&&i.push({deviceClass:He(t)??"",value:n,unit:String(t.attributes.unit_of_measurement??""),entities:[o]})}return i}function Ge(e,t,i){const[o,n]=Array.isArray(t)?t:[t?.min??i[0],t?.max??i[1]];return e<o?"low":e>n?"high":"ok"}const Ve=["alerts","batteries","locks","doors","windows","lights","climate","media","covers","fans","switches","motion"];function Xe(e,t){if(t<=0)return{shown:e,hidden:[]};const i=e=>{const t=Ve.indexOf(e.group);return t<0?Ve.length:t},o=e=>e.map((e,t)=>({c:e,i:t,r:i(e)})).sort((e,t)=>e.r-t.r||e.i-t.i).map(e=>e.c),n=o(e.filter(e=>e.active)),a=o(e.filter(e=>!e.active));return n.length>t+1?{shown:n.slice(0,t),hidden:n.slice(t)}:{shown:[...n,...a.slice(0,Math.max(0,t-n.length))],hidden:[]}}const Ke=/ceiling|main|overhead|central|chandelier|κεντρικ|ταβάν|οροφ/i,Je=["light","switch","input_boolean"];function Ze(e,t,i){if(!1===t.link_main_light)return;if(t.main_light)return e.states[t.main_light]?t.main_light:void 0;const o=i.primary.filter(e=>"light"===Re(e));return 1===o.length?o[0]:o.find(t=>Ke.test(`${t} ${e.states[t]?.attributes.friendly_name??""}`))}function Qe(e){if(null==e||""===e||"boolean"==typeof e)return;const t=Number(e);return Number.isFinite(t)?t:void 0}function et(e,t){if(!Array.isArray(e)||e.length<t)return;const i=e.slice(0,t).map(Qe);return i.every(e=>void 0!==e)?i:void 0}function tt(e){if(!e||"on"!==e.state)return;const t=e.attributes,i=et(t.rgb_color,3)??et(t.rgbw_color,3)??et(t.rgbww_color,3);if(i)return[it(i[0]),it(i[1]),it(i[2])];const o=Qe(t.color_temp_kelvin);if(void 0!==o&&o>0)return ot(o);const n=Qe(t.color_temp);if(void 0!==n&&n>0)return ot(1e6/n);const a=et(t.hs_color,2);if(a)return function(e,t){const i=t/100,o=t=>{const o=(t+e/60)%6;return 255*(1-i*Math.max(0,Math.min(o,4-o,1)))};return[it(o(5)),it(o(3)),it(o(1))]}(a[0],a[1]);const r=et(t.xy_color,2);return r?function(e,t){if(t<=0)return[255,255,255];const i=e/t,o=(1-e-t)/t,n=[3.2406*i-1.5372-.4986*o,.9689*-i+1.8758+.0415*o,.0557*i-.204+1.057*o].map(e=>Math.max(0,e)),a=n.map(e=>e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055),r=Math.max(...a,1e-6);return[it(a[0]/r*255),it(a[1]/r*255),it(a[2]/r*255)]}(r[0],r[1]):void 0}function it(e){return Math.max(0,Math.min(255,Math.round(e)))}function ot(e){const t=e/100,i=t<=66?255:329.698727446*Math.pow(t-60,-.1332047592),o=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*Math.pow(t-60,-.0755148492),n=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;return[it(i),it(o),it(n)]}const nt={occupied:"Occupied",clear:"Clear",motion:"Motion",no_motion:"No motion",door_open:"{n} door open",doors_open:"{n} doors open",doors_closed:"Doors closed",window_open:"{n} window open",windows_open:"{n} windows open",windows_closed:"Windows closed",cover_open:"{n} cover open",covers_open_n:"{n} covers open",covers_closed:"Covers closed",lock_unlocked:"{n} unlocked",locks_locked:"Locked",light_on:"{n} light on",lights_on_n:"{n} lights on",more_n:"{n} more",lights_off_all:"Lights off",fan_on:"{n} fan on",fans_on_n:"{n} fans on",fans_off_all:"Fans off",media_playing:"Playing",media_idle:"Media idle",climate_heating:"Heating",climate_cooling:"Cooling",climate_drying:"Drying",climate_fan:"Fan",climate_idle:"Idle",climate_off:"Climate off",alert:"Alert",alerts_n:"{n} alerts",battery_low:"{n} low battery",batteries_low:"{n} low batteries",for:"for {t}",since_now:"just now",last_run:"Last run: {ago}",area_not_found:'Area "{area}" was not found.',no_label_match:"No entity in this area has the label {labels}. Add it in Settings → Areas, labels & zones → Labels.",pick_area:"Pick an area in the card editor.",switch_on:"{n} switch on",switches_on_n:"{n} switches on",switches_off_all:"Switches off",turn_all_on:"All on",turn_all_off:"All off",open_all:"Open all",close_all:"Close all",pause_all:"Pause all",n_of_m_active:"{n} of {m} active",close:"Close",toggle_light:"Toggle {name}",ed_section_labels:"Filter by labels",ed_label_include:"Only show entities with these labels",ed_label_exclude:"Hide entities with these labels",ed_label_match:"An entity needs",ed_label_match_any:"At least one of the labels",ed_label_match_all:"All of the labels",ed_label_from_device:"Also use the device's labels",ed_main_light:"Main light, or the switch of a light on a relay (default: auto-detect)",ed_link_main_light:"Area icon toggles the main light",ed_top_groups:"First row (the rest go in the second row)",ed_color_temp_low:"Cold temperature color",ed_color_temp_high:"Warm temperature color",ed_color_hum_low:"Dry air color",ed_color_hum_high:"Humid air color",g_switches:"Switches & plugs",preset_lights_toggle:"Lights",preset_lights_on:"Lights on",preset_lights_off:"Lights off",preset_covers_open:"Open covers",preset_covers_close:"Close covers",preset_fans_off:"Fans off",preset_media_stop:"Stop media",preset_vacuum_area:"Vacuum",preset_everything_off:"All off",preset_scene:"Scene",preset_climate_setpoint:"Thermostat",preset_media_play_pause:"Play / pause",preset_media_play:"Play",preset_media_pause:"Pause",preset_media_next:"Next",confirm_vacuum:"Send the vacuum to clean {area}?",confirm_everything_off:"Turn off everything in {area}?",ed_area:"Area",ed_name:"Name",ed_icon:"Icon",ed_color:"Accent color",ed_layout:"Layout",ed_layout_default:"Default",ed_layout_compact:"Compact",ed_show_picture:"Show area picture",ed_show_inactive:'Show inactive groups (e.g. "Windows closed")',ed_chip_colors:"Chip colours",ed_chip_colors_state:"Only what needs attention, and lights",ed_chip_colors_category:"One colour per kind of device",ed_max_chips:"Chips on the card (0 = all; the rest open the room)",ed_section_climate:"Climate & sensors",ed_section_status:"Status & alerts",ed_section_interactions:"Card interactions",ed_section_actions:"Quick actions",ed_temperature_entity:"Temperature sensor (default: area setting or median)",ed_humidity_entity:"Humidity sensor (default: area setting or median)",ed_sensor_classes:"Extra sensor readings",ed_sensor_entities:"Readings by entity (any numeric sensor, e.g. radon)",ed_section_modes:"Room modes",ed_mode_entity:"Mode selector (input_select or select)",ed_mode_default:"Back to normal: the option a second tap on the lit mode selects",ed_show_mode_names:"Show names on the mode buttons",mode_back_to:"tap again for {mode}",sc_illuminance:"Illuminance",sc_aqi:"Air quality index",sc_carbon_dioxide:"Carbon dioxide (CO₂)",sc_pm1:"PM1",sc_pm25:"PM2.5",sc_pm10:"PM10",sc_volatile_organic_compounds:"VOC",sc_volatile_organic_compounds_parts:"VOC (parts)",sc_carbon_monoxide:"Carbon monoxide (CO)",sc_nitrogen_dioxide:"Nitrogen dioxide (NO₂)",sc_nitrogen_monoxide:"Nitrogen monoxide (NO)",sc_nitrous_oxide:"Nitrous oxide (N₂O)",sc_ozone:"Ozone (O₃)",sc_sulphur_dioxide:"Sulphur dioxide (SO₂)",sc_pressure:"Pressure",sc_power:"Power",sc_energy:"Energy",sc_sound_pressure:"Sound pressure",ed_comfort_temp_min:"Comfort temperature min",ed_comfort_temp_max:"Comfort temperature max",ed_comfort_hum_min:"Comfort humidity min",ed_comfort_hum_max:"Comfort humidity max",ed_groups:"Status groups",ed_alert_classes:"Alert device classes",ed_presence_entities:"Presence entities (default: auto-detect)",ed_exclude_entities:"Exclude entities",ed_battery_threshold:"Low battery threshold (%)",ed_tap_action:"Tap action",ed_hold_action:"Hold action",ed_double_tap_action:"Double tap action",ed_preset:"Preset",ed_preset_none:"Custom",ed_entity:"Entity",ed_add_action:"Add quick action",ed_remove:"Remove",ed_move_up:"Move up",ed_move_down:"Move down",ed_action_n:"Action {n}",ed_vacuum_hint:"Pick the vacuum entity. Uses vacuum.clean_area (HA 2026.3+), so map the vacuum's segments to areas first.",ed_preset_lights_toggle:"Lights on/off (toggle)",ed_lights_hint:'Only switches the lights {dir}. For one button that switches them on and off, pick "Lights on/off (toggle)".',ed_dir_on:"on",ed_dir_off:"off",ed_scene_hint:"Pick one of the room's scenes. The button is lit while the scene still holds (nothing it sets has changed since it ran).",ed_climate_hint:"Set a temperature, or a step such as 0.5 or -0.5 to raise or lower the set point. With neither, the button shows the set point and opens the thermostat. Without an entity it uses the room's thermostats.",ed_media_hint:"Without an entity it acts on the room's players: what is playing, or the one paused last.",ed_temperature:"Set to (°)",ed_step:"Or change by (°, e.g. 0.5 or -0.5)",room_attention:"Needs attention",room_status:"Presence & openings",room_sensors:"Sensors",room_other:"Other",room_search:"Search this room",room_grouping:"Group the room",room_by_type:"By type",room_by_device:"By device",room_no_device:"No device",room_clear_search:"Clear search",room_show_more:"Show {n} more",room_show_less:"Show less",room_no_results:"Nothing matches “{q}”",room_empty:"No entities to show in this room.",reason_low_battery:"Low battery",reason_unavailable:"Unavailable",ed_room_popup:"Open the room popup when the card is tapped",g_presence:"Presence",g_motion:"Motion",g_doors:"Doors",g_windows:"Windows",g_covers:"Covers",g_locks:"Locks",g_lights:"Lights",g_fans:"Fans",g_media:"Media",g_climate:"Climate",g_alerts:"Safety alerts",g_batteries:"Batteries"},at={en:nt,el:{occupied:"Κατειλημμένο",clear:"Άδειο",motion:"Κίνηση",no_motion:"Χωρίς κίνηση",door_open:"{n} πόρτα ανοιχτή",doors_open:"{n} πόρτες ανοιχτές",doors_closed:"Πόρτες κλειστές",window_open:"{n} παράθυρο ανοιχτό",windows_open:"{n} παράθυρα ανοιχτά",windows_closed:"Παράθυρα κλειστά",cover_open:"{n} ρολό ανοιχτό",covers_open_n:"{n} ρολά ανοιχτά",covers_closed:"Ρολά κλειστά",lock_unlocked:"{n} ξεκλείδωτη",locks_locked:"Κλειδωμένο",light_on:"{n} φως αναμμένο",lights_on_n:"{n} φώτα αναμμένα",more_n:"{n} ακόμη",ed_chip_colors:"Χρώματα ενδείξεων",ed_chip_colors_state:"Μόνο ό,τι θέλει προσοχή, και τα φώτα",ed_chip_colors_category:"Ένα χρώμα για κάθε είδος συσκευής",ed_max_chips:"Ενδείξεις στην κάρτα (0 = όλες· οι υπόλοιπες ανοίγουν το δωμάτιο)",lights_off_all:"Φώτα σβηστά",fan_on:"{n} ανεμιστήρας",fans_on_n:"{n} ανεμιστήρες",fans_off_all:"Ανεμιστήρες off",media_playing:"Αναπαραγωγή",media_idle:"Media σε αναμονή",climate_heating:"Θέρμανση",climate_cooling:"Ψύξη",climate_drying:"Αφύγρανση",climate_fan:"Ανεμιστήρας",climate_idle:"Αδρανές",climate_off:"Κλιματισμός off",alert:"Συναγερμός",alerts_n:"{n} ειδοποιήσεις",battery_low:"{n} χαμηλή μπαταρία",batteries_low:"{n} χαμηλές μπαταρίες",for:"εδώ και {t}",since_now:"μόλις τώρα",last_run:"Τελευταία φορά: {ago}",area_not_found:'Ο χώρος "{area}" δεν βρέθηκε.',no_label_match:"Καμία οντότητα σε αυτόν τον χώρο δεν έχει την ετικέτα {labels}. Πρόσθεσέ την από Ρυθμίσεις → Χώροι, ετικέτες & ζώνες → Ετικέτες.",pick_area:"Επίλεξε χώρο στον επεξεργαστή της κάρτας.",switch_on:"{n} διακόπτης on",switches_on_n:"{n} διακόπτες on",switches_off_all:"Διακόπτες off",turn_all_on:"Όλα on",turn_all_off:"Όλα off",open_all:"Άνοιγμα όλων",close_all:"Κλείσιμο όλων",pause_all:"Παύση όλων",n_of_m_active:"{n} από {m} ενεργά",close:"Κλείσιμο",toggle_light:"Εναλλαγή {name}",ed_sensor_entities:"Μετρήσεις ανά οντότητα (κάθε αριθμητικός αισθητήρας, π.χ. ραδόνιο)",ed_section_modes:"Λειτουργίες χώρου",ed_mode_entity:"Επιλογέας λειτουργίας (input_select ή select)",ed_mode_default:"Επιστροφή στο κανονικό: η επιλογή που διαλέγει το δεύτερο πάτημα στην ενεργή λειτουργία",ed_show_mode_names:"Ονόματα στα κουμπιά λειτουργιών",mode_back_to:"πάτα ξανά για {mode}",sc_illuminance:"Φωτεινότητα",sc_aqi:"Δείκτης ποιότητας αέρα",sc_carbon_dioxide:"Διοξείδιο του άνθρακα (CO₂)",sc_pm1:"PM1",sc_pm25:"PM2.5",sc_pm10:"PM10",sc_volatile_organic_compounds:"Πτητικές οργανικές ενώσεις (VOC)",sc_volatile_organic_compounds_parts:"Πτητικές οργανικές ενώσεις (VOC, μέρη)",sc_carbon_monoxide:"Μονοξείδιο του άνθρακα (CO)",sc_nitrogen_dioxide:"Διοξείδιο του αζώτου (NO₂)",sc_nitrogen_monoxide:"Μονοξείδιο του αζώτου (NO)",sc_nitrous_oxide:"Υποξείδιο του αζώτου (N₂O)",sc_ozone:"Όζον (O₃)",sc_sulphur_dioxide:"Διοξείδιο του θείου (SO₂)",sc_pressure:"Πίεση",sc_power:"Ισχύς",sc_energy:"Ενέργεια",sc_sound_pressure:"Ηχητική πίεση",g_switches:"Διακόπτες & πρίζες",preset_lights_toggle:"Φώτα",preset_lights_on:"Άναμμα φώτων",preset_lights_off:"Σβήσιμο φώτων",preset_covers_open:"Άνοιγμα ρολών",preset_covers_close:"Κλείσιμο ρολών",preset_fans_off:"Ανεμιστήρες off",preset_media_stop:"Stop media",preset_vacuum_area:"Σκούπισμα",preset_everything_off:"Όλα off",preset_scene:"Σκηνή",preset_climate_setpoint:"Θερμοστάτης",preset_media_play_pause:"Αναπαραγωγή / παύση",preset_media_play:"Αναπαραγωγή",preset_media_pause:"Παύση",preset_media_next:"Επόμενο",confirm_vacuum:"Να σκουπίσει η σκούπα τον χώρο {area};",confirm_everything_off:"Να σβήσουν όλα στον χώρο {area};",ed_preset_lights_toggle:"Φώτα on/off (εναλλαγή)",ed_lights_hint:"Μόνο {dir} τα φώτα. Για ένα κουμπί που τα ανάβει και τα σβήνει, διάλεξε «Φώτα on/off (εναλλαγή)».",ed_dir_on:"ανάβει",ed_dir_off:"σβήνει",ed_scene_hint:"Διάλεξε μία από τις σκηνές του χώρου. Το κουμπί φωτίζεται όσο η σκηνή ισχύει ακόμα (τίποτα από όσα ρυθμίζει δεν άλλαξε από τότε που έτρεξε).",ed_climate_hint:"Όρισε θερμοκρασία ή βήμα, π.χ. 0.5 ή -0.5, για να ανεβαίνει ή να κατεβαίνει η ρύθμιση. Χωρίς κανένα από τα δύο, το κουμπί δείχνει τη ρύθμιση και ανοίγει τον θερμοστάτη. Χωρίς οντότητα χρησιμοποιεί τους θερμοστάτες του χώρου.",ed_media_hint:"Χωρίς οντότητα δουλεύει με τα players του χώρου: ό,τι παίζει, αλλιώς αυτό που μπήκε τελευταίο σε παύση.",ed_temperature:"Ρύθμιση σε (°)",ed_step:"Ή αλλαγή κατά (°, π.χ. 0.5 ή -0.5)",room_attention:"Χρειάζονται προσοχή",room_status:"Παρουσία & ανοίγματα",room_sensors:"Αισθητήρες",room_other:"Άλλα",room_search:"Αναζήτηση στον χώρο",room_grouping:"Ομαδοποίηση του χώρου",room_by_type:"Ανά είδος",room_by_device:"Ανά συσκευή",room_no_device:"Χωρίς συσκευή",room_clear_search:"Καθαρισμός αναζήτησης",room_show_more:"Εμφάνιση άλλων {n}",room_show_less:"Λιγότερα",room_no_results:"Κανένα αποτέλεσμα για «{q}»",room_empty:"Δεν υπάρχουν οντότητες για εμφάνιση σε αυτόν τον χώρο.",reason_low_battery:"Χαμηλή μπαταρία",reason_unavailable:"Μη διαθέσιμο",g_presence:"Παρουσία",g_motion:"Κίνηση",g_doors:"Πόρτες",g_windows:"Παράθυρα",g_covers:"Ρολά",g_locks:"Κλειδαριές",g_lights:"Φώτα",g_fans:"Ανεμιστήρες",g_media:"Media",g_climate:"Κλιματισμός",g_alerts:"Ειδοποιήσεις ασφαλείας",g_batteries:"Μπαταρίες"},fr:{occupied:"Occupé",clear:"Libre",motion:"Mouvement",no_motion:"Aucun mouvement",door_open:"{n} porte ouverte",doors_open:"{n} portes ouvertes",doors_closed:"Portes fermées",window_open:"{n} fenêtre ouverte",windows_open:"{n} fenêtres ouvertes",windows_closed:"Fenêtres fermées",cover_open:"{n} store ouvert",covers_open_n:"{n} stores ouverts",covers_closed:"Stores fermés",lock_unlocked:"{n} déverrouillée",locks_locked:"Verrouillé",light_on:"{n} lumière allumée",lights_on_n:"{n} lumières allumées",more_n:"{n} de plus",lights_off_all:"Éteindre les lumières",fan_on:"{n} ventilateur actif",fans_on_n:"{n} ventilateurs actifs",fans_off_all:"Ventilateurs éteints",media_playing:"En lecture",media_idle:"Médias inactifs",climate_heating:"Chauffe",climate_cooling:"Refroidit",climate_drying:"Déshumidifie",climate_fan:"Ventilation",climate_idle:"Au repos",climate_off:"Thermostats éteints",alert:"Alerte",alerts_n:"{n} alertes",battery_low:"{n} pile faible",batteries_low:"{n} piles faibles",for:"depuis {t}",since_now:"à l'instant",last_run:"Dernière exécution : {ago}",area_not_found:"La pièce « {area} » est introuvable.",no_label_match:"Aucune entité de cette pièce n'a l'étiquette {labels}. Ajoutez-la dans Paramètres → Pièces, étiquettes et zones → Étiquettes.",pick_area:"Choisissez une pièce dans l'éditeur de la carte.",switch_on:"{n} interrupteur actif",switches_on_n:"{n} interrupteurs actifs",switches_off_all:"Interrupteurs éteints",turn_all_on:"Tout allumer",turn_all_off:"Tout éteindre",open_all:"Tout ouvrir",close_all:"Tout fermer",pause_all:"Tout mettre en pause",n_of_m_active:"{n} sur {m} actifs",close:"Fermer",toggle_light:"Allumer / éteindre {name}",ed_section_labels:"Filtrer par étiquettes",ed_label_include:"N'afficher que les entités avec ces étiquettes",ed_label_exclude:"Masquer les entités avec ces étiquettes",ed_label_match:"Une entité doit avoir",ed_label_match_any:"Au moins une des étiquettes",ed_label_match_all:"Toutes les étiquettes",ed_label_from_device:"Utiliser aussi les étiquettes de l'appareil",ed_main_light:"Lumière principale, ou l'interrupteur d'une lumière sur relais (par défaut : détection automatique)",ed_link_main_light:"L'icône de la pièce allume ou éteint la lumière principale",ed_top_groups:"Première rangée (les autres vont dans la deuxième)",ed_color_temp_low:"Couleur des températures froides",ed_color_temp_high:"Couleur des températures chaudes",ed_color_hum_low:"Couleur de l'air sec",ed_color_hum_high:"Couleur de l'air humide",g_switches:"Interrupteurs et prises",preset_lights_toggle:"Lumières",preset_lights_on:"Allumer",preset_lights_off:"Éteindre les lumières",preset_covers_open:"Ouvrir les stores",preset_covers_close:"Fermer les stores",preset_fans_off:"Ventilateurs éteints",preset_media_stop:"Arrêter les médias",preset_vacuum_area:"Aspirer",preset_everything_off:"Tout éteindre",preset_scene:"Scène",preset_climate_setpoint:"Thermostat",preset_media_play_pause:"Lecture / pause",preset_media_play:"Lecture",preset_media_pause:"Pause",preset_media_next:"Suivant",confirm_vacuum:"Envoyer l'aspirateur nettoyer {area} ?",confirm_everything_off:"Tout éteindre dans {area} ?",ed_area:"Pièce",ed_name:"Nom",ed_icon:"Icône",ed_color:"Couleur d'accent",ed_layout:"Disposition",ed_layout_default:"Par défaut",ed_layout_compact:"Compacte",ed_show_picture:"Afficher l'image de la pièce",ed_show_inactive:"Afficher les groupes inactifs (p. ex. « Fenêtres fermées »)",ed_chip_colors:"Couleurs des pastilles",ed_chip_colors_state:"Seulement ce qui demande attention, et les lumières",ed_chip_colors_category:"Une couleur par type d'appareil",ed_max_chips:"Pastilles sur la carte (0 = toutes ; les autres ouvrent la pièce)",ed_section_climate:"Climat et capteurs",ed_section_status:"État et alertes",ed_section_interactions:"Interactions avec la carte",ed_section_actions:"Actions rapides",ed_temperature_entity:"Capteur de température (par défaut : réglage de la pièce ou médiane)",ed_humidity_entity:"Capteur d'humidité (par défaut : réglage de la pièce ou médiane)",ed_sensor_classes:"Mesures supplémentaires",ed_sensor_entities:"Mesures par entité (tout capteur numérique, p. ex. le radon)",ed_section_modes:"Modes de la pièce",ed_mode_entity:"Sélecteur de mode (input_select ou select)",ed_mode_default:"Retour à la normale : l'option qu'un second appui sur le mode actif sélectionne",ed_show_mode_names:"Afficher les noms sur les boutons de mode",mode_back_to:"appuyez à nouveau pour {mode}",sc_illuminance:"Luminosité",sc_aqi:"Indice de qualité de l'air",sc_carbon_dioxide:"Dioxyde de carbone (CO₂)",sc_pm1:"PM1",sc_pm25:"PM2,5",sc_pm10:"PM10",sc_volatile_organic_compounds:"COV",sc_volatile_organic_compounds_parts:"COV (parties)",sc_carbon_monoxide:"Monoxyde de carbone (CO)",sc_nitrogen_dioxide:"Dioxyde d'azote (NO₂)",sc_nitrogen_monoxide:"Monoxyde d'azote (NO)",sc_nitrous_oxide:"Protoxyde d'azote (N₂O)",sc_ozone:"Ozone (O₃)",sc_sulphur_dioxide:"Dioxyde de soufre (SO₂)",sc_pressure:"Pression",sc_power:"Puissance",sc_energy:"Énergie",sc_sound_pressure:"Niveau sonore",ed_comfort_temp_min:"Température de confort min.",ed_comfort_temp_max:"Température de confort max.",ed_comfort_hum_min:"Humidité de confort min.",ed_comfort_hum_max:"Humidité de confort max.",ed_groups:"Groupes d'état",ed_alert_classes:"Classes d'appareil d'alerte",ed_presence_entities:"Entités de présence (par défaut : détection automatique)",ed_exclude_entities:"Exclure des entités",ed_battery_threshold:"Seuil de pile faible (%)",ed_tap_action:"Action au toucher",ed_hold_action:"Action au toucher prolongé",ed_double_tap_action:"Action au double toucher",ed_preset:"Préréglage",ed_preset_none:"Perso.",ed_entity:"Entité",ed_add_action:"Ajouter une action rapide",ed_remove:"Retirer",ed_move_up:"Monter",ed_move_down:"Descendre",ed_action_n:"Action {n}",ed_vacuum_hint:"Choisissez l'aspirateur. Utilise vacuum.clean_area (HA 2026.3+) : associez d'abord les zones de l'aspirateur aux pièces.",ed_preset_lights_toggle:"Lumières allumer/éteindre (bascule)",ed_lights_hint:"Ne fait que {dir} les lumières. Pour un seul bouton qui les allume et les éteint, choisissez « Lumières allumer/éteindre (bascule) ».",ed_dir_on:"allumer",ed_dir_off:"éteindre",ed_scene_hint:"Choisissez une des scènes de la pièce. Le bouton reste allumé tant que la scène tient (rien de ce qu'elle règle n'a changé depuis).",ed_climate_hint:"Indiquez une température, ou un pas comme 0,5 ou -0,5 pour monter ou baisser la consigne. Sans l'un ni l'autre, le bouton affiche la consigne et ouvre le thermostat. Sans entité, il agit sur les thermostats de la pièce.",ed_media_hint:"Sans entité, il agit sur les lecteurs de la pièce : celui qui joue, ou le dernier mis en pause.",ed_temperature:"Régler sur (°)",ed_step:"Ou changer de (°, p. ex. 0,5 ou -0,5)",room_attention:"À vérifier",room_status:"Présence et ouvertures",room_sensors:"Capteurs",room_other:"Autres",room_search:"Rechercher dans la pièce",room_grouping:"Regrouper la pièce",room_by_type:"Par type",room_by_device:"Par appareil",room_no_device:"Sans appareil",room_clear_search:"Effacer la recherche",room_show_more:"Afficher {n} de plus",room_show_less:"Afficher moins",room_no_results:"Aucun résultat pour « {q} »",room_empty:"Aucune entité à afficher dans cette pièce.",reason_low_battery:"Pile faible",reason_unavailable:"Indisponible",ed_room_popup:"Ouvrir la fenêtre de la pièce au toucher de la carte",g_presence:"Présence",g_motion:"Mouvement",g_doors:"Portes",g_windows:"Fenêtres",g_covers:"Stores",g_locks:"Serrures",g_lights:"Lumières",g_fans:"Ventilateurs",g_media:"Médias",g_climate:"Climat",g_alerts:"Alertes de sécurité",g_batteries:"Piles"}};function rt(e,t,i={}){const o=(e?.locale?.language||e?.language||"en").split("-")[0];let n=at[o]?.[t]??nt[t]??t;for(const[e,t]of Object.entries(i))n=n.replace(`{${e}}`,String(t));return n}const st=["lights_toggle","lights_on","lights_off","covers_open","covers_close","fans_off","media_stop","vacuum_area","everything_off","scene","climate_setpoint","media_play_pause","media_next"],ct=new Set(["on","open","opening","playing","unlocked","cleaning","heat","cool","auto","heat_cool","dry","fan_only"]);function lt(e,t,i={}){return{action:"perform-action",perform_action:e,target:{area_id:t},...i}}const dt=new Set(["light","switch","fan","media_player","input_boolean","climate"]);function ut(e){const t=e.split(".")[0];return"scene"===t||"script"===t?{action:"perform-action",perform_action:`${t}.turn_on`,target:{entity_id:e}}:"button"===t||"input_button"===t?{action:"perform-action",perform_action:`${t}.press`,target:{entity_id:e}}:"vacuum"===t?{action:"more-info",entity:e}:{action:"toggle",entity:e}}const pt={light:"mdi:lightbulb",switch:"mdi:toggle-switch-variant",fan:"mdi:fan",cover:"mdi:window-shutter",scene:"mdi:palette",script:"mdi:script-text-play",media_player:"mdi:speaker",vacuum:"mdi:robot-vacuum",climate:"mdi:thermostat",lock:"mdi:lock",button:"mdi:gesture-tap-button"};function ht(e,t,i,o,n,a=!1){const r=i.name,s=(e,t,n={})=>a?{action:"perform-action",perform_action:e,target:{entity_id:[...o[t]?.entities??[]]},...n}:lt(e,i.area_id,n),c=(o.lights?.active.length??0)>0,l=(o.covers?.active.length??0)>0,d=t.entity?e.states[t.entity]:void 0;let u;switch(t.preset){case"lights_toggle":u={name:rt(e,"preset_lights_toggle"),icon:c?"mdi:lightbulb-group":"mdi:lightbulb-group-off-outline",active:c,color:"var(--apc-amber)",disabled:!o.lights,tap_action:s(c?"light.turn_off":"light.turn_on","lights")};break;case"lights_on":u={name:rt(e,"preset_lights_on"),icon:"mdi:lightbulb-on-outline",active:c,color:"var(--apc-amber)",disabled:!o.lights,tap_action:s("light.turn_on","lights")};break;case"lights_off":u={name:rt(e,"preset_lights_off"),icon:"mdi:lightbulb-off-outline",active:c,color:"var(--apc-amber)",disabled:!o.lights,tap_action:s("light.turn_off","lights")};break;case"covers_open":u={name:rt(e,"preset_covers_open"),icon:"mdi:window-shutter-open",active:l,color:"var(--apc-purple)",disabled:!o.covers,tap_action:s("cover.open_cover","covers")};break;case"covers_close":u={name:rt(e,"preset_covers_close"),icon:"mdi:window-shutter",active:l,color:"var(--apc-purple)",disabled:!o.covers,tap_action:s("cover.close_cover","covers")};break;case"fans_off":u={name:rt(e,"preset_fans_off"),icon:"mdi:fan-off",active:(o.fans?.active.length??0)>0,color:"var(--apc-cyan)",disabled:!o.fans,tap_action:s("fan.turn_off","fans")};break;case"media_stop":u={name:rt(e,"preset_media_stop"),icon:"mdi:stop-circle-outline",active:(o.media?.active.length??0)>0,color:"var(--apc-indigo)",disabled:!o.media,tap_action:s("media_player.media_stop","media")};break;case"vacuum_area":{const o="cleaning"===d?.state;u={name:rt(e,"preset_vacuum_area"),icon:o?"mdi:robot-vacuum-variant":"mdi:robot-vacuum",active:o,color:"var(--apc-teal)",disabled:!t.entity,tap_action:{action:"perform-action",perform_action:"vacuum.clean_area",target:{entity_id:t.entity},data:{cleaning_area_id:[i.area_id]},confirmation:{text:rt(e,"confirm_vacuum",{area:r})}}};break}case"everything_off":u={name:rt(e,"preset_everything_off"),icon:"mdi:power",active:!1,color:"var(--apc-red)",disabled:!1,tap_action:{...a?{action:"perform-action",perform_action:"homeassistant.turn_off",target:{entity_id:n.primary.filter(e=>dt.has(e.split(".")[0]))}}:lt("homeassistant.turn_off",i.area_id),confirmation:{text:rt(e,"confirm_everything_off",{area:r})}}};break;case"scene":{const i=!!d&&function(e,t,i=_t){const o=Date.parse(t.state);if(Number.isNaN(o))return!1;const n=Array.isArray(t.attributes.entity_id)?t.attributes.entity_id:[];return!!n.length&&n.every(t=>{const n=e.states[t];if(!n||"unavailable"===n.state)return!1;const a=Date.parse(gt.has(t.split(".")[0])?n.last_updated:n.last_changed);return Number.isNaN(a)||a<=o+i})}(e,d);u={name:mt(d,t.entity,r)||rt(e,"preset_scene"),icon:d?.attributes.icon||"mdi:palette",active:i,color:"var(--apc-accent)",disabled:!d||"unavailable"===d.state,tap_action:t.entity?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:t.entity}}:{action:"none"}};break}case"climate_setpoint":u=function(e,t,i,o,n){const a=o.climate?.entities??i.primary.filter(e=>e.startsWith("climate.")),r=t.entity?[t.entity]:a,s=r.map(t=>e.states[t]).filter(e=>!!e&&"unavailable"!==e.state),c=s[0],l=s.some(e=>vt.has(String(e.attributes.hvac_action??""))),d={color:"var(--apc-orange)",disabled:!c},u="number"==typeof t.temperature&&Number.isFinite(t.temperature)?t.temperature:void 0,p="number"==typeof t.step&&Number.isFinite(t.step)&&0!==t.step?t.step:void 0;if(void 0!==u){const e={temperature:u};return{...d,name:bt(u),icon:"mdi:thermometer",active:s.length>0&&s.every(e=>"off"!==e.state&&e.attributes.temperature===u),tap_action:t.entity?{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:t.entity},data:e}:n("climate.set_temperature","climate",{data:e})}}const h=(e,t)=>{const i=e?.attributes[t];return"number"==typeof i&&Number.isFinite(i)?i:void 0};if(void 0!==p){const e=h(c,"temperature"),t=h(c,"target_temp_low"),i=h(c,"target_temp_high"),o=h(c,"target_temp_step")??(Math.abs(p)>=1?1:.5),n=h(c,"min_temp")??-1/0,a=h(c,"max_temp")??1/0,r=e=>{const t=Math.round((e+p)/o)*o;return Math.round(100*Math.min(a,Math.max(n,t)))/100},s=void 0!==e?{temperature:r(e)}:void 0!==t&&void 0!==i?{target_temp_low:r(t),target_temp_high:r(i)}:void 0;return{...d,name:bt(p,!0),icon:p>0?"mdi:thermometer-plus":"mdi:thermometer-minus",active:l,disabled:!c||!s,tap_action:c&&s?{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:c.entity_id},data:s}:{action:"none"}}}const m=h(c,"temperature");return{...d,name:void 0!==m?bt(m):rt(e,"preset_climate_setpoint"),icon:"mdi:thermostat",active:l,tap_action:c?{action:"more-info",entity:c.entity_id}:{action:"none"}}}(e,t,n,o,s);break;case"media_play_pause":{const i=ft(e,t,o);u={name:rt(e,i.playing?"preset_media_pause":"preset_media_play"),icon:i.playing?"mdi:pause":"mdi:play",active:i.playing,color:"var(--apc-indigo)",disabled:!i.targets.length,tap_action:i.targets.length?{action:"perform-action",perform_action:t.entity?"media_player.media_play_pause":i.playing?"media_player.media_pause":"media_player.media_play",target:{entity_id:i.targets}}:{action:"none"}};break}case"media_next":{const i=ft(e,t,o);u={name:rt(e,"preset_media_next"),icon:"mdi:skip-next",active:i.playing,color:"var(--apc-indigo)",disabled:!i.targets.length,tap_action:i.targets.length?{action:"perform-action",perform_action:"media_player.media_next_track",target:{entity_id:i.targets}}:{action:"none"}};break}default:{const e=t.entity?.split(".")[0]??"";u={name:mt(d,t.entity,r)||"Action",icon:d?.attributes.icon||pt[e]||"mdi:gesture-tap",active:!!d&&ct.has(d.state),color:"var(--apc-accent)",disabled:!(!t.entity||d&&"unavailable"!==d.state),tap_action:t.entity?ut(t.entity):{action:"none"}}}}return{...u,name:t.name??u.name,icon:t.icon??u.icon,color:t.color?wt(t.color):u.color,tap_action:t.tap_action??u.tap_action,hold_action:t.hold_action??(t.entity?{action:"more-info",entity:t.entity}:void 0),double_tap_action:t.double_tap_action,entity:t.entity}}function mt(e,t,i){return e?.attributes.friendly_name?.replace(new RegExp(`^${function(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(i)}\\s*`,"i"),"")||t||""}const _t=15e3,gt=new Set(["light","cover","fan","climate","media_player"]);function ft(e,t,i){if(t.entity){const i=e.states[t.entity];return{targets:!!i&&"unavailable"!==i.state?[t.entity]:[],playing:"playing"===i?.state}}const o=i.media;if(!o)return{targets:[],playing:!1};if(o.active.length)return{targets:[...o.active],playing:!0};const n=o.entities.filter(t=>"paused"===e.states[t]?.state).sort((t,i)=>Date.parse(e.states[i].last_changed)-Date.parse(e.states[t].last_changed));return{targets:n.slice(0,1),playing:!1}}const vt=new Set(["heating","cooling","drying","fan"]);function bt(e,t=!1){const i=Math.round(10*e)/10,o=`${Math.abs(i)}°`;return t?`${i<0?"−":"+"}${o}`:`${i<0?"−":""}${o}`}function yt(e,t){return!t||e.active?e.color:"var(--secondary-text-color)"}function wt(e){return/^(#|rgb|hsl|var\()/i.test(e)?e:"primary"===e||"accent"===e?`var(--${e}-color)`:`var(--${e}-color, ${e})`}const xt="device:none",$t=["attention","lights","climate","media","covers","locks","fans","switches","other","status","sensors"],kt={light:"lights",climate:"climate",humidifier:"climate",water_heater:"climate",media_player:"media",cover:"covers",valve:"covers",lock:"locks",fan:"fans",switch:"switches",binary_sensor:"status",person:"status",device_tracker:"status",sensor:"sensors"},At=new Set(["update","automation","event","conversation","tts","stt","wake_word","todo","notify","ai_task"]),St=new Set(["media_player"]),Ct=e=>e.split(".")[0],Et=e=>e?.attributes.device_class;function Mt(e){return!!e&&["on","playing","open","opening","closing","unlocked","cleaning","heat","cool","heat_cool","auto","dry","fan_only","home","detected"].includes(e.state)}const Nt={occupancy:0,presence:0,motion:0,door:1,garage_door:1,window:1,opening:1},Tt=["temperature","humidity","carbon_dioxide","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","illuminance","pressure","sound_pressure","power","energy"];function zt(e,t){return e.states[t]?.attributes.friendly_name??t}const Pt=e=>(t,i)=>zt(e,t).localeCompare(zt(e,i),void 0,{numeric:!0,sensitivity:"base"});function Ot(e,t){const i=Pt(e),o=t=>Number(Mt(e.states[t]));switch(t.kind){case"tiles":t.entities.sort((e,t)=>o(t)-o(e)||i(e,t));break;case"status":{const n=t=>Nt[Et(e.states[t])??""]??2;t.entities.sort((e,t)=>o(t)-o(e)||n(e)-n(t)||i(e,t));break}case"stats":{const o=t=>{const i=e.states[t],o=Tt.indexOf(Et(i)??"");return((e=>""!==e.state.trim()&&!Number.isNaN(Number(e.state)))(i)?0:100)+(-1===o?Tt.length:o)};t.entities.sort((e,t)=>o(e)-o(t)||i(e,t));break}}}function Lt(e,t){if(!e||"battery"!==Et(e))return!1;if("binary_sensor"===Ct(e.entity_id))return"on"===e.state;if("sensor"!==Ct(e.entity_id))return!1;const i=Number(e.state);return!Number.isNaN(i)&&""!==e.state.trim()&&i<=t}function Dt(e,t){const i=e.entities?.[t]?.device_id;return i&&e.devices?.[i]?`device:${i}`:xt}function jt(e,t){const i=new Set;for(const o of t.sections)if("attention"!==o.id)for(const t of o.entities)i.add(Dt(e,t));return i.size}const It=["tiles","status","stats"];const Rt={scene:"scene.turn_on",script:"script.turn_on",button:"button.press",input_button:"input_button.press"};const Ht=e=>!!e&&"object"==typeof e&&!Array.isArray(e);function qt(e,t,i,o){const n=o?.entities?.[e]??o?.domains?.[Ct(e)];if(!Ht(n))return function(e,t,i){const o=Ct(e),n={type:"tile",entity:e,name:i},a=Rt[o];if(a){const i={action:"perform-action",perform_action:a,target:{entity_id:e}};let r={};return"script"===o?"off"===t?.state&&(r=t.attributes.last_triggered?{state_content:"last_triggered"}:{hide_state:!0}):"unknown"===t?.state&&(r={hide_state:!0}),{...n,...r,tap_action:i,icon_tap_action:i,hold_action:{action:"more-info"}}}const r=[];if("light"===o){const e=t?.attributes.supported_color_modes??[];"on"===t?.state&&e.some(e=>"onoff"!==e)&&r.push({type:"light-brightness"})}else"cover"===o?r.push({type:"cover-open-close"}):"climate"===o?r.push({type:"target-temperature"}):"media_player"===o&&r.push({type:"media-player-playback"});return{...n,...r.length?{features:r,features_position:"light"===o||"climate"===o?"inline":"bottom"}:{}}}(e,t,i);const a=JSON.parse(JSON.stringify(n));return void 0===a.entity&&(a.entity=e),"tile"===a.type&&void 0===a.name&&(a.name=i),a}const Ut=e=>e?e.charAt(0).toUpperCase()+e.slice(1):e;function Ft(e,t){if(!t)return e;const i=t.trim();if(!i||e.length<=i.length)return e;if(e.toLowerCase().startsWith(i.toLowerCase())&&/[\s:\-–]/.test(e.charAt(i.length))){const t=e.slice(i.length).replace(/^[\s:\-–]+/,"").trim();return t?Ut(t):e}return e}function Wt(e,t,i,o){const n=e.areas?.[t]?.name,a={};for(const t of o)a[t]={name:Ft(zt(e,t),n)};const r=i.map(t=>{const i=Ft(zt(e,t),n),o=(t=>{const i=e.entities?.[t]?.device_id,o=i?e.devices?.[i]:void 0;return o?.name_by_user??o?.name??void 0})(t);return{id:t,short:Ft(i,o),noArea:i,device:o}}),s=new Map;for(const e of r)s.set(e.short.toLowerCase(),(s.get(e.short.toLowerCase())??0)+1);for(const e of r){const t=(s.get(e.short.toLowerCase())??0)>1;a[e.id]=t&&e.device&&e.short!==e.noArea?{name:e.short,sub:e.device}:{name:t?e.noArea:e.short}}return a}function Bt(e,...t){const i=e.trim().toLowerCase();return!i||i.split(/\s+/).every(e=>t.some(t=>!!t&&t.toLowerCase().includes(e)))}const Yt=e=>e.split(".")[0],Gt=[[/away|leave|εκτός|έξω|απουσ|absen|sorti|dehors/i,"mdi:home-export-outline"],[/night|sleep|bed|νύχτ|ύπνο|βράδ|nuit|sommeil|dodo|coucher/i,"mdi:weather-night"],[/movie|cinema|cinéma|ciné|film|theat(er|re)|théâtre|tv|télé|ταινί|σινεμ|θέατρ/i,"mdi:movie-open-outline"],[/guest|visit|invité|επισκ|καλεσμ/i,"mdi:account-group-outline"],[/vacation|holiday|travel|vacances|voyage|διακοπ|ταξίδ/i,"mdi:airplane"],[/morning|wake|matin|réveil|πρωί|ξύπνη/i,"mdi:weather-sunset-up"],[/work|office|focus|travail|bureau|concentr|δουλει|γραφεί/i,"mdi:briefcase-outline"],[/party|fête|πάρτ/i,"mdi:party-popper"],[/cook|cuisin|μαγείρ/i,"mdi:chef-hat"],[/read|lecture|\blire\b|διάβασ/i,"mdi:book-open-page-variant-outline"],[/dinner|\beat(ing)?\b|dîner|diner|repas|manger|φαγητ|δείπν/i,"mdi:silverware-fork-knife"],[/home|σπίτι|normal|κανονικ|day|ημέρα|maison|journée/i,"mdi:home-outline"]];function Vt(e){return e.mode_entity&&"none"!==e.mode_entity?e.mode_entity:void 0}function Xt(e){const t=e?Date.parse(e.state):NaN;return Number.isNaN(t)?-1/0:t}const Kt=(e,t)=>({action:"perform-action",perform_action:`${Yt(e)}.select_option`,target:{entity_id:e},data:{option:t}});function Jt(e,t){const i=Vt(t),o=i?e.states[i]:void 0,n=function(e,t,i){const o=t.mode_default?.trim();if(!o||!i)return;const n=e.states[i]?.attributes.options;return!Array.isArray(n)||n.includes(o)?o:void 0}(e,t,i),a=(t.modes??[]).filter(e=>e&&(e.name||e.option||e.entity||e.tap_action)),r=a.length?a:(o?.attributes.options??[]).filter(e=>e!==n).map(e=>({option:e})),s=r.map(e=>e.entity).filter(e=>!!e&&"scene"===Yt(e)),c=s.reduce((t,i)=>Xt(e.states[i])>Xt(t?e.states[t]:void 0)?i:t,void 0);return r.map(t=>{const a=t.option??(!i||t.entity||t.tap_action?void 0:t.name),r=t.entity?e.states[t.entity]:void 0,s=t.name??a??String(r?.attributes.friendly_name??t.entity??""),l=t.icon??r?.attributes.icon??function(e){for(const[t,i]of Gt)if(t.test(e))return i;return"mdi:circle-outline"}(s);let d=!1;void 0!==a&&o?d=o.state===a:t.entity&&"scene"===Yt(t.entity)?d=t.entity===c&&Xt(r)>-1/0:r&&(d="on"===r.state);const u=void 0!==n&&i&&void 0!==a&&a!==n&&d?n:void 0;let p={action:"none"};return t.tap_action?p=t.tap_action:void 0!==u?p=Kt(i,u):void 0!==a&&i?p=Kt(i,a):t.entity&&(p=function(e){const t=Yt(e);return"scene"===t||"script"===t?{action:"perform-action",perform_action:`${t}.turn_on`,target:{entity_id:e}}:"button"===t||"input_button"===t?{action:"perform-action",perform_action:`${t}.press`,target:{entity_id:e}}:"input_select"===t||"select"===t||"automation"===t?{action:"more-info",entity:e}:{action:"toggle",entity:e}}(t.entity)),{name:s,icon:l,color:t.color,active:d,...void 0===u||t.tap_action?{}:{resetTo:u},entity:t.entity??i,tap_action:p,hold_action:t.hold_action}})}let Zt=0,Qt=!1;function ei(e){Zt=Date.now()+e,Qt||(Qt=!0,window.addEventListener("click",e=>{Date.now()>Zt||(Zt=0,e.preventDefault(),e.stopImmediatePropagation())},!0))}const ti=fe(class extends ve{constructor(e){if(super(e),e.type!==ge)throw new Error("actionHandler must be used on an element")}update(e,[t]){const i=e.element;return i.__apcOptions=t??{},function(e){if(e.__apcBound)return;e.__apcBound=!0;const t="BUTTON"===e.tagName,i=()=>e.__apcOptions??{};let o,n,a=!1,r=!1,s=0,c=0;const l=t=>e.dispatchEvent(new CustomEvent("apc-action",{detail:{action:t},bubbles:!1,composed:!1})),d=()=>{o&&window.clearTimeout(o),o=void 0},u=()=>{o&&(d(),r=!0)};e.addEventListener("pointerdown",e=>{i().disabled||0!==e.button||(a=!1,r=!1,s=e.clientX,c=e.clientY,d(),i().hasHold&&(o=window.setTimeout(()=>{a=!0,o=void 0,navigator.vibrate&&navigator.vibrate(30),l("hold")},500)))}),e.addEventListener("pointermove",e=>{o&&(Math.abs(e.clientX-s)>10||Math.abs(e.clientY-c)>10)&&u()}),e.addEventListener("pointercancel",()=>{u(),a&&ei(450)}),e.addEventListener("pointerleave",u),e.addEventListener("contextmenu",e=>{i().hasHold&&e.preventDefault()}),e.addEventListener("pointerup",e=>{0===e.button&&(d(),a&&ei(450))}),e.addEventListener("click",e=>{if(!i().disabled){if(0!==e.detail)return a||r?(a=!1,void(r=!1)):void(i().hasDoubleTap?n?(window.clearTimeout(n),n=void 0,l("double_tap")):n=window.setTimeout(()=>{n=void 0,l("tap")},250):l("tap"));l("tap")}}),e.addEventListener("keydown",e=>{t||i().disabled||"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),l("tap"))})}(i),Y}render(e){return Y}}),ii=/(auto|scroll|overlay)/;function oi(e,t,i){return Math.abs(i)>=Math.abs(t)?!(!ii.test(e.overflowY)||e.scrollHeight<=e.clientHeight+1)&&(i<0?e.scrollTop>0:e.scrollTop+e.clientHeight<e.scrollHeight-1):!(!ii.test(e.overflowX)||e.scrollWidth<=e.clientWidth+1)&&(t<0?e.scrollLeft>0:e.scrollLeft+e.clientWidth<e.scrollWidth-1)}function ni(e){if("input"===e.tag&&"range"===e.type)return!0;if("slider"===e.role)return!0;const t=e.touchAction.trim();return""!==t&&"auto"!==t&&"manipulation"!==t&&!/\bpan-y\b/.test(t)}function ai(e,t,i,o){if(0===t&&0===i)return!1;for(const n of e){if(o&&ni(n))return!1;if(oi(n,t,i))return!1}return!0}const ri={PageDown:1,PageUp:-1,End:1,Home:-1,ArrowDown:1,ArrowUp:-1," ":1};function si(e){const t=getComputedStyle(e),i=e;return{scrollTop:i.scrollTop,scrollHeight:i.scrollHeight,clientHeight:i.clientHeight,scrollLeft:i.scrollLeft,scrollWidth:i.scrollWidth,clientWidth:i.clientWidth,overflowX:t.overflowX,overflowY:t.overflowY,touchAction:t.touchAction,tag:e.tagName.toLowerCase(),type:e.type,role:e.getAttribute("role")??void 0}}function ci(e){const t=t=>{const i=[];for(const o of t.composedPath())if(o instanceof Element&&(i.push(o),o===e))return i;return null},i=(i,o,n,a)=>{const r=t(i);return r?ai(r.map(si),o,n,a):!function(e,t){for(const i of e)if(i!==t&&i instanceof Element&&i.matches("dialog[open], [popover]:popover-open, ha-dialog, ha-md-dialog, ha-wa-dialog, ha-adaptive-dialog"))return!0;return!1}(i.composedPath(),e)},o=e=>{e.ctrlKey||e.cancelable&&i(e,e.deltaX,e.deltaY,!1)&&e.preventDefault()};let n=0,a=0;const r=e=>{const t=e.touches[0];t&&(n=t.clientX,a=t.clientY)},s=e=>{if(1!==e.touches.length)return;const t=e.touches[0],o=n-t.clientX,r=a-t.clientY;n=t.clientX,a=t.clientY,e.cancelable&&i(e,o,r,!0)&&e.preventDefault()},c=e=>{const i=ri[e.key];if(!i||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;const o=t(e);o&&(o.some(t=>function(e,t){const i=e.tagName.toLowerCase();if("input"===i||"textarea"===i||"select"===i)return!0;if(e.isContentEditable)return!0;const o=e.getAttribute("role");return"slider"===o||"spinbutton"===o||"listbox"===o||"menu"===o||" "===t&&("button"===i||"button"===o||"switch"===o||"checkbox"===o)}(t,e.key))||ai(o.map(si),0,i,!1)&&e.preventDefault())},l={capture:!0,passive:!1};return window.addEventListener("wheel",o,l),window.addEventListener("touchstart",r,{capture:!0,passive:!0}),window.addEventListener("touchmove",s,l),window.addEventListener("keydown",c,!0),()=>{window.removeEventListener("wheel",o,l),window.removeEventListener("touchstart",r,{capture:!0}),window.removeEventListener("touchmove",s,l),window.removeEventListener("keydown",c,!0)}}const li=r`
  :host {
    /* Every variable reads the shared Pulse token first (set by the Pulse theme), then Home Assistant's
       own variable, then the value this card always used. Without the Pulse theme nothing changes. */
    --apc-accent: var(--pulse-accent, var(--primary-color));
    /* Colours with a meaning: on (lights), needs a look, problem, all good, information. */
    --apc-amber: var(--pulse-active, var(--amber-color, #ffc107));
    --apc-orange: var(--pulse-warn, var(--orange-color, #ff9800));
    --apc-red: var(--pulse-bad, var(--red-color, #f44336));
    --apc-green: var(--pulse-ok, var(--green-color, #4caf50));
    --apc-blue: var(--pulse-info, var(--blue-color, #2196f3));
    /* Category colours: Home Assistant's palette (the Pulse theme mutes it). */
    --apc-deep-orange: var(--deep-orange-color, #ff6f22);
    --apc-light-blue: var(--light-blue-color, #03a9f4);
    --apc-cyan: var(--cyan-color, #00bcd4);
    --apc-teal: var(--teal-color, #009688);
    --apc-indigo: var(--indigo-color, #3f51b5);
    --apc-purple: var(--purple-color, #926bc7);
    /* Climate colouring: cold / warm, dry / humid. */
    --apc-temp-low: var(--pulse-cold, var(--apc-blue));
    --apc-temp-high: var(--pulse-warm, var(--apc-red));
    --apc-hum-low: var(--pulse-dry, #8fa4ae); /* white is invisible on a light card, so light themes get a pale blue-grey */
    --apc-hum-high: var(--pulse-humid, var(--apc-blue));
    /* Glow and the main light's icon when the light has no colour of its own; the card sets both inline
       when it does. --apc-glow-scale lets the theme soften every glow (Pulse's glow-alpha vs. our 0.16). */
    --apc-glow-rgb: var(--rgb-pulse-active, 255, 193, 7);
    --apc-light-rgb: var(--rgb-pulse-active, 255, 193, 7);
    --apc-glow-alpha: 0.16;
    --apc-glow-scale: calc(var(--pulse-glow-alpha, 0.16) / 0.16);
    --apc-neutral-bg: var(--pulse-surface-neutral, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
    --apc-neutral-bg-hover: var(--pulse-surface-neutral-hover, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    --apc-neutral-bg-strong: var(--pulse-surface-neutral-strong, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
    --apc-radius: var(--pulse-radius, var(--ha-card-border-radius, 12px));
    --apc-control-radius: var(--pulse-control-radius, var(--ha-card-features-border-radius, var(--feature-border-radius, 12px)));
    --apc-chip-height: var(--pulse-chip-height, 30px);
    --apc-gap: var(--pulse-gap, 12px);
    --apc-pad: var(--pulse-pad, 12px);
    /* Motion: the theme's rhythm, else the durations the card always used. */
    --apc-motion-fast: var(--pulse-motion-fast, 120ms);
    --apc-motion-normal: var(--pulse-motion-normal, 200ms);
    --apc-motion-slow: var(--pulse-motion-slow, 300ms);
    --apc-ease: var(--pulse-ease, ease);
    display: block;
    height: 100%;
  }
  :host([dark]) {
    --apc-hum-low: var(--pulse-dry, #ffffff);
  }

  ha-card {
    position: relative;
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    container-type: inline-size;
    transition: box-shadow var(--apc-motion-slow) var(--apc-ease), border-color var(--apc-motion-slow) var(--apc-ease);
  }
  /* The banner carries the alert; the card's own edge (if the theme draws one) only turns red. */
  ha-card.alerting {
    border-color: var(--apc-red);
  }

  /* Ambient layers */
  .picture {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.32;
    -webkit-mask-image: linear-gradient(to left, #000 0%, transparent 75%);
    mask-image: linear-gradient(to left, #000 0%, transparent 75%);
    pointer-events: none;
  }
  .glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    transition: opacity calc(var(--apc-motion-slow) * 2) var(--apc-ease);
    background: radial-gradient(
      140% 100% at 0% 0%,
      rgba(var(--apc-glow-rgb), calc(var(--apc-glow-alpha) * var(--apc-glow-scale))) 0%,
      transparent 58%
    );
  }
  .glow.on {
    opacity: 1;
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--apc-gap);
    padding: var(--apc-pad);
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    border-radius: var(--apc-control-radius);
    outline: none;
  }
  .header.clickable {
    cursor: pointer;
  }
  .header.clickable:focus-visible {
    box-shadow: 0 0 0 2px var(--apc-accent);
  }
  .area-icon {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--apc-neutral-bg);
    color: var(--secondary-text-color);
    transition: background-color var(--apc-motion-slow) var(--apc-ease), color var(--apc-motion-slow) var(--apc-ease);
    --mdc-icon-size: 24px;
  }
  .area-icon.occupied {
    background: color-mix(in srgb, var(--apc-accent) 20%, transparent);
    color: var(--apc-accent);
  }
  .area-icon.linked {
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition: background-color var(--apc-motion-slow) var(--apc-ease), color var(--apc-motion-slow) var(--apc-ease),
      transform var(--apc-motion-fast) var(--apc-ease);
  }
  .area-icon.linked:hover { background: var(--apc-neutral-bg-hover); }
  .area-icon.linked:active { transform: scale(0.94); }
  .area-icon.linked:focus-visible { box-shadow: 0 0 0 2px var(--apc-accent); }
  .area-icon.light-on,
  .area-icon.light-on:hover {
    background: rgba(var(--apc-light-rgb), 0.24);
    color: rgb(var(--apc-light-rgb));
  }
  .presence-dot {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: var(--apc-green);
    border: 2px solid var(--ha-card-background, var(--card-background-color, #fff));
    box-sizing: border-box;
  }
  .presence-dot::after {
    content: "";
    position: absolute;
    inset: -2px;
    border-radius: 50%;
    border: 2px solid var(--apc-green);
    opacity: 0;
    /* Once, when presence starts (the dot is created then); a constant ping is decoration. */
    animation: apc-ping 2.4s cubic-bezier(0, 0, 0.2, 1) 1;
  }
  @keyframes apc-ping {
    0% { transform: scale(1); opacity: 0.7; }
    80%, 100% { transform: scale(2.2); opacity: 0; }
  }
  .titles {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .name {
    font-size: 16px;
    font-weight: 500;
    line-height: 22px;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .secondary {
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .secondary .dot {
    margin: 0 4px;
    opacity: 0.6;
  }

  .climate {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-variant-numeric: tabular-nums;
  }
  .temp {
    display: flex;
    align-items: flex-start;
    font-size: 24px;
    line-height: 26px;
    font-weight: 400;
    letter-spacing: -0.5px;
    color: var(--primary-text-color);
    cursor: pointer;
  }
  .temp .unit {
    font-size: 13px;
    line-height: 18px;
    margin-left: 1px;
    color: var(--secondary-text-color);
    letter-spacing: 0;
  }
  .temp.low { color: var(--apc-temp-low); }
  .temp.high { color: var(--apc-temp-high); }
  .hum {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    cursor: pointer;
    --mdc-icon-size: 14px;
  }
  .hum.low { color: var(--apc-hum-low); }
  .hum.high { color: var(--apc-hum-high); }
  /* Humidity and the sensor_classes readings: one small line under the temperature that wraps. */
  .readings {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    column-gap: 8px;
    row-gap: 0;
    max-width: 150px;
  }
  .hum { white-space: nowrap; }
  .reading.warn { color: var(--apc-orange); }
  .reading.bad { color: var(--apc-red); }

  /* Alert banner */
  .alert-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: var(--apc-control-radius);
    background: color-mix(in srgb, var(--apc-red) 14%, transparent);
    color: var(--apc-red);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .alert-banner ha-icon {
    /* A few blinks when the alert appears, then still: the banner itself keeps the attention. */
    animation: apc-blink 1.4s ease-in-out 3;
  }
  .alert-banner .text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @keyframes apc-blink {
    50% { opacity: 0.35; }
  }

  /* Status chips: one row capped at max_chips, or (max_chips: 0) two rows: openings & motion, then everything else */
  .chip-rows {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    --c: var(--secondary-text-color);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: var(--apc-chip-height);
    padding: 0 12px 0 9px;
    border-radius: calc(var(--apc-chip-height) / 2);
    border: none;
    font: inherit;
    font-size: 12px;
    font-weight: 500;
    color: var(--secondary-text-color);
    background: var(--apc-neutral-bg);
    cursor: pointer;
    white-space: nowrap;
    max-width: 100%;
    box-sizing: border-box;
    transition: background-color var(--apc-motion-normal) var(--apc-ease), color var(--apc-motion-normal) var(--apc-ease),
      transform var(--apc-motion-fast) var(--apc-ease);
    --mdc-icon-size: 16px;
  }
  .chip:hover { background: var(--apc-neutral-bg-hover); }
  .chip:active { transform: scale(0.96); }
  .chip:focus-visible { outline: 2px solid var(--c); outline-offset: 1px; }
  .chip.active {
    /* Pull the hue toward the text colour so labels stay legible in light and dark themes. */
    color: color-mix(in srgb, var(--c) 72%, var(--primary-text-color));
    background: color-mix(in srgb, var(--c) 16%, transparent);
  }
  .chip.active:hover { background: color-mix(in srgb, var(--c) 24%, transparent); }
  .chip.selected { box-shadow: inset 0 0 0 1.5px var(--c); }
  /* chip_colors: state (default). Neutral fill and text; only the icon carries the meaning (--c). */
  .chip.calm.active {
    color: var(--primary-text-color);
    background: var(--apc-neutral-bg);
  }
  .chip.calm.active:hover { background: var(--apc-neutral-bg-hover); }
  .chip.calm.active ha-icon { color: var(--c); }
  /* "+N": the chips that didn't fit on the face; opens the room popup. */
  .chip.more { padding: 0 11px; font-variant-numeric: tabular-nums; }
  .chip .label {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Quick actions */
  .actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(88px, 1fr));
    gap: 8px;
  }
  .action {
    --c: var(--apc-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 42px;
    padding: 0 10px;
    border: none;
    border-radius: var(--apc-control-radius);
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: var(--apc-neutral-bg);
    cursor: pointer;
    min-width: 0;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: background-color var(--apc-motion-normal) var(--apc-ease), color var(--apc-motion-normal) var(--apc-ease),
      transform var(--apc-motion-fast) var(--apc-ease);
    --mdc-icon-size: 20px;
  }
  /* --apc-action-icon: neutral when idle with chip_colors: state (actionIconColor). */
  .action ha-icon { color: var(--apc-action-icon, var(--c)); flex: none; }
  .action:hover { background: var(--apc-neutral-bg-hover); }
  .action:active { transform: scale(0.96); }
  .action:focus-visible { outline: 2px solid var(--c); outline-offset: 1px; }
  /* Like an active tile: a stronger neutral fill, colour stays on the icon. */
  .action.active,
  .action.active:hover {
    background: var(--apc-neutral-bg-strong);
  }
  .action[disabled] { opacity: 0.4; cursor: default; pointer-events: none; }
  .action .label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Four or more actions: stacked icon-over-label buttons so a row of 4–5 fits */
  .actions.dense { grid-template-columns: repeat(auto-fit, minmax(64px, 1fr)); gap: 6px; }
  .actions.dense .action {
    flex-direction: column;
    height: 58px;
    gap: 3px;
    padding: 0 4px;
    font-size: 11px;
  }
  .actions.dense .action .label { max-width: 100%; }

  /* Room modes: a segmented row, drawn like Home Pulse's house modes. */
  .modes {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: calc(var(--apc-control-radius) + 4px);
    background: var(--apc-neutral-bg);
  }
  .mode {
    --c: var(--apc-accent);
    flex: 1 1 0;
    min-width: 0;
    height: 56px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 0 4px;
    border: none;
    border-radius: var(--apc-control-radius);
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: background-color var(--apc-motion-slow) var(--apc-ease), color var(--apc-motion-slow) var(--apc-ease),
      transform var(--apc-motion-fast) var(--apc-ease);
    --mdc-icon-size: 20px;
  }
  .mode:hover { background: var(--apc-neutral-bg-hover); }
  .mode:active { transform: scale(0.96); }
  .mode:focus-visible { outline: 2px solid var(--c); outline-offset: -2px; }
  /* Like an active tile: a stronger neutral fill and the text colour; the mode's colour stays on the icon. */
  .mode.active,
  .mode.active:hover {
    color: var(--primary-text-color);
    background: var(--apc-neutral-bg-strong);
  }
  .mode.active ha-icon { color: var(--c); }
  /* Icons only (show_mode_names: false): a lower row with a slightly larger icon. */
  .mode.icon-only { height: 46px; --mdc-icon-size: 22px; }
  .mode-name {
    max-width: 100%;
    font-size: 11px;
    line-height: 14px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Wide cards: icon beside the name. */
  @container (min-width: 480px) {
    .mode { flex-direction: row; gap: 8px; height: 46px; }
    .mode-name { font-size: 13px; }
  }

  /* Narrow cards: icon-only actions */
  @container (max-width: 300px) {
    .actions, .actions.dense { grid-template-columns: repeat(auto-fit, minmax(44px, 1fr)); }
    .action, .actions.dense .action { height: 42px; }
    .action .label { display: none; }
  }

  /* Compact layout */
  :host([layout="compact"]) .content { gap: 8px; padding: 10px; }
  :host([layout="compact"]) .area-icon { width: 36px; height: 36px; --mdc-icon-size: 20px; }
  :host([layout="compact"]) .name { font-size: 14px; line-height: 20px; }
  :host([layout="compact"]) .temp { font-size: 18px; line-height: 20px; }
  :host([layout="compact"]) .chip { height: 26px; padding: 0 9px 0 7px; }
  :host([layout="compact"]) .chip:not(.active) .label { display: none; }
  :host([layout="compact"]) .chip:not(.active) { padding: 0 6px; }
  :host([layout="compact"]) .chip.more { padding: 0 9px; }
  :host([layout="compact"]) .chip.more .label { display: inline; }
  :host([layout="compact"]) .action { height: 36px; }
  :host([layout="compact"]) .actions,
  :host([layout="compact"]) .actions.dense { grid-template-columns: repeat(auto-fit, minmax(40px, 1fr)); }
  :host([layout="compact"]) .actions.dense .action { height: 36px; }
  :host([layout="compact"]) .action .label { display: none; }
  /* Compact keeps the modes on one low row: icons only, the name stays the tooltip. */
  :host([layout="compact"]) .modes { padding: 3px; gap: 3px; }
  :host([layout="compact"]) .mode,
  :host([layout="compact"]) .mode.icon-only { height: 36px; --mdc-icon-size: 20px; }
  :host([layout="compact"]) .mode-name { display: none; }

  .hint {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: var(--apc-control-radius);
    background: var(--apc-neutral-bg);
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 16px;
    --mdc-icon-size: 18px;
  }
  .hint ha-icon { flex: none; }

  .warning {
    padding: 16px;
    color: var(--warning-color, #ffa600);
    display: flex;
    gap: 8px;
    align-items: center;
  }

  @media (prefers-reduced-motion: reduce) {
    .presence-dot::after, .alert-banner ha-icon { animation: none; }
  }
`,di=r`
  dialog.apc-popup {
    --c: var(--apc-accent);
    padding: 0;
    border: none;
    background: transparent;
    width: min(640px, calc(100vw - 32px));
    max-width: none;
    max-height: min(80vh, 760px);
    color: var(--primary-text-color);
    overflow: visible;
    overscroll-behavior: contain;
  }
  dialog.apc-popup::backdrop {
    background: rgba(0, 0, 0, 0.45);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
  }
  dialog.apc-popup[open] .popup-surface {
    animation: apc-pop var(--apc-motion-normal, 200ms) cubic-bezier(0.2, 0.9, 0.3, 1.1);
  }
  @keyframes apc-pop {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
  }
  .popup-surface {
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-height: min(80vh, 760px);
    padding: 20px;
    box-sizing: border-box;
    border-radius: var(--ha-dialog-border-radius, 28px);
    background: var(--ha-dialog-surface-background, var(--mdc-theme-surface, var(--card-background-color, #fff)));
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  }
  .popup-head {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .popup-icon {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--apc-neutral-bg);
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
  }
  .popup-icon.active {
    background: color-mix(in srgb, var(--c) 18%, transparent);
    color: var(--c);
  }
  .popup-titles { flex: 1; min-width: 0; }
  .popup-title { font-size: 20px; line-height: 26px; font-weight: 500; }
  .popup-sub { font-size: 13px; color: var(--secondary-text-color); }
  .popup-close {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 22px;
  }
  .popup-close:hover { background: var(--apc-neutral-bg); }
  .popup-bulk { display: flex; gap: 8px; flex-wrap: wrap; }
  .bulk {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px 0 10px;
    border: none;
    border-radius: 18px;
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    color: color-mix(in srgb, var(--c) 72%, var(--primary-text-color));
    background: color-mix(in srgb, var(--c) 16%, transparent);
    cursor: pointer;
    --mdc-icon-size: 18px;
  }
  .bulk:hover { background: color-mix(in srgb, var(--c) 24%, transparent); }
  /* chip_colors: state: a bulk button is an action, not a state. Neutral fill and text, the icon in the accent. */
  .bulk.calm { color: var(--primary-text-color); background: var(--apc-neutral-bg); }
  .bulk.calm:hover { background: var(--apc-neutral-bg-hover); }
  .bulk.calm ha-icon { color: var(--apc-accent); }
  .popup-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
    gap: 8px;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: 2px;
    margin: -2px;
  }
  /* A grid item won't shrink below its content by default: a native tile with a long name or a brightness
     slider would push its column past the sheet (issue #28). Let it shrink, so the tile ellipsises its name. */
  .popup-grid > * { min-width: 0; }

  /* Fallback tiles (only when HA's card helpers are unavailable) */
  .mini-tile {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-radius: var(--ha-card-border-radius, 12px);
    border: 1px solid var(--divider-color);
    background: var(--ha-card-background, var(--card-background-color));
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    outline: none;
    --mdc-icon-size: 20px;
  }
  .mini-tile:focus-visible { box-shadow: 0 0 0 2px var(--c); }
  .mt-icon {
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--apc-neutral-bg);
    color: var(--secondary-text-color);
  }
  .mini-tile.active .mt-icon {
    background: color-mix(in srgb, var(--c) 20%, transparent);
    color: var(--c);
  }
  .mt-text { min-width: 0; }
  .mt-name, .mt-state { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .mt-name { font-size: 14px; font-weight: 500; line-height: 20px; }
  .mt-state { font-size: 12px; color: var(--secondary-text-color); line-height: 16px; }


  /* ---- Room popup -------------------------------------------------------- */
  dialog.apc-popup.room {
    width: min(760px, calc(100vw - 32px));
    max-height: none;
    height: min(88vh, 880px);
  }
  .room-surface {
    height: 100%;
    max-height: none;
    padding: 0;
    gap: 0;
    overflow: hidden;
  }
  .sheet-handle { display: none; }
  .room-head {
    flex: none;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 12px 12px 20px;
  }
  .room-icon {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--apc-neutral-bg);
    color: var(--secondary-text-color);
    --mdc-icon-size: 24px;
  }
  .room-icon.light-on {
    color: rgb(var(--room-rgb, var(--rgb-pulse-active, 255, 193, 7)));
    background: rgba(var(--room-rgb, var(--rgb-pulse-active, 255, 193, 7)), 0.18);
  }
  .room-head .climate { flex: none; }
  .room-head .popup-close { width: 44px; height: 44px; }
  .popup-sub .dot { margin: 0 4px; }

  .room-tools {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 20px 8px;
  }
  .room-search {
    flex: 1;
    min-width: 0;
    position: relative;
    display: flex;
    align-items: center;
    height: 44px;
    border-radius: 22px;
    background: var(--apc-neutral-bg);
    color: var(--secondary-text-color);
    --mdc-icon-size: 20px;
  }
  .room-search > ha-icon { position: absolute; left: 14px; pointer-events: none; }
  /* By type / by device (issue #30): a two-way switch in the family's pill shape. */
  .room-grouping {
    flex: none;
    display: flex;
    gap: 2px;
    height: 44px;
    padding: 2px;
    box-sizing: border-box;
    border-radius: 22px;
    background: var(--apc-neutral-bg);
    margin-left: auto;
  }
  .room-grouping button {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 40px;
    min-width: 44px;
    padding: 0 14px;
    border: none;
    border-radius: 20px;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    --mdc-icon-size: 18px;
    transition: background var(--apc-motion-fast, 120ms), color var(--apc-motion-fast, 120ms);
  }
  .room-grouping button:hover { background: var(--apc-neutral-bg-hover); }
  .room-grouping button[aria-pressed="true"] {
    background: var(--apc-neutral-bg-strong);
    color: var(--primary-text-color);
  }
  .room-grouping button:focus-visible { outline: 2px solid var(--apc-accent); outline-offset: -2px; }
  /* Next to the search on a phone, icons only (the names stay as tooltips and labels). */
  .room-search + .room-grouping button span { display: none; }
  @media (min-width: 560px) {
    .room-search + .room-grouping button span { display: inline; }
  }
  @media (prefers-reduced-motion: reduce) {
    .room-grouping button { transition: none; }
  }
  .room-search input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: none;
    padding: 0 44px 0 44px;
    font: inherit;
    font-size: 15px;
    color: var(--primary-text-color);
    -webkit-appearance: none;
    appearance: none;
  }
  .room-search input::-webkit-search-cancel-button { display: none; }
  .room-search:focus-within { box-shadow: 0 0 0 2px color-mix(in srgb, var(--apc-accent) 70%, transparent); }
  .search-clear {
    position: absolute;
    right: 2px;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: 50%;
    background: none;
    color: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .room-body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0 20px 20px;
    -webkit-overflow-scrolling: touch;
  }
  .room-empty {
    padding: 40px 12px;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 14px;
  }

  .room-sec { padding-bottom: 8px; }
  /* Not sticky: a sticky header needs a painted background, which stacks on a translucent dialog
     (Pulse Glass) and shows as a lighter band, and backdrop blur doesn't apply inside the dialog. */
  .sec-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 0;
  }
  .sec-toggle {
    flex: 1;
    min-width: 0;
    min-height: 40px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 4px 0 0;
    border: none;
    background: none;
    font: inherit;
    color: var(--primary-text-color);
    text-align: left;
    cursor: pointer;
    border-radius: 8px;
    --mdc-icon-size: 20px;
  }
  .sec-toggle:focus-visible { outline: 2px solid var(--c); outline-offset: 2px; }
  /* chip_colors: state sets --apc-sec-icon (neutral, red for attention); category keeps the section colour. */
  .sec-icon { color: var(--apc-sec-icon, var(--c)); flex: none; }
  .sec-title { font-size: 15px; font-weight: 500; letter-spacing: 0.01em; }
  .sec-count { font-size: 12px; color: var(--secondary-text-color); }
  .sec-chevron { margin-left: auto; color: var(--secondary-text-color); flex: none; }
  .bulk.small { height: 32px; padding: 0 12px 0 8px; font-size: 12px; flex: none; --mdc-icon-size: 16px; }

  .sec-grid { display: grid; gap: 8px; padding: 2px 0 4px; }
  .sec-grid.tiles { grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); }
  .sec-grid.status { grid-template-columns: repeat(auto-fill, minmax(min(230px, 100%), 1fr)); }
  .sec-grid.stats { grid-template-columns: repeat(auto-fill, minmax(min(140px, 100%), 1fr)); }
  .sec-grid.status .mini-tile { padding: 6px 10px; min-height: 44px; box-sizing: border-box; }
  .sec-grid.status .mt-icon { width: 32px; height: 32px; }
  .tile-skel {
    min-height: 56px;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--apc-neutral-bg);
    animation: apc-pulse 1.2s ease-in-out infinite alternate;
  }
  @keyframes apc-pulse { to { opacity: 0.5; } }
  .sec-more {
    display: block;
    width: 100%;
    min-height: 40px;
    margin-top: 4px;
    border: none;
    border-radius: 12px;
    background: none;
    color: var(--apc-accent);
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
  }
  .sec-more:hover { background: var(--apc-neutral-bg); }

  /* Stat cells: the value is what you look for. */
  .stat-cell {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    min-height: 64px;
    padding: 8px 12px;
    box-sizing: border-box;
    border: none;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--apc-neutral-bg);
    color: var(--primary-text-color);
    font: inherit;
    text-align: left;
    cursor: pointer;
    min-width: 0;
    --mdc-icon-size: 16px;
  }
  .stat-cell:hover { background: var(--apc-neutral-bg-hover); }
  .stat-cell:focus-visible { outline: 2px solid var(--apc-accent); outline-offset: 1px; }
  .sc-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    min-width: 0;
  }
  .sc-label ha-state-icon { flex: none; }
  .sc-name, .sc-sub, .sc-value { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sc-value { font-size: 18px; line-height: 24px; font-weight: 500; font-variant-numeric: tabular-nums; }
  .sc-sub { font-size: 11px; line-height: 14px; color: var(--secondary-text-color); opacity: 0.8; }
  .stat-cell.t-low .sc-value { color: var(--apc-temp-low); }
  .stat-cell.t-high .sc-value { color: var(--apc-temp-high); }
  .stat-cell.h-low .sc-value { color: var(--apc-hum-low); }
  .stat-cell.h-high .sc-value { color: var(--apc-hum-high); }
  .stat-cell.warn .sc-value { color: var(--apc-orange); }
  .stat-cell.bad .sc-value { color: var(--apc-red); }

  /* Phones: bottom sheet */
  @media (max-width: 600px) {
    dialog.apc-popup {
      width: 100vw;
      max-height: 85vh;
      max-height: 85dvh;
      margin: auto 0 0 0;
    }
    .popup-surface {
      max-height: 85vh;
      max-height: 85dvh;
      border-radius: var(--ha-dialog-border-radius, 28px) var(--ha-dialog-border-radius, 28px) 0 0;
      padding-bottom: calc(20px + env(safe-area-inset-bottom));
    }
    /* One column of full-width tiles, like the room popup's controls; the grid scrolls, the header and
       the bulk buttons stay put. */
    .popup-surface:not(.room-surface) { padding-left: 16px; padding-right: 16px; }
    .popup-grid { grid-template-columns: minmax(0, 1fr); }

    /* Room popup: nearly full height, one column of controls, two columns of sensor values. */
    dialog.apc-popup.room {
      width: 100vw;
      height: 92vh;
      height: 92dvh;
      max-height: none;
      margin: auto 0 0 0;
    }
    .room-surface { padding-bottom: 0; border-radius: var(--ha-dialog-border-radius, 28px) var(--ha-dialog-border-radius, 28px) 0 0; }
    .sheet-handle {
      display: block;
      flex: none;
      width: 36px;
      height: 4px;
      margin: 8px auto 0;
      border-radius: 2px;
      background: var(--divider-color);
    }
    .room-head { padding: 8px 8px 8px 16px; gap: 8px; }
    .room-head .temp { font-size: 20px; line-height: 22px; }
    .room-search { margin: 0 16px 8px; }
    .room-body { padding: 0 16px calc(16px + env(safe-area-inset-bottom)); }
    .sec-grid.tiles, .sec-grid.status { grid-template-columns: 1fr; }
    .sec-grid.stats { grid-template-columns: 1fr 1fr; }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog.apc-popup[open] .popup-surface { animation: none; }
  }
`,ui=[...ze,"vibration","cold","heat","sound","light"];function pi(e){const t={};for(const[i,o]of Object.entries(e))null!=o&&""!==o&&(Array.isArray(o)&&0===o.length||(t[i]=o));return t}class hi extends le{constructor(){super(...arguments),this._open=new Set,this._ready=!1,this._t=(e,t)=>rt(this.hass,e,t),this._label=e=>{const t={area:"ed_area",name:"ed_name",icon:"ed_icon",color:"ed_color",layout:"ed_layout",show_picture:"ed_show_picture",room_popup:"ed_room_popup",show_inactive:"ed_show_inactive",chip_colors:"ed_chip_colors",max_chips:"ed_max_chips",temperature_entity:"ed_temperature_entity",humidity_entity:"ed_humidity_entity",sensor_classes:"ed_sensor_classes",sensor_entities:"ed_sensor_entities",mode_entity:"ed_mode_entity",mode_default:"ed_mode_default",show_mode_names:"ed_show_mode_names",comfort_temp_min:"ed_comfort_temp_min",comfort_temp_max:"ed_comfort_temp_max",comfort_hum_min:"ed_comfort_hum_min",comfort_hum_max:"ed_comfort_hum_max",groups:"ed_groups",top_groups:"ed_top_groups",label_include:"ed_label_include",label_exclude:"ed_label_exclude",label_match:"ed_label_match",label_from_device:"ed_label_from_device",main_light:"ed_main_light",link_main_light:"ed_link_main_light",color_temp_low:"ed_color_temp_low",color_temp_high:"ed_color_temp_high",color_hum_low:"ed_color_hum_low",color_hum_high:"ed_color_hum_high",alert_classes:"ed_alert_classes",presence_entities:"ed_presence_entities",exclude_entities:"ed_exclude_entities",battery_threshold:"ed_battery_threshold",tap_action:"ed_tap_action",hold_action:"ed_hold_action",double_tap_action:"ed_double_tap_action",preset:"ed_preset",entity:"ed_entity",temperature:"ed_temperature",step:"ed_step"};return t[e.name]?this._t(t[e.name]):e.name}}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form")||!customElements.get("ha-selector"))try{const e=await(window.loadCardHelpers?.()),t=await(e?.createCardElement({type:"entities",entities:[]}));await(t?.constructor?.getConfigElement?.())}catch{}}().then(()=>this._ready=!0)}setConfig(e){this._config=e}_mainSchema(){const e=this._t;return[{name:"area",required:!0,selector:{area:{}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{type:"grid",name:"",schema:[{name:"color",selector:{ui_color:{}}},{name:"layout",selector:{select:{mode:"dropdown",options:[{value:"default",label:e("ed_layout_default")},{value:"compact",label:e("ed_layout_compact")}]}}}]},{name:"show_picture",selector:{boolean:{}}},{name:"room_popup",selector:{boolean:{}}},{name:"link_main_light",selector:{boolean:{}}},{name:"main_light",selector:{entity:{filter:Je.map(e=>({domain:e}))}}},{type:"expandable",name:"",title:e("ed_section_climate"),icon:"mdi:thermometer",flatten:!0,schema:[{name:"temperature_entity",selector:{entity:{filter:{domain:"sensor",device_class:"temperature"}}}},{name:"humidity_entity",selector:{entity:{filter:{domain:"sensor",device_class:"humidity"}}}},{type:"grid",name:"",schema:[{name:"comfort_temp_min",selector:{number:{mode:"box",step:.5}}},{name:"comfort_temp_max",selector:{number:{mode:"box",step:.5}}},{name:"comfort_hum_min",selector:{number:{mode:"box",min:0,max:100}}},{name:"comfort_hum_max",selector:{number:{mode:"box",min:0,max:100}}}]},{type:"grid",name:"",schema:[{name:"color_temp_low",selector:{ui_color:{}}},{name:"color_temp_high",selector:{ui_color:{}}},{name:"color_hum_low",selector:{ui_color:{}}},{name:"color_hum_high",selector:{ui_color:{}}}]},{name:"sensor_classes",selector:{select:{multiple:!0,mode:"list",options:Le.map(t=>({value:t,label:e(`sc_${t}`)}))}}},{name:"sensor_entities",selector:{entity:{multiple:!0,filter:{domain:"sensor"}}}}]},{type:"expandable",name:"",title:e("ed_section_modes"),icon:"mdi:home-switch-outline",flatten:!0,schema:[{name:"mode_entity",selector:{entity:{filter:[{domain:"input_select"},{domain:"select"}]}}},{name:"mode_default",selector:{select:{mode:"dropdown",custom_value:!0,options:this._modeOptions()}}},{name:"show_mode_names",selector:{boolean:{}}}]},{type:"expandable",name:"",title:e("ed_section_status"),icon:"mdi:list-status",flatten:!0,schema:[{name:"show_inactive",selector:{boolean:{}}},{name:"chip_colors",selector:{select:{mode:"dropdown",options:[{value:"state",label:e("ed_chip_colors_state")},{value:"category",label:e("ed_chip_colors_category")}]}}},{name:"max_chips",selector:{number:{min:0,max:12,mode:"box"}}},{name:"groups",selector:{select:{multiple:!0,reorder:!0,mode:"list",options:Pe.filter(e=>"presence"!==e).map(t=>({value:t,label:e(`g_${t}`)}))}}},{name:"top_groups",selector:{select:{multiple:!0,reorder:!0,mode:"list",options:Pe.filter(e=>"presence"!==e&&"alerts"!==e).map(t=>({value:t,label:e(`g_${t}`)}))}}},{name:"alert_classes",selector:{select:{multiple:!0,mode:"dropdown",options:ui.map(e=>({value:e,label:e.replace(/_/g," ")}))}}},{name:"presence_entities",selector:{entity:{multiple:!0,filter:[{domain:"binary_sensor"},{domain:"person"},{domain:"input_boolean"}]}}},{name:"exclude_entities",selector:{entity:{multiple:!0}}},{name:"battery_threshold",selector:{number:{min:1,max:100,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",title:e("ed_section_labels"),icon:"mdi:label-multiple-outline",flatten:!0,schema:[{name:"label_include",selector:{label:{multiple:!0}}},{name:"label_exclude",selector:{label:{multiple:!0}}},{name:"label_match",selector:{select:{mode:"dropdown",options:[{value:"any",label:e("ed_label_match_any")},{value:"all",label:e("ed_label_match_all")}]}}},{name:"label_from_device",selector:{boolean:{}}}]},{type:"expandable",name:"",title:e("ed_section_interactions"),icon:"mdi:gesture-tap",flatten:!0,schema:[{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}]}]}_modeOptions(){const e=this._config?Vt(this._config):void 0,t=e?this.hass?.states[e]?.attributes.options:void 0;return(Array.isArray(t)?t:[]).map(e=>({value:e,label:e}))}_actionSchema(e){const t=this._t;return[{name:"preset",selector:{select:{mode:"dropdown",options:[{value:"",label:t("ed_preset_none")},...st.map(e=>({value:e,label:t("lights_toggle"===e?"ed_preset_lights_toggle":`preset_${e}`)}))]}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"entity",selector:{entity:this._entityFilter(e)}},..."climate_setpoint"===e.preset?[{type:"grid",name:"",schema:[{name:"temperature",selector:{number:{mode:"box",step:.5}}},{name:"step",selector:{number:{mode:"box",step:.1,min:-10,max:10}}}]}]:[],{name:"color",selector:{ui_color:{}}},{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}}]}_entityFilter(e){const t={vacuum_area:"vacuum",scene:"scene",climate_setpoint:"climate",media_play_pause:"media_player",media_next:"media_player"}[e.preset??""];if(!t)return{};if("scene"===t&&this.hass&&this._config?.area){const e=this._config.area,t=Object.values(this.hass.entities??{}).filter(t=>t.entity_id.startsWith("scene.")&&(t.area_id??(t.device_id?this.hass.devices?.[t.device_id]?.area_id:void 0))===e).map(e=>e.entity_id);if(t.length)return{include_entities:t}}return{filter:{domain:t}}}_presetHint(e){switch(e.preset){case"vacuum_area":return this._t("ed_vacuum_hint");case"lights_on":case"lights_off":return this._t("ed_lights_hint",{dir:this._t("lights_on"===e.preset?"ed_dir_on":"ed_dir_off")});case"scene":return this._t("ed_scene_hint");case"climate_setpoint":return this._t("ed_climate_hint");case"media_play_pause":case"media_next":return this._t("ed_media_hint");default:return}}_formData(){const e=this._config,t=e=>Array.isArray(e)?{min:e[0],max:e[1]}:e??{},i=t(e.comfort_temperature),o=t(e.comfort_humidity);return{layout:"default",show_picture:!0,room_popup:!0,show_inactive:!1,chip_colors:"state",max_chips:3,battery_threshold:20,link_main_light:!0,show_mode_names:!0,top_groups:Oe,...e,label_include:Se(e.label_filter?.include),label_exclude:Se(e.label_filter?.exclude),label_match:e.label_filter?.match??"any",label_from_device:e.label_filter?.from_device??!0,color_temp_low:e.colors?.temperature_low,color_temp_high:e.colors?.temperature_high,color_hum_low:e.colors?.humidity_low,color_hum_high:e.colors?.humidity_high,comfort_temp_min:i.min,comfort_temp_max:i.max,comfort_hum_min:o.min,comfort_hum_max:o.max}}_mainChanged(e){e.stopPropagation();const t={...e.detail.value},i=(e,t)=>void 0===e&&void 0===t?void 0:pi({min:e,max:t}),o=i(t.comfort_temp_min,t.comfort_temp_max),n=i(t.comfort_hum_min,t.comfort_hum_max);delete t.comfort_temp_min,delete t.comfort_temp_max,delete t.comfort_hum_min,delete t.comfort_hum_max;const a=pi({temperature_low:t.color_temp_low,temperature_high:t.color_temp_high,humidity_low:t.color_hum_low,humidity_high:t.color_hum_high});for(const e of["color_temp_low","color_temp_high","color_hum_low","color_hum_high"])delete t[e];const r=pi({include:t.label_include,exclude:t.label_exclude,match:"all"===t.label_match?"all":void 0,from_device:!1!==t.label_from_device&&void 0});for(const e of["label_include","label_exclude","label_match","label_from_device"])delete t[e];t.label_filter=Object.keys(r).length?r:void 0,t.colors=Object.keys(a).length?a:void 0,JSON.stringify(t.top_groups)===JSON.stringify(Oe)&&delete t.top_groups;const s=pi({...t,comfort_temperature:o&&Object.keys(o).length?o:void 0,comfort_humidity:n&&Object.keys(n).length?n:void 0,actions:this._config?.actions});"default"===s.layout&&delete s.layout,!0===s.show_picture&&delete s.show_picture,!0===s.room_popup&&delete s.room_popup,!1===s.show_inactive&&delete s.show_inactive,"state"===s.chip_colors&&delete s.chip_colors,3===s.max_chips&&delete s.max_chips,20===s.battery_threshold&&delete s.battery_threshold,!0===s.link_main_light&&delete s.link_main_light,!0===s.show_mode_names&&delete s.show_mode_names,this._commit(s)}_actionChanged(e,t){t.stopPropagation();const i=[...this._config?.actions??[]];i[e]=pi({...t.detail.value}),this._commit({...this._config,actions:i})}_addAction(){const e=[...this._config?.actions??[],{preset:"lights_toggle"}];this._open=new Set([...this._open,e.length-1]),this._commit({...this._config,actions:e})}_removeAction(e){const t=[...this._config?.actions??[]];t.splice(e,1),this._open=new Set,this._commit(pi({...this._config,actions:t}))}_moveAction(e,t){const i=[...this._config?.actions??[]],o=e+t;o<0||o>=i.length||([i[e],i[o]]=[i[o],i[e]],this._open=new Set,this._commit({...this._config,actions:i}))}_toggleOpen(e){const t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}_commit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config||!this._ready)return G;const e=this._config.actions??[];return W`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${this._mainSchema()}
        .computeLabel=${this._label}
        @value-changed=${this._mainChanged}
      ></ha-form>

      <div class="section">
        <div class="section-title"><ha-icon icon="mdi:gesture-tap-button"></ha-icon>${this._t("ed_section_actions")}</div>
        ${e.map((t,i)=>this._renderAction(t,i,e.length))}
        <button class="add" @click=${this._addAction}>
          <ha-icon icon="mdi:plus"></ha-icon>${this._t("ed_add_action")}
        </button>
      </div>
    `}_renderAction(e,t,i){const o=this._open.has(t),n=e.name||(e.preset?this._t(`preset_${e.preset}`):e.entity)||this._t("ed_action_n",{n:t+1});return W`
      <div class="action-item">
        <div class="action-head">
          <button class="head-main" @click=${()=>this._toggleOpen(t)} aria-expanded=${String(o)}>
            <ha-icon .icon=${o?"mdi:chevron-down":"mdi:chevron-right"}></ha-icon>
            <span>${n}</span>
          </button>
          <button class="icon-btn" title=${this._t("ed_move_up")} ?disabled=${0===t} @click=${()=>this._moveAction(t,-1)}>
            <ha-icon icon="mdi:arrow-up"></ha-icon>
          </button>
          <button class="icon-btn" title=${this._t("ed_move_down")} ?disabled=${t===i-1} @click=${()=>this._moveAction(t,1)}>
            <ha-icon icon="mdi:arrow-down"></ha-icon>
          </button>
          <button class="icon-btn danger" title=${this._t("ed_remove")} @click=${()=>this._removeAction(t)}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${o?W`
              <div class="action-body">
                ${this._presetHint(e)?W`<p class="hint">${this._presetHint(e)}</p>`:G}
                <ha-form
                  .hass=${this.hass}
                  .data=${{preset:"",...e}}
                  .schema=${this._actionSchema(e)}
                  .computeLabel=${this._label}
                  @value-changed=${e=>this._actionChanged(t,e)}
                ></ha-form>
              </div>
            `:G}
      </div>
    `}}hi.styles=r`
    :host { display: block; }
    .section { margin-top: 24px; display: flex; flex-direction: column; gap: 8px; }
    .section-title {
      display: flex; align-items: center; gap: 8px;
      font-weight: 500; font-size: 15px; color: var(--primary-text-color);
      --mdc-icon-size: 20px;
    }
    .section-title ha-icon { color: var(--secondary-text-color); }
    .action-item {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      overflow: hidden;
    }
    .action-head { display: flex; align-items: center; gap: 2px; padding: 4px; }
    button {
      font: inherit; color: var(--primary-text-color); background: none; border: none; cursor: pointer;
      border-radius: 8px; --mdc-icon-size: 20px;
    }
    button:hover:not([disabled]) { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
    button[disabled] { opacity: 0.35; cursor: default; }
    .head-main {
      flex: 1; display: flex; align-items: center; gap: 6px; padding: 8px; text-align: left; min-width: 0;
    }
    .head-main span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .icon-btn { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; }
    .icon-btn.danger ha-icon { color: var(--error-color, #db4437); }
    .action-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color); }
    .hint { margin: 8px 0; font-size: 13px; color: var(--secondary-text-color); }
    .add {
      display: flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px; border: 1px dashed var(--divider-color); border-radius: 12px; color: var(--primary-color);
      font-weight: 500;
    }
  `,e([he({attribute:!1})],hi.prototype,"hass",void 0),e([me()],hi.prototype,"_config",void 0),e([me()],hi.prototype,"_open",void 0),e([me()],hi.prototype,"_ready",void 0),customElements.get("area-pulse-card-editor")||customElements.define("area-pulse-card-editor",hi);const mi={"":"var(--secondary-text-color)",on:"var(--apc-amber)",warn:"var(--apc-orange)",bad:"var(--apc-red)"},_i={presence:{icon:"mdi:account",iconOff:"mdi:account-outline",color:"var(--apc-green)"},motion:{icon:"mdi:motion-sensor",iconOff:"mdi:motion-sensor-off",color:"var(--apc-cyan)"},doors:{icon:"mdi:door-open",iconOff:"mdi:door-closed",color:"var(--apc-orange)"},windows:{icon:"mdi:window-open-variant",iconOff:"mdi:window-closed-variant",color:"var(--apc-orange)"},covers:{icon:"mdi:window-shutter-open",iconOff:"mdi:window-shutter",color:"var(--apc-purple)"},locks:{icon:"mdi:lock-open-variant",iconOff:"mdi:lock",color:"var(--apc-deep-orange)"},lights:{icon:"mdi:lightbulb-on",iconOff:"mdi:lightbulb-outline",color:"var(--apc-amber)"},fans:{icon:"mdi:fan",iconOff:"mdi:fan-off",color:"var(--apc-light-blue)"},switches:{icon:"mdi:power-socket-eu",iconOff:"mdi:power-plug-off-outline",color:"var(--apc-teal)"},media:{icon:"mdi:play-circle",iconOff:"mdi:speaker",color:"var(--apc-indigo)"},climate:{icon:"mdi:thermostat",iconOff:"mdi:thermostat",color:"var(--apc-deep-orange)"},alerts:{icon:"mdi:alert",iconOff:"mdi:shield-check",color:"var(--apc-red)"},batteries:{icon:"mdi:battery-alert-variant-outline",iconOff:"mdi:battery",color:"var(--apc-red)"}},gi={illuminance:"mdi:brightness-5",aqi:"mdi:leaf",carbon_dioxide:"mdi:molecule-co2",carbon_monoxide:"mdi:molecule-co",pm1:"mdi:grain",pm25:"mdi:blur",pm10:"mdi:blur-radial",volatile_organic_compounds:"mdi:air-filter",volatile_organic_compounds_parts:"mdi:air-filter",nitrogen_dioxide:"mdi:molecule",nitrogen_monoxide:"mdi:molecule",nitrous_oxide:"mdi:molecule",ozone:"mdi:molecule",sulphur_dioxide:"mdi:molecule",pressure:"mdi:gauge",power:"mdi:flash",energy:"mdi:lightning-bolt",sound_pressure:"mdi:waveform",temperature:"mdi:thermometer",humidity:"mdi:water-percent"},fi="mdi:texture-box";class vi extends le{constructor(){super(...arguments),this.layout="default",this.dark=!1,this._onDialogClosed=()=>{if(this._reopen){const e=this._reopen;this._reopen=void 0,"room"===e?this._openRoom(!0):this._openPopup(e)}},this._room=!1,this._roomLabels={},this._roomUi={query:"",collapsed:new Set,expanded:new Set},this._roomScroll=0,this._labelsRequested=!1,this._indexDeps=[],this._watched=new Set,this._stop=e=>e.stopPropagation(),this._tileSources=new WeakMap}static getConfigElement(){return document.createElement("area-pulse-card-editor")}static getStubConfig(e){const t=Object.values(e?.areas??{});return{area:t[0]?.area_id??"",actions:[{preset:"lights_toggle"},{preset:"everything_off"}]}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.actions&&!Array.isArray(e.actions))throw new Error("`actions` must be a list");if(e.label_filter&&("object"!=typeof e.label_filter||Array.isArray(e.label_filter)))throw new Error("`label_filter` must be a map with `include` and/or `exclude`");if(void 0!==e.chip_colors&&"state"!==e.chip_colors&&"category"!==e.chip_colors)throw new Error("`chip_colors` must be `state` or `category`");if(void 0!==e.max_chips&&!(Number.isInteger(e.max_chips)&&e.max_chips>=0))throw new Error("`max_chips` must be a whole number, 0 or more (0 shows every chip)");if(void 0!==e.sensor_entities&&!Array.isArray(e.sensor_entities))throw new Error("`sensor_entities` must be a list of entities");if(void 0!==e.modes&&!Array.isArray(e.modes))throw new Error("`modes` must be a list");const t=function(e){if(void 0!==e){if(!Ht(e))return"`popup_cards` must be a map with `domains` and/or `entities`";for(const t of["domains","entities"]){const i=e[t];if(void 0!==i){if(!Ht(i))return`\`popup_cards.${t}\` must be a map (${"domains"===t?"domain":"entity"}: card config)`;for(const[e,o]of Object.entries(i))if(!Ht(o)||"string"!=typeof o.type||!o.type)return`\`popup_cards.${t}.${e}\` needs a card config with a \`type\``}}}}(e.popup_cards);if(t)throw new Error(t);this._config={...e},this.layout="compact"===e.layout?"compact":"default",this._popup=void 0,this._room=!1,this._indexDeps=[]}getCardSize(){const e=this._config?.actions?.length?1:0,t=this._config?.mode_entity||this._config?.modes?.length?1:0;return("compact"===this.layout?2:3)+e+t}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._ticker=window.setInterval(()=>this.requestUpdate(),3e4),window.addEventListener("dialog-closed",this._onDialogClosed)}disconnectedCallback(){super.disconnectedCallback(),this._ticker&&window.clearInterval(this._ticker),window.removeEventListener("dialog-closed",this._onDialogClosed),this._releaseScroll()}shouldUpdate(e){if(!this._config)return!1;if(e.has("hass")&&this.hass){const e=this.hass;for(const t of this._tiles??[])this._syncTile(t,e);for(const t of this._roomTiles?.values()??[])this._syncTile(t,e)}if(!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),i=this.hass;if(!t||!i)return!0;if(t.entities!==i.entities||t.devices!==i.devices||t.areas!==i.areas||t.locale!==i.locale||t.language!==i.language||t.themes!==i.themes)return!0;for(const e of this._watched)if(t.states[e]!==i.states[e])return!0;return!1}willUpdate(){const e=this.hass,t=this._config;if(!e||!t)return;this.dark=!!e.themes?.darkMode,this._ensureLabelRegistry();const i=[e.entities,e.devices,e.areas,t,this._labelRegistry];if(!this._index||i.some((e,t)=>e!==this._indexDeps[t])){this._labelFilter=Me(t.label_filter,this._labelRegistry),this._index=Ie(e,t.area,t.exclude_entities??[],this._labelFilter),this._indexDeps=i;const o=e.areas?.[t.area];this._watched=function(e,t){const i=new Set(t.withDiagnostic);for(const t of[e.temperature_entity,e.humidity_entity,e.main_light,e.mode_entity,...e.presence_entities??[],...e.sensor_entities??[],...(e.modes??[]).map(e=>e?.entity)])t&&i.add(t);for(const t of e.actions??[])t.entity&&i.add(t.entity);return i}(t,this._index),o?.temperature_entity_id&&this._watched.add(o.temperature_entity_id),o?.humidity_entity_id&&this._watched.add(o.humidity_entity_id)}}_ensureLabelRegistry(){var e;!this._labelsRequested&&this.hass&&Ce(this._config?.label_filter)&&(this._labelsRequested=!0,(e=this.hass,Te||(Te=e.callWS({type:"config/label_registry/list"}).catch(e=>{throw Te=void 0,e})),Te).then(e=>this._labelRegistry=e).catch(()=>{}))}_getIndex(){const{hass:e,_config:t}=this;return this._index??Ie(e,t.area,t.exclude_entities??[],Me(t.label_filter,this._labelRegistry))}render(){const e=this.hass,t=this._config;if(!e||!t)return G;if(!t.area)return this._warning(rt(e,"pick_area"));const i=e.areas?.[t.area];if(!i)return this._warning(rt(e,"area_not_found",{area:t.area}));const o=this._getIndex(),n=We(e,t,o),a=Be(e,o,"temperature",t.temperature_entity??i.temperature_entity_id),r=Be(e,o,"humidity",t.humidity_entity??i.humidity_entity_id),s=[...(t.sensor_classes??[]).map(t=>Be(e,o,t)).filter(e=>!!e),...Ye(e,t.sensor_entities)],c=(t.actions??[]).map(t=>ht(e,t,i,n,o,!!this._labelFilter?.active)),l=n.presence,d=!!l?.active.length,u=n.alerts?.active??[],p=t.color?wt(t.color):void 0,h=!1!==t.show_picture&&!!i.picture,m=this._roomEnabled(o),_=this._hasAction(t.tap_action)||this._hasAction(t.hold_action)||m&&!t.tap_action,g=Ze(e,t,o),f=g?e.states[g]:void 0,v="on"===f?.state,b=v?f:(n.lights?.active??[]).map(t=>e.states[t]).find(e=>!!e),y=b?tt(b):void 0,w=function(e){const t=Qe(e?.attributes.brightness);return.1+.12*(void 0===t?1:Math.min(1,Math.max(0,t/255)))}(b),x=v?tt(f):void 0,$={};p&&($["--apc-accent"]=p),y&&($["--apc-glow-rgb"]=y.join(",")),b&&($["--apc-glow-alpha"]=w.toFixed(3)),x&&($["--apc-light-rgb"]=x.join(","));const k=t.colors??{};k.temperature_low&&($["--apc-temp-low"]=wt(k.temperature_low)),k.temperature_high&&($["--apc-temp-high"]=wt(k.temperature_high)),k.humidity_low&&($["--apc-hum-low"]=wt(k.humidity_low)),k.humidity_high&&($["--apc-hum-high"]=wt(k.humidity_high));const A={"area-icon":!0,occupied:d&&!g,linked:!!g,"light-on":v},S=this._chipModel(n,m),C=new Set(S.shown.map(e=>e.group).filter(e=>!!e)),E=W`<ha-icon .icon=${t.icon||i.icon||fi}></ha-icon>`,M=d?W`<span class="presence-dot"></span>`:G;return W`
      <ha-card class=${be({alerting:u.length>0})} style=${ke($)}>
        ${h?W`<div class="picture" style=${ke({backgroundImage:`url("${i.picture}")`})}></div>`:G}
        <div class=${be({glow:!0,on:!!b})}></div>
        <div class="content">
          <div
            class=${be({header:!0,clickable:_})}
            role=${_?"button":G}
            tabindex=${_?"0":G}
            ${ti({hasHold:this._hasAction(t.hold_action),hasDoubleTap:this._hasAction(t.double_tap_action),disabled:!_})}
            @apc-action=${e=>this._cardAction(e.detail.action)}
          >
            ${g?W`<div
                  class=${be(A)}
                  role="button"
                  tabindex="0"
                  aria-pressed=${String(v)}
                  aria-label=${rt(e,"toggle_light",{name:this._entityName(f)})}
                  title=${this._entityName(f)}
                  ${ti({hasHold:!0})}
                  @apc-action=${e=>this._mainLightAction(g,e.detail.action)}
                  @pointerdown=${this._stop}
                  @pointerup=${this._stop}
                  @click=${this._stop}
                  @keydown=${this._stop}
                >
                  ${E}${M}
                </div>`:W`<div class=${be(A)}>${E}${M}</div>`}
            <div class="titles">
              <div class="name">${t.name||i.name}</div>
              <div class="secondary">${this._secondary(n,C)}</div>
            </div>
            ${this._renderClimate(a,r,s)}
          </div>
          ${this._renderLabelHint(o)}
          ${u.length?we(u.join(),this._renderAlertBanner(u)):G}
          ${this._renderChips(S)}
          ${this._renderModes()}
          ${c.length?this._renderActions(c):G}
        </div>
      </ha-card>
      ${this._popup&&n[this._popup]?this._renderPopup(n[this._popup],i):G}
      ${this._room?this._renderRoom(i,n,a,r):G}
    `}_renderLabelHint(e){const t=this._labelFilter;return t?.active&&0!==t.include.size?e.primary.length>0||0===e.unfilteredCount?G:W`
      <div class="hint">
        <ha-icon icon="mdi:label-off-outline"></ha-icon>
        <span>${rt(this.hass,"no_label_match",{labels:t.includeNames.join(", ")})}</span>
      </div>
    `:G}_warning(e){return W`<ha-card><div class="warning"><ha-icon icon="mdi:alert-outline"></ha-icon>${e}</div></ha-card>`}_secondary(e,t=new Set){const i=this.hass,o=[],n=e.presence;if(n){const e=n.active.length>0,t=this._lastChange(e?n.active:n.entities),a=rt(i,e?"occupied":"clear");o.push(void 0!==t?`${a} ${rt(i,"for",{t:this._ago(t)})}`:a)}const a=e.lights;if(a?.active.length&&!t.has("lights")&&o.push(rt(i,1===a.active.length?"light_on":"lights_on_n",{n:a.active.length})),!o.length){const n=e.media;n?.active.length&&!t.has("media")&&o.push(rt(i,"media_playing"))}return o.map((e,t)=>W`${t?W`<span class="dot">·</span>`:G}${e}`)}_renderClimate(e,t,i=[]){if(!e&&!t&&!i.length)return G;const o=this._config,n=e?.unit||"°",a=e?Ge(e.value,o.comfort_temperature,n.includes("F")?[68,76]:[19,25]):"ok",r=t?Ge(t.value,o.comfort_humidity,[35,65]):"ok";return W`
      <div class="climate">
        ${e?W`<div
              class="temp ${a}"
              title=${e.entities.length>1?`Median of ${e.entities.length} sensors`:""}
              @click=${t=>this._moreInfo(e.entities[0],t)}
            >
              ${this._num(e.value,1)}<span class="unit">${n}</span>
            </div>`:G}
        ${t||i.length?W`<div class="readings">
              ${t?W`<div class="hum ${r}" @click=${e=>this._moreInfo(t.entities[0],e)}>
                    <ha-icon .icon=${"low"===r?"mdi:water-percent-alert":"mdi:water-percent"}></ha-icon>${this._num(t.value,0)}${t.unit}
                  </div>`:G}
              ${i.map(e=>{const t=function(e){return"carbon_dioxide"===e.deviceClass?e.value>=1500?"bad":e.value>=1e3?"warn":"":"pm25"===e.deviceClass?e.value>=35?"bad":e.value>=12?"warn":"":"pm10"===e.deviceClass?e.value>=155?"bad":e.value>=55?"warn":"":"aqi"===e.deviceClass?e.value>=151?"bad":e.value>=101?"warn":"":""}(e),i=this.hass.states[e.entities[0]],n=(o.sensor_entities?.includes(e.entities[0])&&1===e.entities.length?i?.attributes.icon:void 0)??gi[e.deviceClass]??"mdi:gauge";return W`<div
                  class="hum reading ${t}"
                  title=${this._entityName(i)}
                  @click=${t=>this._moreInfo(e.entities[0],t)}
                >
                  <ha-icon .icon=${n}></ha-icon>${this._num(e.value,Math.abs(e.value)>=100?0:1)}${e.unit?` ${e.unit}`:""}
                </div>`})}
            </div>`:G}
      </div>
    `}_renderAlertBanner(e){const t=this.hass,i=t.states[e[0]],o=1===e.length?`${this._entityName(i)} · ${this._formatState(i)}`:`${rt(t,"alerts_n",{n:e.length})}: ${e.map(e=>this._entityName(t.states[e])).join(", ")}`;return W`
      <div
        class="alert-banner"
        role="alert"
        @click=${()=>1===e.length?this._moreInfo(e[0]):this._openPopup("alerts")}
      >
        <ha-icon icon="mdi:alert"></ha-icon>
        <span class="text">${o}</span>
      </div>
    `}_chipModel(e,t){const i=this._config,o=(i.groups??Pe).filter(e=>"presence"!==e),n=new Set(i.top_groups??Oe),a=!0===i.show_inactive,r=[];for(const t of o){const i=e[t];i&&(("alerts"!==t||"compact"===this.layout&&i.active.length)&&("batteries"!==t||i.active.length)&&(i.active.length||a)&&r.push({group:t,active:i.active.length>0,top:n.has(t),render:()=>this._groupChip(i)}))}const s=t?i.max_chips??3:0;return{...Xe(r,s),capped:s>0}}_renderChips(e){const{shown:t,hidden:i,capped:o}=e;if(!t.length)return G;if(o){const e=this.hass;return W`
        <div class="chip-rows">
          <div class="chips">
            ${t.map(e=>e.render())}
            ${i.length?W`<button
                  class="chip more"
                  aria-haspopup="dialog"
                  aria-label=${rt(e,"more_n",{n:i.length})}
                  title=${rt(e,"more_n",{n:i.length})}
                  @click=${()=>this._openRoom()}
                >
                  <span class="label">+${i.length}</span>
                </button>`:G}
          </div>
        </div>
      `}const n=t.filter(e=>e.top).map(e=>e.render()),a=t.filter(e=>!e.top).map(e=>e.render());return W`
      <div class="chip-rows">
        ${n.length?W`<div class="chips">${n}</div>`:G}
        ${a.length?W`<div class="chips">${a}</div>`:G}
      </div>
    `}get _calmChips(){return"category"!==this._config?.chip_colors}_groupChip(e){const t=_i[e.id],i=e.active.length>0,o=this._calmChips;let n=o?mi[function(e){switch(e){case"alerts":case"batteries":case"locks":return"bad";case"doors":case"windows":return"warn";case"lights":return"on";default:return""}}(e.id)]:t.color,a=i?t.icon:t.iconOff,r=this._groupLabel(e);if("climate"===e.id){const t=this.hass.states[e.active[0]??e.entities[0]],i=String(t?.attributes.hvac_action??("off"===t?.state?"off":"idle"));"cooling"===i?(o||(n="var(--apc-blue)"),a="mdi:snowflake"):"heating"===i?a="mdi:fire":"drying"===i?(o||(n="var(--apc-amber)"),a="mdi:water-percent"):"fan"===i&&(o||(n="var(--apc-light-blue)"),a="mdi:fan"),r=this._climateLabel(t,i)}return W`
      <button
        class=${be({chip:!0,active:i,calm:o,selected:this._popup===e.id})}
        style=${ke({"--c":n})}
        aria-haspopup=${e.entities.length>1?"dialog":G}
        @click=${()=>this._chipClick(e)}
      >
        <ha-icon .icon=${a}></ha-icon>
        <span class="label">${r}</span>
      </button>
    `}_groupLabel(e){const t=this.hass,i=e.active.length,o=(e,o,n)=>0===i?rt(t,n):rt(t,1===i?e:o,{n:i});switch(e.id){case"motion":return rt(t,i?"motion":"no_motion");case"doors":return o("door_open","doors_open","doors_closed");case"windows":return o("window_open","windows_open","windows_closed");case"covers":return o("cover_open","covers_open_n","covers_closed");case"locks":return o("lock_unlocked","lock_unlocked","locks_locked");case"lights":return o("light_on","lights_on_n","lights_off_all");case"fans":return o("fan_on","fans_on_n","fans_off_all");case"switches":return o("switch_on","switches_on_n","switches_off_all");case"media":{if(!i)return rt(t,"media_idle");const o=t.states[e.active[0]].attributes.media_title;return 1===i&&o?o:rt(t,"media_playing")}case"alerts":return 1===i?rt(t,"alert"):rt(t,"alerts_n",{n:i});case"batteries":return rt(t,1===i?"battery_low":"batteries_low",{n:i});default:return""}}_climateLabel(e,t){const i=this.hass;if(!e)return"";const o=`climate_${t}`,n=["heating","cooling","drying","fan","idle","off"].includes(t)?rt(i,o):this._formatState(e),a=e.attributes.temperature,r=e.attributes.target_temp_low,s=e.attributes.target_temp_high;return"off"===e.state?n:"number"==typeof a?`${n} · ${this._num(a,1)}°`:"number"==typeof r&&"number"==typeof s?`${n} · ${this._num(r,0)}–${this._num(s,0)}°`:n}_renderActions(e){return W`
      <div class=${be({actions:!0,dense:e.length>=4})}>
        ${e.map(e=>W`
            <button
              class=${be({action:!0,active:e.active})}
              style=${ke({"--c":e.color,"--apc-action-icon":yt(e,this._calmChips)})}
              title=${e.name}
              aria-label=${e.name}
              ?disabled=${e.disabled}
              ${ti({hasHold:this._hasAction(e.hold_action),hasDoubleTap:this._hasAction(e.double_tap_action),disabled:e.disabled})}
              @apc-action=${t=>this._quickAction(e,t.detail.action)}
            >
              <ha-icon .icon=${e.icon}></ha-icon>
              <span class="label">${e.name}</span>
            </button>
          `)}
      </div>
    `}_renderModes(){const e=this._config;if(!e.mode_entity&&!e.modes?.length)return G;const t=Jt(this.hass,e);return t.length?W`
      <div class="modes" role="group">
        ${t.map(e=>this._renderMode(e))}
      </div>
    `:G}_renderMode(e){const t=!1!==this._config.show_mode_names&&!!e.name,i=void 0!==e.resetTo?`${e.name} · ${rt(this.hass,"mode_back_to",{mode:e.resetTo})}`:e.name;return W`
      <button
        class=${be({mode:!0,active:e.active,"icon-only":!t})}
        style=${ke({"--c":e.color?wt(e.color):"var(--apc-accent)"})}
        aria-pressed=${String(e.active)}
        aria-label=${i}
        title=${i}
        ${ti({hasHold:!!e.hold_action})}
        @apc-action=${t=>this._fireAction({entity:e.entity,tap_action:e.tap_action,hold_action:e.hold_action},t.detail.action)}
      >
        <ha-icon .icon=${e.icon}></ha-icon>
        ${t?W`<span class="mode-name">${e.name}</span>`:G}
      </button>
    `}_hasAction(e){return!!e&&"none"!==e.action}_chipClick(e){1!==e.entities.length?this._openPopup(e.id):this._moreInfo(e.entities[0])}_mainLightAction(e,t){"hold"===t?this._moreInfo(e):this._fireAction({entity:e,tap_action:{action:"toggle"}},"tap")}_cardAction(e){const t=this._config;"tap"!==e||t.tap_action||!this._roomEnabled(this._getIndex())?this._fireAction({tap_action:t.tap_action,hold_action:t.hold_action,double_tap_action:t.double_tap_action},e):this._openRoom()}_quickAction(e,t){this._fireAction({entity:e.entity,tap_action:e.tap_action,hold_action:e.hold_action,double_tap_action:e.double_tap_action},t)}_fireAction(e,t){const i=e[`${t}_action`];this._hasAction(i)&&this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:e,action:t}}))}_moreInfo(e,t){t?.stopPropagation(),e&&((this._popup||this._room)&&this._onPopupMoreInfo(),this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}})))}_currentGroups(){return this.hass&&this._config?We(this.hass,this._config,this._getIndex()):{}}_sortedEntities(e){return[...e.entities].sort((t,i)=>Number(e.active.includes(i))-Number(e.active.includes(t))||this._entityName(this.hass.states[t]).localeCompare(this._entityName(this.hass.states[i])))}async _loadHelpers(){try{return await(window.loadCardHelpers?.())??void 0}catch{return}}async _openPopup(e){const t=this._currentGroups()[e];if(!t)return;this._popup=e,this._room=!1,this._tiles=void 0;const i=await this._loadHelpers();if(this._popup!==e)return;if(!i)return void(this._tiles=null);const o=await Promise.all(this._sortedEntities(t).map(e=>this._createTile(i,e)));this._popup===e&&(this._tiles=o)}async _createTile(e,t,i){const o=this.hass.states[t],n=i??this._entityName(o),a=qt(t,o,n,this._config?.popup_cards),r=await e.createCardElement(a);return this._tileSources.set(r,{entity:t,name:n,state:o,key:JSON.stringify(a)}),r.hass=this.hass,r}_syncTile(e,t){const i=this._tileSources.get(e),o=t.states[i?.entity??""];if(i&&o!==i.state){i.state=o;const t=qt(i.entity,o,i.name,this._config?.popup_cards),n=JSON.stringify(t),a=e;if(n!==i.key&&a.setConfig){i.key=n;try{a.setConfig(t)}catch{}}}e.hass=t}_closePopup(){this.renderRoot.querySelector("dialog.apc-popup")?.close()}_releaseScroll(){this._unlockScroll?.(),this._unlockScroll=void 0}_onPopupClosed(){this._releaseScroll(),this._popup=void 0,this._tiles=void 0,this._room=!1,this._roomTiles=void 0,this._roomModel=void 0,this._roomDevices=void 0}_onPopupClick(e){e.target===e.currentTarget&&this._closePopup()}_onPopupMoreInfo(){this._room?(this._roomScroll=this.renderRoot.querySelector(".room-body")?.scrollTop??0,this._reopen="room"):this._reopen=this._popup,this._closePopup()}updated(){const e=this.renderRoot.querySelector("dialog.apc-popup");if(e&&!e.open){try{e.showModal()}catch{e.setAttribute("open","")}if(this._releaseScroll(),this._unlockScroll=ci(e),this._room&&this._roomScroll){const t=e.querySelector(".room-body");t&&(t.scrollTop=this._roomScroll),this._roomScroll=0}}}_bulkActions(e){const t=e.active.length>0,i=e=>rt(this.hass,e);switch(e.id){case"lights":return[t?{label:i("turn_all_off"),icon:"mdi:lightbulb-group-off-outline",service:"light.turn_off"}:{label:i("turn_all_on"),icon:"mdi:lightbulb-group",service:"light.turn_on"}];case"switches":return[t?{label:i("turn_all_off"),icon:"mdi:power-plug-off-outline",service:"switch.turn_off"}:{label:i("turn_all_on"),icon:"mdi:power-plug-outline",service:"switch.turn_on"}];case"fans":return[t?{label:i("turn_all_off"),icon:"mdi:fan-off",service:"fan.turn_off"}:{label:i("turn_all_on"),icon:"mdi:fan",service:"fan.turn_on"}];case"covers":return[{label:i("open_all"),icon:"mdi:arrow-up",service:"cover.open_cover"},{label:i("close_all"),icon:"mdi:arrow-down",service:"cover.close_cover"}];case"media":return t?[{label:i("pause_all"),icon:"mdi:pause",service:"media_player.media_pause"}]:[];default:return[]}}_bulk(e,t){this._fireAction({tap_action:{action:"perform-action",perform_action:t,target:{entity_id:[...e.entities]}}},"tap")}_renderPopup(e,t){const i=this.hass,o=_i[e.id],n=e.active.length>0,a="alerts"===e.id?rt(i,"g_alerts"):rt(i,`g_${e.id}`),r=`${this._config.name||t.name} · ${rt(i,"n_of_m_active",{n:e.active.length,m:e.entities.length})}`;return W`
      <dialog
        class="apc-popup"
        aria-label=${a}
        style=${ke({"--c":o.color})}
        @close=${this._onPopupClosed}
        @click=${this._onPopupClick}
        @hass-more-info=${this._onPopupMoreInfo}
      >
        <div class="popup-surface">
          <header class="popup-head">
            <div class=${be({"popup-icon":!0,active:n})}>
              <ha-icon .icon=${n?o.icon:o.iconOff}></ha-icon>
            </div>
            <div class="popup-titles">
              <div class="popup-title">${a}</div>
              <div class="popup-sub">${r}</div>
            </div>
            <button class="popup-close" aria-label=${rt(i,"close")} @click=${()=>this._closePopup()}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </header>
          ${this._bulkActions(e).length?W`<div class="popup-bulk">
                ${this._bulkActions(e).map(t=>W`<button class=${be({bulk:!0,calm:this._calmChips})} @click=${()=>this._bulk(e,t.service)}>
                    <ha-icon .icon=${t.icon}></ha-icon>${t.label}
                  </button>`)}
              </div>`:G}
          <div class="popup-grid">
            ${void 0===this._tiles?G:null===this._tiles?this._sortedEntities(e).map(t=>this._fallbackTile(t,e)):this._tiles}
          </div>
        </div>
      </dialog>
    `}_fallbackTile(e,t){return this._miniTile(e,{color:_i[t.id].color,active:t.active.includes(e)})}_miniTile(e,t){const i=this.hass,o=i.states[e];if(!o)return G;const n=e.startsWith("light.")?tt(o):void 0,a=n?`rgb(${n.join(",")})`:t.color,r=Date.parse(o.last_changed),s=e.split(".")[0],c=["light","switch","fan","input_boolean","cover","media_player","lock"].includes(s),l=Rt[s],d=t.sub??(l?this._lastRun(o):`${this._formatState(o)}${Number.isNaN(r)?"":` · ${this._ago(r)}`}`);return W`
      <div
        class=${be({"mini-tile":!0,active:t.active})}
        style=${ke({"--c":a})}
        role="button"
        tabindex="0"
        ${ti({hasHold:!0})}
        @apc-action=${t=>{"hold"===t.detail.action||!c&&!l?this._moreInfo(e):l?this._fireAction({tap_action:{action:"perform-action",perform_action:l,target:{entity_id:e}}},"tap"):this._fireAction({entity:e,tap_action:{action:"toggle"}},"tap")}}
      >
        <div class="mt-icon"><ha-state-icon .hass=${i} .stateObj=${o}></ha-state-icon></div>
        <div class="mt-text">
          <div class="mt-name" title=${this._entityName(o)}>${t.name??this._entityName(o)}</div>
          <div class="mt-state">${d}</div>
        </div>
      </div>
    `}_lastRun(e){if("unavailable"===e.state)return this._formatState(e);const t=e.entity_id.startsWith("script.")?e.attributes.last_triggered:e.state,i=t?Date.parse(t):NaN;return Number.isNaN(i)?"":rt(this.hass,"last_run",{ago:this._ago(i)})}_roomEnabled(e){return!1!==this._config?.room_popup&&e.primary.length>0}async _openRoom(e=!1){const{hass:t,_config:i}=this;if(!t||!i)return;e||(this._roomUi={query:"",collapsed:new Set,expanded:new Set});const o=function(e,t,i){const o=new Set(t.alert_classes??ze),n=t.battery_threshold??20,a=new Map,r=(e,t)=>{let i=a.get(e);return i||(i={id:e,kind:t,entities:[]},a.set(e,i)),i},s={},c=[],l=[],d=[];for(const t of i.withDiagnostic)Lt(e.states[t],n)&&(l.push(t),s[t]="battery");for(const t of i.primary){const i=e.states[t];if(!i||s[t])continue;const n=Ct(t);if(At.has(n))continue;if("unavailable"===i.state&&!St.has(n)){d.push(t),s[t]="unavailable";continue}if("binary_sensor"===n&&"on"===i.state&&o.has(Et(i)??"")){c.push(t),s[t]="alert";continue}const a=kt[n]??"other";r(a,"status"===a?"status":"sensors"===a?"stats":"tiles").entities.push(t)}const u=Pt(e),p=r("attention","status");p.entities=[...c.sort(u),...l.sort(u),...d.sort(u)],p.reasons=s;const h=[];for(const t of $t){const i=a.get(t);i&&0!==i.entities.length&&("attention"!==t&&Ot(e,i),h.push(i))}return{sections:h,total:h.reduce((e,t)=>e+t.entities.length,0)}}(t,i,this._getIndex()),n=e=>o.sections.filter(t=>t.kind===e).flatMap(e=>e.entities);this._roomModel=o,this._roomLabels=Wt(t,i.area,n("stats"),[...n("tiles"),...n("status")]),this._popup=void 0,this._tiles=void 0,this._roomTiles=void 0,this._room=!0,this._helpers=await this._loadHelpers(),this._room&&this._roomModel===o&&(this._helpers?(this._roomTiles=new Map,await this._ensureRoomTiles()):this._roomTiles=null)}_roomName(e){return this._roomLabels[e]?.name??this._entityName(this.hass?.states[e])}_roomMatches(e){const t=this._roomUi.query;if(!t.trim())return!0;const i=this.hass?.states[e];return Bt(t,this._roomName(e),i?.attributes.friendly_name,e,this._roomLabels[e]?.sub)}_roomVisible(e){const t=this._roomUi.query;return t.trim()&&e.title&&Bt(t,e.title)?e.entities:t.trim()?e.entities.filter(e=>this._roomMatches(e)):this._roomUi.expanded.has(e.id)?e.entities:e.entities.slice(0,vi.ROOM_LIMIT)}async _ensureRoomTiles(){const e=this._roomTiles,t=this._helpers;if(!(e&&t&&this._roomModel&&this.hass))return;const i=!!this._roomUi.query.trim(),o=[];for(const t of this._roomSections()){if(!i&&this._roomUi.collapsed.has(t.id))continue;const n=t.parts?new Set(t.parts.find(e=>"tiles"===e.kind)?.entities):void 0;if(n||"tiles"===t.kind)for(const i of this._roomVisible(t))n&&!n.has(i)||e.has(i)||o.push(i)}if(!o.length)return;const n=await Promise.all(o.map(async e=>[e,await this._createTile(t,e,this._roomName(e))]));if(this._roomTiles===e){for(const[t,i]of n)e.has(t)||e.set(t,i);this.requestUpdate()}}_roomSections(){const e=this._roomModel;return e&&this.hass?(this._roomDevices?.model!==e&&(this._roomDevices={model:e,count:jt(this.hass,e)}),"device"!==vi._grouping||this._roomDevices.count<2?e.sections:(this._roomDevices.sections??=function(e,t,i){const o=i?e.areas?.[i]?.name:void 0,n=[],a=new Map;for(const i of t.sections)if("attention"!==i.id)for(const t of i.entities){const o=Dt(e,t);let n=a.get(o);n||(n={like:i.id,parts:new Map},a.set(o,n));const r=n.parts.get(i.kind)??[];r.push(t),n.parts.set(i.kind,r)}else n.push(i);const r=t=>{if(t===xt)return"";const i=e.devices?.[t.slice(7)];return Ft(i?.name_by_user??i?.name??t.slice(7),o)},s=[...a.keys()].sort((e,t)=>e===xt?1:t===xt?-1:r(e).localeCompare(r(t),void 0,{numeric:!0,sensitivity:"base"}));for(const e of s){const t=a.get(e),i=It.filter(e=>t.parts.has(e)).map(e=>({kind:e,entities:t.parts.get(e)}));n.push({id:e,kind:i[0].kind,entities:i.flatMap(e=>e.entities),parts:i,title:r(e),like:t.like})}return n}(this.hass,e,this._config?.area),this._roomDevices.sections)):[]}_byDeviceShown(){return"device"===vi._grouping&&(this._roomDevices?.count??0)>=2}_setGrouping(e){if(vi._grouping!==e){vi._grouping=e;try{sessionStorage.setItem("area-pulse-card.room-grouping",e)}catch{}this.renderRoot.querySelector(".room-body")?.scrollTo({top:0}),this.requestUpdate(),this._ensureRoomTiles()}}_updateRoomUi(e){this._roomUi={...this._roomUi,...e},this._ensureRoomTiles()}_toggleIn(e,t){const i=new Set(e);return i.delete(t)||i.add(t),i}_sectionStyle(e,t){const i={"--c":t};return this._calmChips&&(i["--apc-sec-icon"]="attention"===e?"var(--apc-red)":"var(--secondary-text-color)"),i}_sectionMeta(e,t){const i=e=>rt(this.hass,e);if(e.startsWith("device:")){if(!t?.title)return{icon:"mdi:dots-grid",color:"var(--apc-accent)",title:i("room_no_device")};const e=t.like?this._sectionMeta(t.like):void 0;return{icon:e?.icon??"mdi:devices",color:e?.color??"var(--apc-accent)",title:t.title}}switch(e){case"attention":return{icon:"mdi:alert-circle-outline",color:"var(--apc-red)",title:i("room_attention")};case"status":return{icon:"mdi:motion-sensor",color:"var(--apc-green)",title:i("room_status")};case"sensors":return{icon:"mdi:gauge",color:"var(--apc-blue)",title:i("room_sensors")};case"other":return{icon:"mdi:dots-grid",color:"var(--apc-accent)",title:i("room_other")};default:{const t=_i[e];return{icon:t.icon,color:t.color,title:i(`g_${e}`)}}}}_statusColor(e,t){if("alert"===t)return"var(--apc-red)";if("battery"===t)return"var(--apc-orange)";if("unavailable"===t)return"var(--secondary-text-color)";switch(this.hass?.states[e]?.attributes.device_class){case"motion":case"occupancy":case"presence":return"var(--apc-green)";case"door":case"garage_door":case"window":case"opening":return"var(--apc-orange)";default:return"var(--apc-accent)"}}_renderRoom(e,t,i,o){const n=this.hass,a=this._config,r=this._roomModel;if(!r)return G;const s=this._roomUi,c=!!s.query.trim(),l=a.name||e.name,d=Ze(n,a,this._getIndex()),u=d?tt(n.states[d]):void 0,p=this._roomSections().map(e=>this._renderRoomSection(e,t)).filter(e=>e!==G),h="device"===vi._grouping,m=(this._roomDevices?.count??0)>=2;return W`
      <dialog
        class="apc-popup room"
        aria-label=${l}
        style=${ke(u?{"--room-rgb":u.join(",")}:{})}
        @close=${this._onPopupClosed}
        @click=${this._onPopupClick}
        @hass-more-info=${this._onPopupMoreInfo}
      >
        <div class="popup-surface room-surface">
          <div class="sheet-handle" aria-hidden="true"></div>
          <header class="room-head">
            <div class=${be({"room-icon":!0,"light-on":!!u})}>
              <ha-icon .icon=${a.icon||e.icon||fi}></ha-icon>
            </div>
            <div class="popup-titles">
              <div class="popup-title">${l}</div>
              <div class="popup-sub">${this._secondary(t)}</div>
            </div>
            ${this._renderClimate(i,o)}
            <button class="popup-close" aria-label=${rt(n,"close")} @click=${()=>this._closePopup()}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </header>
          ${r.total>12||m?W`<div class="room-tools">
              ${r.total>12?W`<div class="room-search">
                <ha-icon icon="mdi:magnify"></ha-icon>
                <input
                  type="search"
                  enterkeyhint="search"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder=${rt(n,"room_search")}
                  aria-label=${rt(n,"room_search")}
                  .value=${s.query}
                  @input=${e=>this._updateRoomUi({query:e.target.value})}
                />
                ${c?W`<button
                      class="search-clear"
                      aria-label=${rt(n,"room_clear_search")}
                      @click=${()=>this._updateRoomUi({query:""})}
                    >
                      <ha-icon icon="mdi:close-circle"></ha-icon>
                    </button>`:G}
              </div>`:G}
              ${m?W`<div class="room-grouping" role="group" aria-label=${rt(n,"room_grouping")}>
                    <button
                      aria-pressed=${String(!h)}
                      title=${rt(n,"room_by_type")}
                      aria-label=${rt(n,"room_by_type")}
                      @click=${()=>this._setGrouping("type")}
                    >
                      <ha-icon icon="mdi:shape-outline"></ha-icon><span>${rt(n,"room_by_type")}</span>
                    </button>
                    <button
                      aria-pressed=${String(h)}
                      title=${rt(n,"room_by_device")}
                      aria-label=${rt(n,"room_by_device")}
                      @click=${()=>this._setGrouping("device")}
                    >
                      <ha-icon icon="mdi:devices"></ha-icon><span>${rt(n,"room_by_device")}</span>
                    </button>
                  </div>`:G}
            </div>`:G}
          <div class="room-body">
            ${p.length?p:W`<div class="room-empty">
                  ${c?rt(n,"room_no_results",{q:s.query.trim()}):rt(n,"room_empty")}
                </div>`}
          </div>
        </div>
      </dialog>
    `}_renderRoomSection(e,t){const i=this.hass,o=this._roomUi,n=!!o.query.trim(),a=this._roomVisible(e);if(n&&!a.length)return G;const r=this._sectionMeta(e.id,e),s=!n&&o.collapsed.has(e.id),c=e.entities.length,l=e.entities.filter(e=>Mt(i.states[e])).length,d=n?String(a.length):(e.parts||"tiles"===e.kind||"status"===e.kind)&&"attention"!==e.id&&l>0?rt(i,"n_of_m_active",{n:l,m:c}):String(c),u=t[e.id],p=u&&"tiles"===e.kind&&!s?this._bulkActions(u):[],h=c>vi.ROOM_LIMIT&&!n,m=o.expanded.has(e.id);return W`
      <section class="room-sec" style=${ke(this._sectionStyle(e.id,r.color))} data-section=${e.id}>
        <div class="sec-head">
          <button
            class="sec-toggle"
            aria-expanded=${String(!s)}
            @click=${()=>this._updateRoomUi({collapsed:this._toggleIn(o.collapsed,e.id)})}
          >
            <ha-icon class="sec-icon" .icon=${r.icon}></ha-icon>
            <span class="sec-title">${r.title}</span>
            <span class="sec-count">${d}</span>
            <ha-icon class="sec-chevron" .icon=${s?"mdi:chevron-down":"mdi:chevron-up"}></ha-icon>
          </button>
          ${p.map(e=>W`<button
              class=${be({bulk:!0,small:!0,calm:this._calmChips})}
              @click=${()=>this._bulk(u,e.service)}
            >
              <ha-icon .icon=${e.icon}></ha-icon>${e.label}
            </button>`)}
        </div>
        ${s?G:W`${e.parts?e.parts.map(t=>{const i=a.filter(e=>t.entities.includes(e));return i.length?W`<div class=${`sec-grid ${t.kind}`}>
                          ${i.map(i=>this._renderRoomItem({...e,kind:t.kind},i))}
                        </div>`:G}):W`<div class=${`sec-grid ${e.kind}`}>${a.map(t=>this._renderRoomItem(e,t))}</div>`}
              ${h?W`<button
                    class="sec-more"
                    @click=${()=>this._updateRoomUi({expanded:this._toggleIn(o.expanded,e.id)})}
                  >
                    ${m?rt(i,"room_show_less"):rt(i,"room_show_more",{n:c-vi.ROOM_LIMIT})}
                  </button>`:G}`}
      </section>
    `}_renderRoomItem(e,t){const i=this.hass,o=i.states[t];if(!o)return G;const n=this._roomName(t);if("stats"===e.kind)return this._statCell(t);if("status"===e.kind){const a=e.reasons?.[t];let r;return"battery"===a?r=`${rt(i,"reason_low_battery")} · ${this._formatState(o)}`:"unavailable"===a&&(r=rt(i,"reason_unavailable")),this._miniTile(t,{color:this._statusColor(t,a),active:a?"unavailable"!==a:Mt(o),name:n,sub:r})}const a=this._roomTiles,r=a?.get(t);if(r)return r;if(null===a){const i=_i[e.id];return this._miniTile(t,{color:i?.color??"var(--apc-accent)",active:Mt(o),name:n})}return W`<div class="tile-skel" aria-hidden="true"></div>`}_statCell(e){const t=this.hass,i=t.states[e],o=this._roomLabels[e]??{name:this._entityName(i)},n=this._config,a=Number(i.state),r=""!==i.state.trim()&&!Number.isNaN(a),s=i.attributes.device_class;let c="";if(r&&"temperature"===s){const e=String(i.attributes.unit_of_measurement??""),t=Ge(a,n.comfort_temperature,e.includes("F")?[68,76]:[19,25]);c="ok"===t?"":`t-${t}`}else if(r&&"humidity"===s){const e=Ge(a,n.comfort_humidity,[35,65]);c="ok"===e?"":`h-${e}`}else r&&"carbon_dioxide"===s?c=a>=1500?"bad":a>=1e3?"warn":"":r&&"pm25"===s&&(c=a>=35?"bad":a>=12?"warn":"");return W`
      <button
        class=${be({"stat-cell":!0,[c]:!!c})}
        title=${i.attributes.friendly_name??e}
        @click=${()=>this._moreInfo(e)}
      >
        <span class="sc-label">
          <ha-state-icon .hass=${t} .stateObj=${i}></ha-state-icon>
          <span class="sc-name">${o.name}</span>
        </span>
        <span class="sc-value">${this._formatState(i)}</span>
        ${o.sub&&!this._byDeviceShown()?W`<span class="sc-sub">${o.sub}</span>`:G}
      </button>
    `}_lang(){return this.hass?.locale?.language||this.hass?.language||"en"}_num(e,t){return new Intl.NumberFormat(this._lang(),{maximumFractionDigits:t}).format(e)}_lastChange(e){let t;for(const i of e){const e=Date.parse(this.hass.states[i]?.last_changed??"");!Number.isNaN(e)&&(void 0===t||e>t)&&(t=e)}return t}_ago(e){const t=Math.max(0,(Date.now()-e)/1e3),i=this._lang(),o=(e,t)=>new Intl.NumberFormat(i,{style:"unit",unit:t,unitDisplay:"short"}).format(e);return t<60?rt(this.hass,"since_now"):t<3600?o(Math.floor(t/60),"minute"):t<86400?o(Math.floor(t/3600),"hour"):o(Math.floor(t/86400),"day")}_formatState(e){try{return this.hass?.formatEntityState?.(e)??e.state}catch{return e.state}}_entityName(e){if(!e)return"";const t=e.attributes.friendly_name??e.entity_id,i=this.hass?.areas?.[this._config.area]?.name;if(i&&t.toLowerCase().startsWith(i.toLowerCase()+" ")){const e=t.slice(i.length+1).trim();return e?e.charAt(0).toUpperCase()+e.slice(1):t}return t}}vi.styles=[li,di],vi._grouping=(()=>{try{return"device"===sessionStorage.getItem("area-pulse-card.room-grouping")?"device":"type"}catch{return"type"}})(),vi.ROOM_LIMIT=8,e([he({attribute:!1})],vi.prototype,"hass",void 0),e([he({reflect:!0})],vi.prototype,"layout",void 0),e([he({type:Boolean,reflect:!0})],vi.prototype,"dark",void 0),e([me()],vi.prototype,"_config",void 0),e([me()],vi.prototype,"_popup",void 0),e([me()],vi.prototype,"_tiles",void 0),e([me()],vi.prototype,"_room",void 0),e([me()],vi.prototype,"_roomTiles",void 0),e([me()],vi.prototype,"_roomUi",void 0),e([me()],vi.prototype,"_labelRegistry",void 0),customElements.get("area-pulse-card")||(customElements.define("area-pulse-card",vi),window.customCards=window.customCards||[],window.customCards.push({type:"area-pulse-card",name:"Area Pulse Card",description:"Presence, climate, openings, alerts and quick actions for an area.",preview:!0}));const bi={active:!1,include:new Set,exclude:new Set,match:"any",fromDevice:!0,includeNames:[]};function yi(e){return(Array.isArray(e)?e:null==e?[]:[e]).map(e=>String(e).trim()).filter(Boolean)}function wi(e){return!!e&&(yi(e.include).length>0||yi(e.exclude).length>0)}function xi(e,t){if(!t)return e;const i=t.find(t=>t.label_id===e);if(i)return i.label_id;const o=e.toLowerCase(),n=t.find(e=>e.name.toLowerCase()===o);return n?n.label_id:e}function $i(e,t,i){if(!i.active)return!0;const o=new Set(e??[]);if(i.fromDevice)for(const e of t??[])o.add(e);for(const e of i.exclude)if(o.has(e))return!1;if(0===i.include.size)return!0;const n=[...i.include];return"all"===i.match?n.every(e=>o.has(e)):n.some(e=>o.has(e))}let ki;const Ai=["greeting","status","alerts","nudges","modes","alarm","pulse","shortcuts"],Si=["greeting","status","alerts","nudges","modes","shortcuts"],Ci=["moisture","smoke","gas","carbon_monoxide","safety","problem","tamper"],Ei=["alerts","lights","doors","windows","covers","locks","fans","switches","media","climate","batteries"],Mi=["alerts","lights","doors","windows","locks","media","climate","batteries"],Ni=["arm_home","arm_away","arm_night","arm_vacation","arm_custom_bypass"],Ti=["arm_home","arm_away"],zi={arm_home:1,arm_away:2,arm_night:4,arm_custom_bypass:16,arm_vacation:32},Pi=e=>e.split(".")[0],Oi=e=>e?.attributes.device_class;function Li(e){const t=(e??"").trim().split(/\s+/)[0]??"";return t?t.charAt(0).toUpperCase()+t.slice(1):""}function Di(e,t,i=!1){const o=e.entities?.[t];return!o||!o.hidden&&("config"!==o.entity_category&&!("diagnostic"===o.entity_category&&!i))}const ji=e=>(t,i)=>String(e.states[t]?.attributes.friendly_name??t).localeCompare(String(e.states[i]?.attributes.friendly_name??i));function Ii(e,t,i){if("none"!==i)return i||Object.keys(e.states).filter(i=>Pi(i)===t&&Di(e,i)&&"unavailable"!==e.states[i].state).sort(ji(e))[0]}function Ri(e){return"home"===e?.state}function Hi(e,t,i=bi){const o=Object.fromEntries(Ei.map(e=>[e,[]])),n=new Set(t.exclude_entities??[]),a=new Set(t.alert_classes??Ci);for(const t of Object.keys(e.states)){if(n.has(t))continue;if(i.active){const o=e.entities?.[t],n=o?.device_id?e.devices?.[o.device_id]:void 0;if(!$i(o?.labels,n?.labels,i))continue}const r=e.states[t],s=Pi(t),c=Oi(r);if("sensor"!==s&&"binary_sensor"!==s||"battery"!==c){if(Di(e,t)&&!Array.isArray(r.attributes.entity_id))switch(s){case"light":o.lights.push(t);break;case"fan":o.fans.push(t);break;case"switch":o.switches.push(t);break;case"cover":o.covers.push(t);break;case"lock":o.locks.push(t);break;case"media_player":o.media.push(t);break;case"climate":o.climate.push(t);break;case"binary_sensor":"window"===c?o.windows.push(t):"door"===c||"garage_door"===c||"opening"===c?o.doors.push(t):c&&a.has(c)&&o.alerts.push(t)}}else Di(e,t,!0)&&o.batteries.push(t)}for(const t of Ei)o[t].sort(ji(e));return o}function qi(e,t,i=20){if(!t)return!1;switch(e){case"lights":case"fans":case"switches":case"doors":case"windows":case"alerts":return"on"===t.state;case"covers":return"open"===t.state||"opening"===t.state;case"locks":return["unlocked","open","opening","jammed"].includes(t.state);case"media":return"playing"===t.state;case"climate":{const e=t.attributes.hvac_action;return e?["heating","cooling","drying","fan"].includes(e):"off"!==t.state&&"unavailable"!==t.state&&"unknown"!==t.state}case"batteries":return"binary_sensor"===Pi(t.entity_id)?"on"===t.state:""!==t.state&&!Number.isNaN(Number(t.state))&&Number(t.state)<=i}}function Ui(e){switch(e){case"alerts":case"batteries":case"locks":return"bad";case"doors":case"windows":return"warn";case"lights":return"on";default:return""}}function Fi(e,t,i){const o=t.battery_threshold??20;return(t.pulse??Mi).filter(e=>Ei.includes(e)).map(t=>{const n=i[t];return{id:t,entities:n,active:n.filter(i=>qi(t,e.states[i],o))}}).filter(e=>e.entities.length>0)}function Wi(e,t){const i=e.entities?.[t],o=i?.area_id??(i?.device_id?e.devices?.[i.device_id]?.area_id:void 0);return o?e.areas?.[o]?.name??void 0:void 0}function Bi(e,t=Ti){if(!e)return;const i=e.state,o="disarmed"===i?"disarmed":"triggered"===i?"triggered":"arming"===i||"pending"===i||"disarming"===i?"pending":i.startsWith("armed")?"armed":"unknown",n=null!=e.attributes.code_format,a=e.attributes.supported_features;let r=[];if("disarmed"===o){const i=n&&!1!==e.attributes.code_arm_required;r=t.filter(e=>void 0!==zi[e]).filter(e=>void 0===a||0!==(a&zi[e])).map(e=>({mode:e,service:`alarm_control_panel.alarm_${e}`,needsCode:i}))}else"unknown"!==o&&(r=[{mode:"disarm",service:"alarm_control_panel.alarm_disarm",needsCode:n}]);return{state:i,tone:o,buttons:r}}const Yi=["doors","windows","locks","lights","media"];function Gi(e,t){if(!e||e.startsWith("/")||e.startsWith("#")||e.startsWith("?"))return e;return`/${t.split("/").filter(Boolean)[0]??"lovelace"}/${e}`}function Vi(e,t){return e.tap_action?e.tap_action:e.navigation_path?{action:"navigate",navigation_path:Gi(e.navigation_path,t)}:e.entity?{action:"more-info",entity:e.entity}:void 0}const Xi=new Set(["on","open","opening","playing","unlocked","cleaning","home","heat","cool","heat_cool","auto","dry","fan_only"]);function Ki(e,t){return!!t.entity&&Xi.has(e.states[t.entity]?.state??"")}function Ji(e){return e.badge&&Ei.includes(e.badge)?Ui(e.badge):""}function Zi(e){return/^(#|rgb|hsl|var\()/i.test(e)?e:"primary"===e||"accent"===e?`var(--${e}-color)`:`var(--${e}-color, ${e})`}const Qi={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"};function eo(e){return Qi[e]??"mdi:weather-partly-cloudy"}function to(e){const t=e?.attributes.temperature;if("number"==typeof t)return`${Math.round(t)}°`}const io={daily:1,hourly:2,twice_daily:4};function oo(e){const t=Number(e?.attributes.supported_features??0);return["daily","twice_daily","hourly"].find(e=>0!==(t&io[e]))}const no=e=>e.split(".")[0],ao=[[/away|leave|εκτός|έξω|απουσ|absen|sorti|dehors/i,"mdi:home-export-outline"],[/night|sleep|bed|νύχτ|ύπνο|βράδ|nuit|sommeil|dodo|coucher/i,"mdi:weather-night"],[/movie|cinema|cinéma|ciné|film|theat(er|re)|théâtre|tv|télé|ταινί|σινεμ|θέατρ/i,"mdi:movie-open-outline"],[/guest|visit|invité|επισκ|καλεσμ/i,"mdi:account-group-outline"],[/vacation|holiday|travel|vacances|voyage|διακοπ|ταξίδ/i,"mdi:airplane"],[/morning|wake|matin|réveil|πρωί|ξύπνη/i,"mdi:weather-sunset-up"],[/work|office|focus|travail|bureau|concentr|δουλει|γραφεί/i,"mdi:briefcase-outline"],[/party|fête|πάρτ/i,"mdi:party-popper"],[/cook|cuisin|μαγείρ/i,"mdi:chef-hat"],[/read|lecture|\blire\b|διάβασ/i,"mdi:book-open-page-variant-outline"],[/dinner|\beat(ing)?\b|dîner|diner|repas|manger|φαγητ|δείπν/i,"mdi:silverware-fork-knife"],[/home|σπίτι|normal|κανονικ|day|ημέρα|maison|journée/i,"mdi:home-outline"]];function ro(e,t){if("none"!==t.mode_entity)return t.mode_entity?t.mode_entity:Object.keys(e.states).find(t=>("input_select"===no(t)||"select"===no(t))&&/(^|\.|_)(house|home)_mode$/.test(t)&&!e.entities?.[t]?.hidden)}function so(e){const t=e?Date.parse(e.state):NaN;return Number.isNaN(t)?-1/0:t}const co=(e,t)=>({action:"perform-action",perform_action:`${no(e)}.select_option`,target:{entity_id:e},data:{option:t}});function lo(e,t){const i=ro(e,t),o=i?e.states[i]:void 0,n=function(e,t,i){const o=t.mode_default?.trim();if(!o||!i)return;const n=e.states[i]?.attributes.options;return!Array.isArray(n)||n.includes(o)?o:void 0}(e,t,i),a=(t.modes??[]).filter(e=>e&&(e.name||e.option||e.entity||e.tap_action)),r=a.length?a:(o?.attributes.options??[]).filter(e=>e!==n).map(e=>({option:e})),s=r.map(e=>e.entity).filter(e=>!!e&&"scene"===no(e)),c=s.reduce((t,i)=>so(e.states[i])>so(t?e.states[t]:void 0)?i:t,void 0);return r.map(t=>{const a=t.option??(!i||t.entity||t.tap_action?void 0:t.name),r=t.entity?e.states[t.entity]:void 0,s=t.name??a??String(r?.attributes.friendly_name??t.entity??""),l=t.icon??r?.attributes.icon??function(e){for(const[t,i]of ao)if(t.test(e))return i;return"mdi:circle-outline"}(s);let d=!1;void 0!==a&&o?d=o.state===a:t.entity&&"scene"===no(t.entity)?d=t.entity===c&&so(r)>-1/0:r&&(d="on"===r.state);const u=void 0!==n&&i&&void 0!==a&&a!==n&&d?n:void 0;let p={action:"none"};return t.tap_action?p=t.tap_action:void 0!==u?p=co(i,u):void 0!==a&&i?p=co(i,a):t.entity&&(p=function(e){const t=no(e);return"scene"===t||"script"===t?{action:"perform-action",perform_action:`${t}.turn_on`,target:{entity_id:e}}:"button"===t||"input_button"===t?{action:"perform-action",perform_action:`${t}.press`,target:{entity_id:e}}:"input_select"===t||"select"===t||"automation"===t?{action:"more-info",entity:e}:{action:"toggle",entity:e}}(t.entity)),{name:s,icon:l,color:t.color,active:d,...void 0===u||t.tap_action?{}:{resetTo:u},entity:t.entity??i,tap_action:p,hold_action:t.hold_action}})}function uo(e,t){const i=[],o=ro(e,t);o&&i.push(o);for(const e of t.modes??[])e.entity&&i.push(e.entity);return i}const po=new Set(["","unknown","unavailable","none","off","0"]);function ho(e){if(!1!==e.today)return!0===e.today||void 0===e.today?{}:e.today}function mo(e,t){const i=ho(t);return i?i.calendars?.length?i.calendars:Object.keys(e.states).filter(t=>"calendar"===(e=>e.split(".")[0])(t)&&!e.entities?.[t]?.hidden).sort():[]}function _o(e){const t=ho(e);return(t?.entities??[]).map(e=>"string"==typeof e?{entity:e}:e)}function go(e){if("string"!=typeof e||!e)return;const t=new Date(/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T00:00:00`:e.replace(" ","T"));return Number.isNaN(t.getTime())?void 0:t}function fo(e,t){const i=new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),o=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();return Math.round((o-i)/864e5)}const vo=(e,t)=>0===e?0:1===e&&t?1:void 0;function bo(e,t,i){const o=String(e.attributes.message??"").trim(),n=go(e.attributes.start_time);if(!o||!n)return;const a=!!e.attributes.all_day,r=go(e.attributes.end_time);if("on"===e.state)return{entity:e.entity_id,title:o,day:0,until:a?void 0:r,allDay:a,dated:!1};if(r&&r.getTime()<=t.getTime())return;const s=vo(fo(t,n),i);return void 0!==s?{entity:e.entity_id,title:o,day:s,start:a?void 0:n,allDay:a,dated:!1}:void 0}const yo=new Set(["d","day","days","ημέρες","μέρες"]);function wo(e,t,i,o){const n=t??String(e.attributes.friendly_name??e.entity_id),a=(t,i)=>{const a=vo(t,o);return void 0===a?void 0:{entity:e.entity_id,title:n,day:a,start:i,allDay:!i,dated:!0}},r=e.attributes.daysTo??e.attributes.days_to;if("number"==typeof r)return a(r);const s=e.attributes.device_class;if("date"===s){const t=go(e.state);return t?a(fo(i,t)):void 0}if("timestamp"===s){const t=go(e.state);if(!t||t.getTime()<i.getTime())return;return a(fo(i,t),t)}return yo.has(String(e.attributes.unit_of_measurement??"").toLowerCase())&&!Number.isNaN(Number(e.state))?a(Number(e.state)):po.has(e.state.trim().toLowerCase())?void 0:{entity:e.entity_id,title:t?`${t}: ${e.state}`:e.state,allDay:!0,dated:!1}}let xo=0,$o=!1;function ko(e){xo=Date.now()+e,$o||($o=!0,window.addEventListener("click",e=>{Date.now()>xo||(xo=0,e.preventDefault(),e.stopImmediatePropagation())},!0))}const Ao=fe(class extends ve{constructor(e){if(super(e),e.type!==ge)throw new Error("actionHandler must be used on an element")}update(e,[t]){const i=e.element;return i.__hpcOptions=t??{},function(e){if(e.__hpcBound)return;e.__hpcBound=!0;const t="BUTTON"===e.tagName,i=()=>e.__hpcOptions??{};let o,n,a=!1,r=!1,s=0,c=0;const l=t=>e.dispatchEvent(new CustomEvent("hpc-action",{detail:{action:t},bubbles:!1,composed:!1})),d=()=>{o&&window.clearTimeout(o),o=void 0},u=()=>{o&&(d(),r=!0)};e.addEventListener("pointerdown",e=>{i().disabled||0!==e.button||(a=!1,r=!1,s=e.clientX,c=e.clientY,d(),i().hasHold&&(o=window.setTimeout(()=>{a=!0,o=void 0,navigator.vibrate&&navigator.vibrate(30),l("hold")},500)))}),e.addEventListener("pointermove",e=>{o&&(Math.abs(e.clientX-s)>10||Math.abs(e.clientY-c)>10)&&u()}),e.addEventListener("pointercancel",()=>{u(),a&&ko(450)}),e.addEventListener("pointerleave",u),e.addEventListener("contextmenu",e=>{i().hasHold&&e.preventDefault()}),e.addEventListener("pointerup",e=>{0===e.button&&(d(),a&&ko(450))}),e.addEventListener("click",e=>{if(!i().disabled){if(0!==e.detail)return a||r?(a=!1,void(r=!1)):void(i().hasDoubleTap?n?(window.clearTimeout(n),n=void 0,l("double_tap")):n=window.setTimeout(()=>{n=void 0,l("tap")},250):l("tap"));l("tap")}}),e.addEventListener("keydown",e=>{t||i().disabled||"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),l("tap"))})}(i),Y}render(e){return Y}}),So=/(auto|scroll|overlay)/;function Co(e,t,i){return Math.abs(i)>=Math.abs(t)?!(!So.test(e.overflowY)||e.scrollHeight<=e.clientHeight+1)&&(i<0?e.scrollTop>0:e.scrollTop+e.clientHeight<e.scrollHeight-1):!(!So.test(e.overflowX)||e.scrollWidth<=e.clientWidth+1)&&(t<0?e.scrollLeft>0:e.scrollLeft+e.clientWidth<e.scrollWidth-1)}function Eo(e){if("input"===e.tag&&"range"===e.type)return!0;if("slider"===e.role)return!0;const t=e.touchAction.trim();return""!==t&&"auto"!==t&&"manipulation"!==t&&!/\bpan-y\b/.test(t)}function Mo(e,t,i,o){if(0===t&&0===i)return!1;for(const n of e){if(o&&Eo(n))return!1;if(Co(n,t,i))return!1}return!0}const No={PageDown:1,PageUp:-1,End:1,Home:-1,ArrowDown:1,ArrowUp:-1," ":1};function To(e){const t=getComputedStyle(e),i=e;return{scrollTop:i.scrollTop,scrollHeight:i.scrollHeight,clientHeight:i.clientHeight,scrollLeft:i.scrollLeft,scrollWidth:i.scrollWidth,clientWidth:i.clientWidth,overflowX:t.overflowX,overflowY:t.overflowY,touchAction:t.touchAction,tag:e.tagName.toLowerCase(),type:e.type,role:e.getAttribute("role")??void 0}}function zo(e){const t=t=>{const i=[];for(const o of t.composedPath())if(o instanceof Element&&(i.push(o),o===e))return i;return null},i=(i,o,n,a)=>{const r=t(i);return r?Mo(r.map(To),o,n,a):!function(e,t){for(const i of e)if(i!==t&&i instanceof Element&&i.matches("dialog[open], [popover]:popover-open, ha-dialog, ha-md-dialog, ha-wa-dialog, ha-adaptive-dialog"))return!0;return!1}(i.composedPath(),e)},o=e=>{e.ctrlKey||e.cancelable&&i(e,e.deltaX,e.deltaY,!1)&&e.preventDefault()};let n=0,a=0;const r=e=>{const t=e.touches[0];t&&(n=t.clientX,a=t.clientY)},s=e=>{if(1!==e.touches.length)return;const t=e.touches[0],o=n-t.clientX,r=a-t.clientY;n=t.clientX,a=t.clientY,e.cancelable&&i(e,o,r,!0)&&e.preventDefault()},c=e=>{const i=No[e.key];if(!i||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;const o=t(e);o&&(o.some(t=>function(e,t){const i=e.tagName.toLowerCase();if("input"===i||"textarea"===i||"select"===i)return!0;if(e.isContentEditable)return!0;const o=e.getAttribute("role");return"slider"===o||"spinbutton"===o||"listbox"===o||"menu"===o||" "===t&&("button"===i||"button"===o||"switch"===o||"checkbox"===o)}(t,e.key))||Mo(o.map(To),0,i,!1)&&e.preventDefault())},l={capture:!0,passive:!1};return window.addEventListener("wheel",o,l),window.addEventListener("touchstart",r,{capture:!0,passive:!0}),window.addEventListener("touchmove",s,l),window.addEventListener("keydown",c,!0),()=>{window.removeEventListener("wheel",o,l),window.removeEventListener("touchstart",r,{capture:!0}),window.removeEventListener("touchmove",s,l),window.removeEventListener("keydown",c,!0)}}const Po={greet_morning:"Good morning",greet_afternoon:"Good afternoon",greet_evening:"Good evening",greet_night:"Good night",greet_with_name:"{greet}, {name}",home:"Home",away:"Away",alarm_disarmed:"Disarmed",alarm_armed_home:"Armed home",alarm_armed_away:"Armed away",alarm_armed_night:"Armed night",alarm_armed_vacation:"Armed vacation",alarm_armed_custom_bypass:"Armed custom",alarm_arming:"Arming",alarm_pending:"Pending",alarm_disarming:"Disarming",alarm_triggered:"Triggered",alarm_btn_arm_home:"Home",alarm_btn_arm_away:"Away",alarm_btn_arm_night:"Night",alarm_btn_arm_vacation:"Vacation",alarm_btn_arm_custom_bypass:"Custom",alarm_btn_disarm:"Disarm",just_now:"just now",today_today:"today",today_tomorrow:"tomorrow",today_until:"until {time}",door_open:"{n} door open",doors_open:"{n} doors open",doors_closed:"Doors closed",window_open:"{n} window open",windows_open:"{n} windows open",windows_closed:"Windows closed",cover_open:"{n} cover open",covers_open_n:"{n} covers open",covers_closed:"Covers closed",lock_unlocked:"{n} unlocked",locks_locked:"Locked",light_on:"{n} light on",lights_on_n:"{n} lights on",lights_off_all:"Lights off",fan_on:"{n} fan on",fans_on_n:"{n} fans on",fans_off_all:"Fans off",switch_on:"{n} switch on",switches_on_n:"{n} switches on",switches_off_all:"Switches off",media_playing_n:"{n} playing",media_idle:"Media idle",climate_on:"{n} climate running",climate_on_n:"{n} climate running",climate_off:"Climate off",alert:"Alert",alerts_n:"{n} alerts",alerts_none:"No alerts",battery_low:"{n} low battery",batteries_low:"{n} low batteries",batteries_ok:"Batteries OK",all_quiet:"All quiet",nudge_nobody_home:"Nobody's home",nudge_away_alarm:"Alarm is off",nudge_fix_lights:"Lights off",nudge_fix_media:"Pause media",nudge_fix_alarm:"Arm away",nudge_unlocked:"{n} lock unlocked",nudge_unlocked_n:"{n} locks unlocked",nudge_fix_locks:"Lock",nudge_fix_doors:"Show doors",nudge_fix_windows:"Show windows",weather_range:"High {high}, low {low}",weather_high:"High {high}",shortcuts_empty:"Add shortcuts in the card editor",ed_shortcuts_own_card:"Shortcuts have their own card: add a “Home Pulse Shortcuts” card next to this one.",ed_shortcuts_move:"These shortcuts keep working here. To give them their own card, add a “Home Pulse Shortcuts” card and move them there.",ed_appearance_tiles:"Separate tiles (like native tile cards)",ed_appearance_one_card:"All in one card",g_alerts:"Safety alerts",g_lights:"Lights",g_doors:"Doors",g_windows:"Windows",g_covers:"Covers",g_locks:"Locks",g_fans:"Fans",g_switches:"Switches & plugs",g_media:"Media",g_climate:"Climate",g_batteries:"Batteries",n_of_m_active:"{n} of {m} active",no_area:"No area",turn_all_on:"All on",turn_all_off:"All off",open_all:"Open all",close_all:"Close all",lock_all:"Lock all",pause_all:"Pause all",close:"Close",ed_section_greeting:"Greeting",ed_section_status:"People, weather & chips",ed_section_alarm:"Alarm",ed_section_modes:"House modes",ed_sec_modes:"House modes",ed_mode_entity:"Mode selector (input_select or select)",ed_modes_hint:"Pick a mode selector to get one button per option, or add modes that run a scene, a script or any action.",ed_modes_hint_auto:"One button per option of the selector. Add modes here to rename, reorder or pick icons and colours.",ed_add_mode:"Add mode",ed_mode_n:"Mode {n}",ed_option:"Option it selects (default: the name)",ed_option_required:"Option it selects (needed without a name)",ed_show_mode_names:"Show names on the mode buttons",ed_mode_default:"Back to normal: the option a second tap on the lit mode selects",ed_modes_hint_names:"Without a name a mode shows only its icon; then pick the option it selects.",mode_back_to:"tap again for {mode}",ed_today_show:"Today line under the date",ed_today_tomorrow:"Include tomorrow",ed_today_calendars:"Calendars (empty = all)",ed_today_entities:"Extra sensors (waste collection, dates, text)",ed_section_pulse:"Home pulse",ed_section_shortcuts:"Shortcuts",ed_sections:"Blocks to show, in order",ed_sec_greeting:"Greeting",ed_sec_status:"People & alarm",ed_sec_alerts:"Safety alerts (only when one trips)",ed_sec_nudges:"Nobody's home hints (only when needed)",ed_sec_alarm:"Alarm panel with buttons",ed_sec_pulse:"Home pulse (lights, windows, …)",ed_sec_shortcuts:"Shortcuts",ed_layout:"Layout",ed_layout_default:"Default",ed_layout_compact:"Compact",ed_appearance:"Appearance",ed_appearance_card:"Card",ed_appearance_flat:"Flat (no background)",ed_title:"Greeting text ({name} = your first name)",ed_show_date:"Show today's date",ed_center_greeting:"Centre the greeting",ed_persons:"People (empty = everyone)",ed_show_away:"Show people who are away",ed_weather_entity:"Weather",ed_alarm_entity:"Alarm panel",ed_alarm_modes:"Arm buttons",ed_pulse:"Groups, in order",ed_show_inactive:"Show groups with nothing active",ed_nudges:"Hints when nobody is home",ed_alert_classes:"Alert device classes",ed_exclude_entities:"Exclude entities",ed_section_labels:"Filter by labels",ed_label_include:"Only count entities with these labels",ed_label_exclude:"Leave out entities with these labels",ed_label_match:"An entity needs",ed_label_match_any:"At least one of the labels",ed_label_match_all:"All of the labels",ed_label_from_device:"Also use the device's labels",ed_battery_threshold:"Low battery threshold (%)",ed_columns:"Tiles per row",ed_show_names:"Show names under icons",ed_add_shortcut:"Add shortcut",ed_shortcut_n:"Shortcut {n}",ed_name:"Name",ed_icon:"Icon",ed_color:"Icon colour",ed_navigation_path:"Open view (pick one, or type e.g. lights)",ed_entity:"Entity (tints the tile when on)",ed_badge:"Badge",ed_badge_none:"None",ed_badge_entity:"Or a badge from an entity (its state, e.g. a count)",ed_tap_action:"Tap action (overrides the view)",ed_hold_action:"Hold action",ed_double_tap_action:"Double tap action",ed_remove:"Remove",ed_move_up:"Move up",ed_move_down:"Move down",ed_none:"None",ed_auto:"Automatic",ed_chips_yaml:"Extra chips are set in YAML (chips:). See the README."},Oo={en:Po,el:{greet_morning:"Καλημέρα",greet_afternoon:"Καλό απόγευμα",greet_evening:"Καλησπέρα",greet_night:"Καληνύχτα",greet_with_name:"{greet}, {name}",home:"Σπίτι",away:"Εκτός",alarm_disarmed:"Αφοπλισμένος",alarm_armed_home:"Οπλισμένος (σπίτι)",alarm_armed_away:"Οπλισμένος (εκτός)",alarm_armed_night:"Οπλισμένος (νύχτα)",alarm_armed_vacation:"Οπλισμένος (διακοπές)",alarm_armed_custom_bypass:"Οπλισμένος (προσαρμ.)",alarm_arming:"Όπλιση",alarm_pending:"Σε αναμονή",alarm_disarming:"Αφόπλιση",alarm_triggered:"Ενεργοποιήθηκε",alarm_btn_arm_home:"Σπίτι",alarm_btn_arm_away:"Εκτός",alarm_btn_arm_night:"Νύχτα",alarm_btn_arm_vacation:"Διακοπές",alarm_btn_arm_custom_bypass:"Προσαρμ.",alarm_btn_disarm:"Αφόπλιση",just_now:"μόλις τώρα",today_today:"σήμερα",today_tomorrow:"αύριο",today_until:"έως {time}",door_open:"{n} πόρτα ανοιχτή",doors_open:"{n} πόρτες ανοιχτές",doors_closed:"Πόρτες κλειστές",window_open:"{n} παράθυρο ανοιχτό",windows_open:"{n} παράθυρα ανοιχτά",windows_closed:"Παράθυρα κλειστά",cover_open:"{n} ρολό ανοιχτό",covers_open_n:"{n} ρολά ανοιχτά",covers_closed:"Ρολά κλειστά",lock_unlocked:"{n} ξεκλείδωτη",locks_locked:"Κλειδωμένα",light_on:"{n} φως αναμμένο",lights_on_n:"{n} φώτα αναμμένα",lights_off_all:"Φώτα σβηστά",fan_on:"{n} ανεμιστήρας",fans_on_n:"{n} ανεμιστήρες",fans_off_all:"Ανεμιστήρες off",switch_on:"{n} διακόπτης on",switches_on_n:"{n} διακόπτες on",switches_off_all:"Διακόπτες off",media_playing_n:"{n} σε αναπαραγωγή",media_idle:"Media σε αδράνεια",climate_on:"{n} κλιματισμός σε λειτουργία",climate_on_n:"{n} κλιματισμοί σε λειτουργία",climate_off:"Κλιματισμός off",alert:"Συναγερμός",alerts_n:"{n} ειδοποιήσεις",alerts_none:"Καμία ειδοποίηση",battery_low:"{n} χαμηλή μπαταρία",batteries_low:"{n} χαμηλές μπαταρίες",batteries_ok:"Μπαταρίες εντάξει",all_quiet:"Όλα ήσυχα",nudge_nobody_home:"Δεν είναι κανείς σπίτι",nudge_away_alarm:"Ο συναγερμός είναι κλειστός",nudge_fix_lights:"Σβήσε τα φώτα",nudge_fix_media:"Παύση media",nudge_fix_alarm:"Όπλιση εκτός",nudge_unlocked:"{n} κλειδαριά ξεκλείδωτη",nudge_unlocked_n:"{n} κλειδαριές ξεκλείδωτες",nudge_fix_locks:"Κλείδωσε",nudge_fix_doors:"Δες τις πόρτες",nudge_fix_windows:"Δες τα παράθυρα",weather_range:"Μέγιστη {high}, ελάχιστη {low}",weather_high:"Μέγιστη {high}",shortcuts_empty:"Πρόσθεσε συντομεύσεις από τον επεξεργαστή της κάρτας",ed_shortcuts_own_card:"Οι συντομεύσεις έχουν δική τους κάρτα: πρόσθεσε μια κάρτα «Home Pulse Shortcuts» δίπλα σε αυτή.",ed_shortcuts_move:"Αυτές οι συντομεύσεις συνεχίζουν να δουλεύουν εδώ. Για δική τους κάρτα, πρόσθεσε μια κάρτα «Home Pulse Shortcuts» και μετάφερέ τες εκεί.",ed_appearance_tiles:"Ξεχωριστά πλακίδια (όπως οι εγγενείς κάρτες tile)",ed_appearance_one_card:"Όλα σε μία κάρτα",g_alerts:"Ειδοποιήσεις ασφαλείας",g_lights:"Φώτα",g_doors:"Πόρτες",g_windows:"Παράθυρα",g_covers:"Ρολά",g_locks:"Κλειδαριές",g_fans:"Ανεμιστήρες",g_switches:"Διακόπτες & πρίζες",g_media:"Media",g_climate:"Κλιματισμός",g_batteries:"Μπαταρίες",n_of_m_active:"{n} από {m} ενεργά",no_area:"Χωρίς χώρο",turn_all_on:"Όλα on",turn_all_off:"Όλα off",open_all:"Άνοιγμα όλων",close_all:"Κλείσιμο όλων",lock_all:"Κλείδωμα όλων",pause_all:"Παύση όλων",close:"Κλείσιμο",ed_section_greeting:"Χαιρετισμός",ed_section_status:"Άτομα, καιρός & chips",ed_section_alarm:"Συναγερμός",ed_section_modes:"Λειτουργίες σπιτιού",ed_sec_modes:"Λειτουργίες σπιτιού",ed_mode_entity:"Επιλογέας λειτουργίας (input_select ή select)",ed_modes_hint:"Διάλεξε επιλογέα για ένα κουμπί ανά επιλογή, ή πρόσθεσε λειτουργίες που τρέχουν σκηνή, script ή οποιαδήποτε ενέργεια.",ed_modes_hint_auto:"Ένα κουμπί ανά επιλογή του επιλογέα. Πρόσθεσε λειτουργίες εδώ για μετονομασία, σειρά, εικονίδια και χρώματα.",ed_add_mode:"Προσθήκη λειτουργίας",ed_mode_n:"Λειτουργία {n}",ed_option:"Επιλογή που ενεργοποιεί (προεπιλογή: το όνομα)",ed_option_required:"Επιλογή που ενεργοποιεί (απαραίτητη χωρίς όνομα)",ed_show_mode_names:"Ονόματα στα κουμπιά λειτουργιών",ed_mode_default:"Επιστροφή στο κανονικό: η επιλογή που διαλέγει το δεύτερο πάτημα στην ενεργή λειτουργία",ed_modes_hint_names:"Χωρίς όνομα μια λειτουργία δείχνει μόνο το εικονίδιό της· τότε διάλεξε την επιλογή που ενεργοποιεί.",mode_back_to:"πάτα ξανά για {mode}",ed_today_show:"Γραμμή «Σήμερα» κάτω από την ημερομηνία",ed_today_tomorrow:"Και τα αυριανά",ed_today_calendars:"Ημερολόγια (κενό = όλα)",ed_today_entities:"Επιπλέον αισθητήρες (απορρίμματα, ημερομηνίες, κείμενο)",ed_section_pulse:"Παλμός σπιτιού",ed_section_shortcuts:"Συντομεύσεις",ed_sections:"Τμήματα προς εμφάνιση, με σειρά",ed_sec_greeting:"Χαιρετισμός",ed_sec_status:"Άτομα & συναγερμός",ed_sec_alerts:"Ειδοποιήσεις ασφαλείας (μόνο όταν ενεργοποιηθούν)",ed_sec_nudges:"Υποδείξεις όταν δεν είναι κανείς σπίτι (μόνο όταν χρειάζεται)",ed_sec_alarm:"Πίνακας συναγερμού με κουμπιά",ed_sec_pulse:"Παλμός σπιτιού (φώτα, παράθυρα, …)",ed_sec_shortcuts:"Συντομεύσεις",ed_layout:"Διάταξη",ed_layout_default:"Κανονική",ed_layout_compact:"Συμπαγής",ed_appearance:"Εμφάνιση",ed_appearance_card:"Κάρτα",ed_appearance_flat:"Επίπεδη (χωρίς φόντο)",ed_title:"Κείμενο χαιρετισμού ({name} = το μικρό σου όνομα)",ed_show_date:"Εμφάνιση σημερινής ημερομηνίας",ed_center_greeting:"Χαιρετισμός στο κέντρο",ed_persons:"Άτομα (κενό = όλοι)",ed_show_away:"Εμφάνιση όσων είναι εκτός",ed_weather_entity:"Καιρός",ed_alarm_entity:"Πίνακας συναγερμού",ed_alarm_modes:"Κουμπιά όπλισης",ed_pulse:"Ομάδες, με σειρά",ed_show_inactive:"Εμφάνιση ομάδων χωρίς ενεργά",ed_nudges:"Υποδείξεις όταν δεν είναι κανείς σπίτι",ed_alert_classes:"Κλάσεις συσκευών ειδοποίησης",ed_exclude_entities:"Εξαίρεση οντοτήτων",ed_section_labels:"Φιλτράρισμα με ετικέτες",ed_label_include:"Μέτρα μόνο οντότητες με αυτές τις ετικέτες",ed_label_exclude:"Άφησε έξω οντότητες με αυτές τις ετικέτες",ed_label_match:"Μια οντότητα χρειάζεται",ed_label_match_any:"Τουλάχιστον μία από τις ετικέτες",ed_label_match_all:"Όλες τις ετικέτες",ed_label_from_device:"Χρήση και των ετικετών της συσκευής",ed_battery_threshold:"Όριο χαμηλής μπαταρίας (%)",ed_columns:"Πλακίδια ανά σειρά",ed_show_names:"Ονόματα κάτω από τα εικονίδια",ed_add_shortcut:"Προσθήκη συντόμευσης",ed_shortcut_n:"Συντόμευση {n}",ed_name:"Όνομα",ed_icon:"Εικονίδιο",ed_color:"Χρώμα εικονιδίου",ed_navigation_path:"Άνοιγμα προβολής (διάλεξε, ή γράψε π.χ. lights)",ed_entity:"Οντότητα (χρωματίζει το πλακίδιο όταν είναι on)",ed_badge:"Σήμα",ed_badge_none:"Κανένα",ed_badge_entity:"Ή σήμα από οντότητα (η κατάστασή της, π.χ. ένας αριθμός)",ed_tap_action:"Ενέργεια πατήματος (αντί για την προβολή)",ed_hold_action:"Ενέργεια παρατεταμένου πατήματος",ed_double_tap_action:"Ενέργεια διπλού πατήματος",ed_remove:"Αφαίρεση",ed_move_up:"Πάνω",ed_move_down:"Κάτω",ed_none:"Κανένα",ed_auto:"Αυτόματα",ed_chips_yaml:"Τα επιπλέον chips ορίζονται σε YAML (chips:). Δες το README."},fr:{greet_morning:"Bonjour",greet_afternoon:"Bon après-midi",greet_evening:"Bonsoir",greet_night:"Bonne nuit",greet_with_name:"{greet}, {name}",home:"Maison",away:"Absent",alarm_disarmed:"Désarmé",alarm_armed_home:"Armé maison",alarm_armed_away:"Armé absent",alarm_armed_night:"Armé nuit",alarm_armed_vacation:"Armé vacances",alarm_armed_custom_bypass:"Armé personnalisé",alarm_arming:"Armement",alarm_pending:"En attente",alarm_disarming:"Désarmement",alarm_triggered:"Déclenché",alarm_btn_arm_home:"Maison",alarm_btn_arm_away:"Absent",alarm_btn_arm_night:"Nuit",alarm_btn_arm_vacation:"Vacances",alarm_btn_arm_custom_bypass:"Perso.",alarm_btn_disarm:"Désarmer",just_now:"à l'instant",today_today:"aujourd'hui",today_tomorrow:"demain",today_until:"jusqu'à {time}",door_open:"{n} porte ouverte",doors_open:"{n} portes ouvertes",doors_closed:"Portes fermées",window_open:"{n} fenêtre ouverte",windows_open:"{n} fenêtres ouvertes",windows_closed:"Fenêtres fermées",cover_open:"{n} store ouvert",covers_open_n:"{n} stores ouverts",covers_closed:"Stores fermés",lock_unlocked:"{n} déverrouillée",locks_locked:"Verrouillé",light_on:"{n} lumière allumée",lights_on_n:"{n} lumières allumées",lights_off_all:"Lumières éteintes",fan_on:"{n} ventilateur actif",fans_on_n:"{n} ventilateurs actifs",fans_off_all:"Ventilateurs éteints",switch_on:"{n} interrupteur actif",switches_on_n:"{n} interrupteurs actifs",switches_off_all:"Interrupteurs éteints",media_playing_n:"{n} en lecture",media_idle:"Médias inactifs",climate_on:"{n} thermostat actif",climate_on_n:"{n} thermostats actifs",climate_off:"Thermostats éteints",alert:"Alerte",alerts_n:"{n} alertes",alerts_none:"Aucune alerte",battery_low:"{n} pile faible",batteries_low:"{n} piles faibles",batteries_ok:"Piles OK",all_quiet:"Tout est calme",nudge_nobody_home:"Personne à la maison",nudge_away_alarm:"L'alarme est désactivée",nudge_fix_lights:"Éteindre les lumières",nudge_fix_media:"Mettre en pause",nudge_fix_alarm:"Armer (absent)",nudge_unlocked:"{n} serrure déverrouillée",nudge_unlocked_n:"{n} serrures déverrouillées",nudge_fix_locks:"Verrouiller",nudge_fix_doors:"Voir les portes",nudge_fix_windows:"Voir les fenêtres",weather_range:"Max {high}, min {low}",weather_high:"Max {high}",shortcuts_empty:"Ajoutez des raccourcis dans l'éditeur de la carte",ed_shortcuts_own_card:"Les raccourcis ont leur propre carte : ajoutez une carte « Home Pulse Shortcuts » à côté de celle-ci.",ed_shortcuts_move:"Ces raccourcis continuent de fonctionner ici. Pour leur donner leur propre carte, ajoutez une carte « Home Pulse Shortcuts » et déplacez-les-y.",ed_appearance_tiles:"Tuiles séparées (comme les cartes tuile natives)",ed_appearance_one_card:"Tout dans une seule carte",g_alerts:"Alertes de sécurité",g_lights:"Lumières",g_doors:"Portes",g_windows:"Fenêtres",g_covers:"Stores",g_locks:"Serrures",g_fans:"Ventilateurs",g_switches:"Interrupteurs et prises",g_media:"Médias",g_climate:"Climat",g_batteries:"Piles",n_of_m_active:"{n} sur {m} actifs",no_area:"Aucune pièce",turn_all_on:"Tout allumer",turn_all_off:"Tout éteindre",open_all:"Tout ouvrir",close_all:"Tout fermer",lock_all:"Tout verrouiller",pause_all:"Tout mettre en pause",close:"Fermer",ed_section_greeting:"Salutation",ed_section_status:"Personnes, météo et pastilles",ed_section_alarm:"Alarme",ed_section_modes:"Modes de la maison",ed_sec_modes:"Modes de la maison",ed_mode_entity:"Sélecteur de mode (input_select ou select)",ed_modes_hint:"Choisissez un sélecteur de mode pour obtenir un bouton par option, ou ajoutez des modes qui exécutent une scène, un script ou une action.",ed_modes_hint_auto:"Un bouton par option du sélecteur. Ajoutez des modes ici pour les renommer, les réordonner ou choisir icônes et couleurs.",ed_add_mode:"Ajouter un mode",ed_mode_n:"Mode {n}",ed_option:"Option sélectionnée (par défaut : le nom)",ed_option_required:"Option sélectionnée (obligatoire sans nom)",ed_show_mode_names:"Afficher les noms sur les boutons de mode",ed_mode_default:"Retour à la normale : l'option qu'un second appui sur le mode actif sélectionne",ed_modes_hint_names:"Sans nom, un mode n'affiche que son icône ; choisissez alors l'option qu'il sélectionne.",mode_back_to:"appuyez à nouveau pour {mode}",ed_today_show:"Ligne « Aujourd'hui » sous la date",ed_today_tomorrow:"Inclure demain",ed_today_calendars:"Calendriers (vide = tous)",ed_today_entities:"Capteurs additionnels (collecte des déchets, dates, texte)",ed_section_pulse:"Pouls de la maison",ed_section_shortcuts:"Raccourcis",ed_sections:"Blocs à afficher, dans l'ordre",ed_sec_greeting:"Salutation",ed_sec_status:"Personnes et alarme",ed_sec_alerts:"Alertes de sécurité (seulement en cas de déclenchement)",ed_sec_nudges:"Rappels « personne à la maison » (seulement au besoin)",ed_sec_alarm:"Panneau d'alarme avec boutons",ed_sec_pulse:"Pouls de la maison (lumières, fenêtres, …)",ed_sec_shortcuts:"Raccourcis",ed_layout:"Disposition",ed_layout_default:"Par défaut",ed_layout_compact:"Compacte",ed_appearance:"Apparence",ed_appearance_card:"Carte",ed_appearance_flat:"Plat (sans arrière-plan)",ed_title:"Texte de salutation ({name} = votre prénom)",ed_show_date:"Afficher la date du jour",ed_center_greeting:"Centrer la salutation",ed_persons:"Personnes (vide = tout le monde)",ed_show_away:"Afficher les personnes absentes",ed_weather_entity:"Météo",ed_alarm_entity:"Panneau d'alarme",ed_alarm_modes:"Boutons d'armement",ed_pulse:"Groupes, dans l'ordre",ed_show_inactive:"Afficher les groupes sans rien d'actif",ed_nudges:"Rappels quand personne n'est à la maison",ed_alert_classes:"Classes d'appareil d'alerte",ed_exclude_entities:"Exclure des entités",ed_section_labels:"Filtrer par étiquettes",ed_label_include:"Ne compter que les entités avec ces étiquettes",ed_label_exclude:"Ignorer les entités avec ces étiquettes",ed_label_match:"Une entité doit avoir",ed_label_match_any:"Au moins une des étiquettes",ed_label_match_all:"Toutes les étiquettes",ed_label_from_device:"Utiliser aussi les étiquettes de l'appareil",ed_battery_threshold:"Seuil de pile faible (%)",ed_columns:"Tuiles par rangée",ed_show_names:"Afficher les noms sous les icônes",ed_add_shortcut:"Ajouter un raccourci",ed_shortcut_n:"Raccourci {n}",ed_name:"Nom",ed_icon:"Icône",ed_color:"Couleur de l'icône",ed_navigation_path:"Ouvrir la vue (choisissez-en une, ou tapez p. ex. lights)",ed_entity:"Entité (colore la tuile quand elle est active)",ed_badge:"Pastille",ed_badge_none:"Aucune",ed_badge_entity:"Ou une pastille depuis une entité (son état, p. ex. un compteur)",ed_tap_action:"Action au toucher (remplace la vue)",ed_hold_action:"Action au toucher prolongé",ed_double_tap_action:"Action au double toucher",ed_remove:"Retirer",ed_move_up:"Monter",ed_move_down:"Descendre",ed_none:"Aucun",ed_auto:"Automatique",ed_chips_yaml:"Les pastilles additionnelles se définissent en YAML (chips:). Voir le README."}};function Lo(e,t,i={}){const o=function(e){return(e?.locale?.language||e?.language||"en").split("-")[0]}(e);let n=Oo[o]?.[t]??Po[t]??t;for(const[e,t]of Object.entries(i))n=n.replace(`{${e}}`,String(t));return n}function Do(e,t,i=Date.now()){const o=Date.parse(t);if(Number.isNaN(o))return"";const n=Math.round((o-i)/1e3);if(Math.abs(n)<45)return Lo(e,"just_now");const a=new Intl.RelativeTimeFormat(e?.locale?.language||e?.language||"en",{numeric:"auto"}),r=[["day",86400],["hour",3600],["minute",60]];for(const[e,t]of r)if(Math.abs(n)>=t)return a.format(Math.round(n/t),e);return a.format(Math.round(n/60),"minute")}const jo=r`
  :host {
    /* Every variable reads the shared Pulse token first (set by the Pulse theme), then Home Assistant's
       own variable, then the value this card always used. Without the Pulse theme nothing changes. */
    --hpc-accent: var(--pulse-accent, var(--primary-color));
    /* Colours with a meaning: on (lights), needs a look, problem, all good, information. */
    --hpc-amber: var(--pulse-active, var(--amber-color, #ffc107));
    --hpc-orange: var(--pulse-warn, var(--orange-color, #ff9800));
    --hpc-red: var(--pulse-bad, var(--red-color, #f44336));
    --hpc-green: var(--pulse-ok, var(--green-color, #4caf50));
    --hpc-blue: var(--pulse-info, var(--blue-color, #2196f3));
    /* Category colours: Home Assistant's palette (the Pulse theme mutes it). */
    --hpc-deep-orange: var(--deep-orange-color, #ff6f22);
    --hpc-light-blue: var(--light-blue-color, #03a9f4);
    --hpc-cyan: var(--cyan-color, #00bcd4);
    --hpc-teal: var(--teal-color, #009688);
    --hpc-indigo: var(--indigo-color, #3f51b5);
    --hpc-purple: var(--purple-color, #926bc7);
    /* Surfaces: the same two neutral steps Area Pulse uses. */
    --hpc-neutral-bg: var(--pulse-surface-neutral, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
    --hpc-neutral-bg-hover: var(--pulse-surface-neutral-hover, color-mix(in srgb, var(--primary-text-color) 9%, transparent));
    --hpc-neutral-strong: var(--pulse-surface-neutral-strong, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
    --hpc-radius: var(--pulse-radius, var(--ha-card-border-radius, 12px));
    --hpc-control-radius: var(--pulse-control-radius, var(--ha-card-features-border-radius, var(--feature-border-radius, 12px)));
    --hpc-chip-height: var(--pulse-chip-height, 30px);
    /* An overview breathes a little more than a room card: the family's gap and padding plus 4px. */
    --hpc-gap: calc(var(--pulse-gap, 12px) + 4px);
    /* Corner glow: warm sun by day, cool moon by night, at the theme's glow strength. Override per theme if you like. */
    --hpc-glow-day: var(--pulse-glow-day, var(--hpc-orange));
    --hpc-glow-night: var(--pulse-glow-night, var(--hpc-blue));
    --hpc-glow-strength: calc(var(--pulse-glow-alpha, 0.16) * 100%);
    --hpc-pad: calc(var(--pulse-pad, 12px) + 4px);
    /* Weather: the sun in the theme's gold (the glow colour is too pale for an icon on a light card),
       the moon in the night glow, snow and hail cold. */
    --hpc-sun: var(--hpc-amber);
    --hpc-moon: var(--pulse-glow-night, var(--hpc-light-blue));
    --hpc-cold: var(--pulse-cold, var(--hpc-light-blue));
    /* Motion: the theme's rhythm, else the durations the card always used. */
    --hpc-motion-fast: var(--pulse-motion-fast, 120ms);
    --hpc-motion-normal: var(--pulse-motion-normal, 200ms);
    --hpc-motion-slow: var(--pulse-motion-slow, 250ms);
    --hpc-ease: var(--pulse-ease, ease);
    display: block;
    height: 100%;
  }

  ha-card {
    position: relative;
    height: 100%;
    overflow: hidden;
    container-type: inline-size;
  }
  :host([appearance="flat"]) ha-card {
    background: none;
    border: none;
    box-shadow: none;
    overflow: visible;
  }
  .glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      130% 95% at 0% 0%,
      color-mix(in srgb, var(--hpc-glow) var(--hpc-glow-strength), transparent) 0%,
      transparent 58%
    );
    transition: background 1s ease;
  }
  ha-card.day {
    --hpc-glow: var(--hpc-glow-day);
  }
  ha-card.night {
    --hpc-glow: var(--hpc-glow-night);
  }
  :host([appearance="flat"]) .glow {
    display: none;
  }
  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--hpc-gap);
    padding: var(--hpc-pad);
  }
  :host([appearance="flat"]) .content {
    padding: 0;
  }

  button {
    font: inherit;
    -webkit-tap-highlight-color: transparent;
  }

  /* ---- Greeting ---- */
  .greeting {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    min-width: 0;
    padding: 2px 2px 4px;
  }
  .hello-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .hello {
    margin: 0;
    font-size: 24px;
    line-height: 30px;
    font-weight: 500;
    letter-spacing: -0.4px;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .date {
    font-size: 14px;
    line-height: 20px;
    color: var(--secondary-text-color);
  }
  .greeting.center {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
  }
  .greeting.center .hello-text {
    align-items: center;
  }
  .greeting.center .hello {
    font-size: 28px;
    line-height: 34px;
    white-space: normal;
  }
  .greeting.center .weather {
    align-items: center;
  }

  .weather {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    padding: 4px 6px;
    margin: -4px -6px;
    border: none;
    border-radius: var(--hpc-control-radius);
    background: none;
    color: var(--primary-text-color);
    cursor: pointer;
  }
  .weather:hover {
    background: var(--hpc-neutral-bg);
  }
  .weather:focus-visible {
    outline: 2px solid var(--hpc-accent);
  }
  .weather-main {
    display: flex;
    align-items: center;
    gap: 6px;
    --mdc-icon-size: 24px;
  }
  .weather-main ha-icon {
    color: var(--c, var(--secondary-text-color));
  }
  .temp {
    font-size: 24px;
    line-height: 30px;
    font-weight: 400;
    letter-spacing: -0.5px;
    font-variant-numeric: tabular-nums;
  }
  .weather-cond {
    font-size: 13px;
    line-height: 18px;
    color: var(--secondary-text-color);
  }
  /* Today's high and low from the forecast, one quiet line. */
  .weather-range {
    display: flex;
    gap: 8px;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 12px;
  }
  .weather-range > span {
    display: inline-flex;
    align-items: center;
    gap: 1px;
  }
  .greeting.center .weather-range {
    justify-content: center;
  }

  /* ---- Status row: people, alarm, extra chips ---- */
  .status {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 calc(-1 * var(--hpc-pad));
    padding: 0 var(--hpc-pad);
    scroll-padding: 0 var(--hpc-pad);
    scroll-snap-type: x proximity;
  }
  .status::-webkit-scrollbar {
    display: none;
  }
  .status.overflow {
    -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent);
    mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent);
  }
  :host([appearance="flat"]) .status {
    margin: 0;
    padding: 0;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    --c: var(--primary-text-color);
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: var(--hpc-chip-height);
    padding: 0 12px 0 9px;
    border-radius: calc(var(--hpc-chip-height) / 2);
    border: none;
    font-size: 12px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: var(--hpc-neutral-bg);
    cursor: pointer;
    white-space: nowrap;
    max-width: 100%;
    box-sizing: border-box;
    scroll-snap-align: start;
    user-select: none;
    -webkit-user-select: none;
    transition: background-color var(--hpc-motion-normal) var(--hpc-ease), transform var(--hpc-motion-fast) var(--hpc-ease);
    --mdc-icon-size: 16px;
  }
  .chip ha-icon,
  .chip ha-state-icon {
    color: var(--secondary-text-color);
  }
  .chip:hover {
    background: var(--hpc-neutral-bg-hover);
  }
  .chip:active {
    transform: scale(0.96);
  }
  .chip:focus-visible {
    outline: 2px solid var(--hpc-accent);
    outline-offset: 1px;
  }
  /* Home pulse: neutral fill and text, only the icon carries the meaning (Area Pulse's chip_colors: state). */
  .chip.active ha-icon {
    color: var(--c);
  }
  .chip.idle {
    color: var(--secondary-text-color);
  }
  .chip.colored ha-icon,
  .chip.colored ha-state-icon {
    color: var(--c);
  }
  .chip.calm {
    color: var(--secondary-text-color);
    cursor: default;
  }
  .chip.calm:active {
    transform: none;
  }
  .chip.alarm.loud {
    color: color-mix(in srgb, var(--c) 80%, var(--primary-text-color));
    background: color-mix(in srgb, var(--c) 16%, transparent);
  }
  .chip.alarm.loud ha-icon {
    color: var(--c);
    /* A few blinks when it starts, then still: the tinted chip keeps the attention. */
    animation: hpc-blink 1.4s ease-in-out 3;
  }
  .chip .label {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip .muted {
    color: var(--secondary-text-color);
    font-weight: 400;
  }

  /* People: green when home, quieter when away. */
  .chip.person {
    padding-left: 4px;
  }
  .avatar {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--hpc-neutral-strong);
    color: var(--primary-text-color);
    background-size: cover;
    background-position: center;
    font-size: 11px;
    font-weight: 600;
  }
  .avatar {
    position: relative;
  }
  .person.home .avatar:not(.pic) {
    background: color-mix(in srgb, var(--hpc-green) 22%, transparent);
    color: var(--hpc-green);
  }
  .person.home .avatar::after {
    content: "";
    position: absolute;
    right: -2px;
    bottom: -2px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--hpc-green);
    border: 2px solid var(--ha-card-background, var(--card-background-color, #fff));
    box-sizing: border-box;
  }
  .person.away {
    color: var(--secondary-text-color);
  }
  .person.away .avatar {
    opacity: 0.55;
    filter: grayscale(1);
  }

  /* ---- Alarm block (opt-in) ---- */
  .alarm-row {
    --c: var(--secondary-text-color);
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 8px 8px 10px;
    border-radius: var(--hpc-control-radius);
    background: var(--hpc-neutral-bg);
    min-width: 0;
  }
  .alarm-row.triggered {
    background: color-mix(in srgb, var(--hpc-red) 14%, transparent);
  }
  .alarm-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    border-radius: var(--hpc-control-radius);
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  .alarm-main:focus-visible {
    box-shadow: 0 0 0 2px var(--hpc-accent);
  }
  .alarm-icon {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--c) 20%, transparent);
    color: var(--c);
    --mdc-icon-size: 22px;
  }
  .alarm-row.triggered .alarm-icon,
  .alarm-row.pending .alarm-icon {
    background: color-mix(in srgb, var(--c) 20%, transparent);
  }
  .alarm-row.triggered .alarm-icon ha-icon,
  .alarm-row.pending .alarm-icon ha-icon {
    animation: hpc-blink 1.4s ease-in-out 3;
  }
  .alarm-titles {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .alarm-state {
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .alarm-sub {
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .alarm-buttons {
    flex: none;
    display: flex;
    gap: 6px;
  }
  .alarm-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 40px;
    height: 40px;
    padding: 0 10px;
    box-sizing: border-box;
    border: none;
    border-radius: var(--hpc-control-radius);
    font-size: 13px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: var(--hpc-neutral-bg-hover);
    cursor: pointer;
    transition: background-color var(--hpc-motion-normal) var(--hpc-ease), transform var(--hpc-motion-fast) var(--hpc-ease);
    --mdc-icon-size: 20px;
  }
  .alarm-btn ha-icon {
    color: var(--b);
  }
  .alarm-btn:hover {
    background: var(--hpc-neutral-strong);
  }
  .alarm-btn:active {
    transform: scale(0.94);
  }
  .alarm-btn:focus-visible {
    outline: 2px solid var(--hpc-accent);
    outline-offset: 1px;
  }
  .alarm-btn .label {
    display: none;
  }
  @container (min-width: 460px) {
    .alarm-btn .label {
      display: inline;
    }
    .alarm-btn {
      padding: 0 14px 0 10px;
    }
  }

  /* ---- Alerts and pulse (pulse is opt-in) ---- */
  .pulse {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  /* The alert line is Area Pulse's alert banner: the one red block, a few blinks, then still. */
  .banner {
    --c: var(--hpc-red);
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding: 8px 12px;
    box-sizing: border-box;
    border-radius: var(--hpc-control-radius);
    background: color-mix(in srgb, var(--c) 14%, transparent);
    color: var(--c);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .banner.alert ha-icon.lead {
    animation: hpc-blink 1.4s ease-in-out 3;
  }
  .banner .text {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* "Nobody's home": neutral block and text, the icon says it needs a look; the fixes are actions. */
  .banner.nudge {
    align-items: flex-start;
    gap: 12px;
    padding: 12px 14px;
    background: var(--hpc-neutral-bg);
    color: var(--primary-text-color);
    cursor: default;
  }
  .banner.nudge ha-icon.lead {
    margin-top: 1px;
    color: var(--hpc-orange);
  }
  .nudge-body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .nudge-title {
    font-weight: 500;
  }
  .nudge-what {
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .nudge-fixes {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
  }
  .banner .fix {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: var(--hpc-chip-height);
    padding: 0 12px 0 9px;
    border: none;
    border-radius: calc(var(--hpc-chip-height) / 2);
    font-size: 12px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: var(--hpc-neutral-bg-hover);
    cursor: pointer;
    transition: background-color var(--hpc-motion-normal) var(--hpc-ease), transform var(--hpc-motion-fast) var(--hpc-ease);
    --mdc-icon-size: 16px;
  }
  .banner .fix ha-icon {
    color: var(--hpc-accent);
  }
  .banner .fix:hover {
    background: var(--hpc-neutral-strong);
  }
  .banner .fix:active {
    transform: scale(0.96);
  }
  .banner .fix:focus-visible {
    outline: 2px solid var(--hpc-accent);
    outline-offset: 1px;
  }
  @keyframes hpc-blink {
    50% {
      opacity: 0.35;
    }
  }

  /* ---- Today line (under the date) ---- */
  .today {
    display: flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    margin: 3px 0 0 -4px;
    padding: 2px 6px 2px 4px;
    border: none;
    border-radius: 8px;
    background: none;
    font-size: 13px;
    line-height: 18px;
    color: var(--primary-text-color);
    text-align: left;
    cursor: pointer;
    --mdc-icon-size: 15px;
  }
  .today ha-icon {
    flex: none;
    color: var(--hpc-accent);
  }
  .today:hover {
    background: var(--hpc-neutral-bg);
  }
  .today:focus-visible {
    outline: 2px solid var(--hpc-accent);
  }
  .today {
    align-items: flex-start;
  }
  .today ha-icon {
    margin-top: 1px;
  }
  /* Up to two lines, then an ellipsis. */
  .today-text {
    min-width: 0;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  .greeting.center .today {
    align-self: center;
    margin-left: 0;
  }

  /* ---- House modes: a segmented control ---- */
  .modes {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: calc(var(--hpc-control-radius) + 4px);
    background: var(--hpc-neutral-bg);
  }
  .mode {
    --c: var(--hpc-accent);
    flex: 1 1 0;
    min-width: 0;
    height: 56px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 0 4px;
    border: none;
    border-radius: var(--hpc-control-radius);
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition: background-color var(--hpc-motion-slow) var(--hpc-ease), color var(--hpc-motion-slow) var(--hpc-ease),
      transform var(--hpc-motion-fast) var(--hpc-ease);
    --mdc-icon-size: 20px;
  }
  .mode:hover {
    background: var(--hpc-neutral-bg-hover);
  }
  .mode:active {
    transform: scale(0.96);
  }
  .mode:focus-visible {
    outline: 2px solid var(--c);
    outline-offset: -2px;
  }
  /* Like an active tile: a stronger neutral fill and the text colour; the mode's colour stays on the icon. */
  .mode.active,
  .mode.active:hover {
    color: var(--primary-text-color);
    background: var(--hpc-neutral-strong);
  }
  .mode.active ha-icon {
    color: var(--c);
  }
  /* Icons only (show_mode_names: false): a lower row with a slightly larger icon. */
  .mode.icon-only {
    height: 46px;
    --mdc-icon-size: 22px;
  }
  .mode-name {
    max-width: 100%;
    font-size: 11px;
    line-height: 14px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Wide cards: icon beside the name. */
  @container (min-width: 480px) {
    .mode {
      flex-direction: row;
      gap: 8px;
      height: 46px;
    }
    .mode-name {
      font-size: 13px;
    }
  }

  /* ---- Shortcuts: the main feature ---- */
  .shortcuts {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  /* Rows are balanced in code (7 → 4 + 3); every tile in a row shares the width. */
  .shortcut-row {
    display: flex;
    gap: 10px;
  }
  .shortcut {
    --c: var(--hpc-accent);
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    height: 72px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 6px;
    box-sizing: border-box;
    border: none;
    border-radius: var(--hpc-control-radius);
    color: var(--primary-text-color);
    background: var(--hpc-neutral-bg);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition: background-color var(--hpc-motion-normal) var(--hpc-ease), transform var(--hpc-motion-fast) var(--hpc-ease);
    --mdc-icon-size: 26px;
  }
  .shortcut.named {
    height: 92px;
  }
  .shortcut ha-icon,
  .shortcut ha-state-icon {
    color: var(--c);
  }
  .shortcut:hover {
    background: var(--hpc-neutral-bg-hover);
  }
  .shortcut:active {
    transform: scale(0.97);
  }
  .shortcut:focus-visible {
    outline: 2px solid var(--hpc-accent);
    outline-offset: 1px;
  }
  /* Its entity is on: like an active tile, a stronger neutral fill; the colour stays on the icon. */
  .shortcut.active,
  .shortcut.active:hover {
    background: var(--hpc-neutral-strong);
  }
  /* Flat (the shortcuts card's default): every tile is drawn like a native tile card, with the theme's
     card fill, edge, shadow and blur, so the row sits in a section like HA's own tiles. */
  :host([appearance="flat"]) .shortcut {
    --hpc-tile-bg: var(--ha-card-background, var(--card-background-color, #fff));
    background: var(--hpc-tile-bg);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    border-radius: var(--hpc-radius);
    box-shadow: var(--ha-card-box-shadow, none);
    -webkit-backdrop-filter: var(--ha-card-backdrop-filter, none);
    backdrop-filter: var(--ha-card-backdrop-filter, none);
  }
  :host([appearance="flat"]) .shortcut:hover {
    background: linear-gradient(var(--hpc-neutral-bg), var(--hpc-neutral-bg)), var(--hpc-tile-bg);
  }
  :host([appearance="flat"]) .shortcut.active,
  :host([appearance="flat"]) .shortcut.active:hover {
    background: linear-gradient(var(--hpc-neutral-strong), var(--hpc-neutral-strong)), var(--hpc-tile-bg);
  }
  .shortcut .name {
    max-width: 100%;
    font-size: 13px;
    line-height: 18px;
    font-weight: 500;
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .badge {
    position: absolute;
    top: 8px;
    right: 8px;
    min-width: 20px;
    height: 20px;
    max-width: calc(100% - 16px);
    padding: 0 6px;
    box-sizing: border-box;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 11px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    /* Neutral, unless the count means something (lights on, open, problems): then its tone. */
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-text-color) 16%, var(--ha-card-background, var(--card-background-color, #fff)));
  }
  .badge.toned {
    color: color-mix(in srgb, var(--t) 70%, var(--primary-text-color));
    background: color-mix(in srgb, var(--t) 26%, var(--ha-card-background, var(--card-background-color, #fff)));
  }

  /* Home Pulse Shortcuts with nothing configured yet: a normal card, even when flat. */
  :host([appearance="flat"]) ha-card.empty-card {
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    box-shadow: var(--ha-card-box-shadow, none);
  }
  .empty {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 16px;
    font-size: 14px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 20px;
  }

  .warning {
    padding: 16px;
    color: var(--warning-color, #ffa600);
    display: flex;
    gap: 8px;
    align-items: center;
  }

  /* ---- Compact ---- */
  :host([layout="compact"]) {
    --hpc-gap: 10px;
    --hpc-pad: 10px;
  }
  :host([layout="compact"]) .greeting {
    gap: 12px;
    padding: 0;
  }
  :host([layout="compact"]) .hello {
    font-size: 18px;
    line-height: 24px;
  }
  :host([layout="compact"]) .date,
  :host([layout="compact"]) .weather-cond {
    font-size: 12px;
    line-height: 16px;
  }
  :host([layout="compact"]) .temp {
    font-size: 18px;
    line-height: 24px;
  }
  :host([layout="compact"]) .weather-main {
    --mdc-icon-size: 20px;
  }
  :host([layout="compact"]) .status,
  :host([layout="compact"]) .shortcuts,
  :host([layout="compact"]) .shortcut-row {
    gap: 6px;
  }
  :host([layout="compact"]) .chip {
    height: 26px;
  }
  :host([layout="compact"]) .avatar {
    width: 18px;
    height: 18px;
  }
  :host([layout="compact"]) .mode {
    height: 40px;
    --mdc-icon-size: 18px;
  }
  :host([layout="compact"]) .mode-name {
    font-size: 10px;
  }
  :host([layout="compact"]) .shortcut {
    height: 52px;
    --mdc-icon-size: 22px;
  }
  :host([layout="compact"]) .shortcut.named {
    height: 64px;
    gap: 4px;
    --mdc-icon-size: 22px;
  }
  :host([layout="compact"]) .badge {
    top: 6px;
    right: 6px;
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
  }
  :host([layout="compact"]) .banner.nudge {
    padding: 10px 12px;
  }
  :host([layout="compact"]) .shortcut .name {
    font-size: 11px;
  }

  @media (prefers-reduced-motion: reduce) {
    .banner.alert ha-icon.lead,
    .alarm-row ha-icon,
    .chip.alarm.loud ha-icon {
      animation: none !important;
    }
    .glow,
    .chip,
    .mode,
    .shortcut,
    .banner .fix,
    .alarm-btn {
      transition: none;
    }
  }
`,Io=r`
  dialog.hpc-popup {
    --c: var(--hpc-accent);
    padding: 0;
    border: none;
    background: transparent;
    width: min(640px, calc(100vw - 32px));
    max-width: none;
    max-height: min(80vh, 760px);
    color: var(--primary-text-color);
    overflow: visible;
    overscroll-behavior: contain;
  }
  dialog.hpc-popup::backdrop {
    background: rgba(0, 0, 0, 0.45);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
  }
  dialog.hpc-popup[open] .popup-surface {
    animation: hpc-pop 200ms cubic-bezier(0.2, 0.9, 0.3, 1.1);
  }
  @keyframes hpc-pop {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
  }
  .popup-surface {
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-height: min(80vh, 760px);
    padding: 20px;
    box-sizing: border-box;
    border-radius: var(--ha-dialog-border-radius, 28px);
    background: var(--ha-dialog-surface-background, var(--mdc-theme-surface, var(--card-background-color, #fff)));
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  }
  .popup-head {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .popup-icon {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--hpc-neutral-bg);
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
  }
  .popup-icon.active {
    background: color-mix(in srgb, var(--c) 18%, transparent);
    color: var(--c);
  }
  .popup-titles { flex: 1; min-width: 0; }
  .popup-title { font-size: 20px; line-height: 26px; font-weight: 500; }
  .popup-sub { font-size: 13px; color: var(--secondary-text-color); }
  .popup-close {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 22px;
  }
  .popup-close:hover { background: var(--hpc-neutral-bg); }
  .popup-bulk { display: flex; gap: 8px; flex-wrap: wrap; }
  .bulk {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px 0 10px;
    border: none;
    border-radius: 18px;
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    /* A bulk button is an action, not a state: neutral fill and text, the icon in the accent (as in Area Pulse). */
    color: var(--primary-text-color);
    background: var(--hpc-neutral-bg);
    cursor: pointer;
    --mdc-icon-size: 18px;
  }
  .bulk ha-icon { color: var(--hpc-accent); }
  .bulk:hover { background: var(--hpc-neutral-bg-hover); }
  .popup-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
    gap: 8px;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 2px;
    margin: -2px;
  }

  /* Fallback tiles (only when HA's card helpers are unavailable) */
  .mini-tile {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-radius: var(--ha-card-border-radius, 12px);
    border: 1px solid var(--divider-color);
    background: var(--ha-card-background, var(--card-background-color));
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    outline: none;
    --mdc-icon-size: 20px;
  }
  .mini-tile:focus-visible { box-shadow: 0 0 0 2px var(--c); }
  .mt-icon {
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--hpc-neutral-bg);
    color: var(--secondary-text-color);
  }
  .mini-tile.active .mt-icon {
    background: color-mix(in srgb, var(--c) 20%, transparent);
    color: var(--c);
  }
  .mt-text { min-width: 0; }
  .mt-name, .mt-state { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .mt-name { font-size: 14px; font-weight: 500; line-height: 20px; }
  .mt-state { font-size: 12px; color: var(--secondary-text-color); line-height: 16px; }

  .popup-body {
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 2px;
    margin: -2px;
  }
  .popup-body .popup-grid {
    overflow: visible;
  }
  .area-head {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    margin: 0 2px -6px;
  }

  @media (max-width: 600px) {
    dialog.hpc-popup {
      width: 100vw;
      max-width: 100vw;
      margin: auto 0 0;
    }
    .popup-surface {
      max-height: 86vh;
      border-radius: var(--ha-dialog-border-radius, 28px) var(--ha-dialog-border-radius, 28px) 0 0;
    }
  }
`,Ro=[...Ci,"vibration","cold","heat","sound","light"],Ho={layout:"default",appearance:"card",sections:Si,show_date:!0,center_greeting:!1,show_away:!0,alarm_modes:Ti,pulse:Mi,show_inactive:!1,nudges:!0,battery_threshold:20,columns:4,show_names:!0,show_mode_names:!0},qo=["label_include","label_exclude","label_match","label_from_device"];function Uo(e){const t={};for(const[i,o]of Object.entries(e))null!=o&&""!==o&&(Array.isArray(o)&&0===o.length||(t[i]=o));return t}const Fo=(e,t)=>JSON.stringify(e)===JSON.stringify(t);class Wo extends le{constructor(){super(...arguments),this.kind="overview",this._open=new Set,this._ready=!1,this._t=(e,t)=>Lo(this.hass,e,t),this._label=e=>{if("option"===e.name&&e.required)return this._t("ed_option_required");return["layout","appearance","sections","title","show_date","center_greeting","persons","show_away","weather_entity","alarm_entity","alarm_modes","pulse","show_inactive","nudges","battery_threshold","alert_classes","exclude_entities","columns","show_names","name","icon","color","navigation_path","entity","badge","tap_action","hold_action","double_tap_action","today_show","today_tomorrow","today_calendars","today_entities","mode_entity","option","mode_default","show_mode_names","badge_entity",...qo].includes(e.name)?this._t(`ed_${e.name}`):e.name}}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form")||!customElements.get("ha-selector"))try{const e=await(window.loadCardHelpers?.()),t=await(e?.createCardElement({type:"entities",entities:[]}));await(t?.constructor?.getConfigElement?.())}catch{}}().then(()=>this._ready=!0)}setConfig(e){this._config=e}get _defaults(){return"shortcuts"===this.kind?{...Ho,appearance:"flat"}:Ho}_hasShortcuts(){return!!this._config?.shortcuts?.length}_layoutGrid(){const e=this._t,t=e=>({select:{mode:"dropdown",options:e}}),i="shortcuts"===this.kind;return{type:"grid",name:"",schema:[{name:"layout",selector:t([{value:"default",label:e("ed_layout_default")},{value:"compact",label:e("ed_layout_compact")}])},{name:"appearance",selector:t([{value:"card",label:e(i?"ed_appearance_one_card":"ed_appearance_card")},{value:"flat",label:e(i?"ed_appearance_tiles":"ed_appearance_flat")}])}]}}_tileGrid(){return{type:"grid",name:"",schema:[{name:"columns",selector:{number:{min:1,max:8,mode:"slider"}}},{name:"show_names",selector:{boolean:{}}}]}}_mainSchema(){const e=this._t;return"shortcuts"===this.kind?[this._layoutGrid(),this._tileGrid()]:[this._layoutGrid(),{name:"sections",selector:{select:{multiple:!0,reorder:!0,mode:"list",options:Ai.map(t=>({value:t,label:e(`ed_sec_${t}`)}))}}},{type:"expandable",name:"",title:e("ed_section_greeting"),icon:"mdi:hand-wave-outline",flatten:!0,schema:[{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_date",selector:{boolean:{}}},{name:"center_greeting",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"today_show",selector:{boolean:{}}},{name:"today_tomorrow",selector:{boolean:{}}}]},{name:"today_calendars",selector:{entity:{multiple:!0,filter:{domain:"calendar"}}}},{name:"today_entities",selector:{entity:{multiple:!0}}}]},{type:"expandable",name:"",title:e("ed_section_status"),icon:"mdi:account-group-outline",flatten:!0,schema:[{name:"persons",selector:{entity:{multiple:!0,filter:{domain:"person"}}}},{name:"show_away",selector:{boolean:{}}},{name:"weather_entity",selector:{entity:{filter:{domain:"weather"}}}}]},{type:"expandable",name:"",title:e("ed_section_modes"),icon:"mdi:home-switch-outline",flatten:!0,schema:[{name:"mode_entity",selector:{entity:{filter:[{domain:"input_select"},{domain:"select"}]}}},{name:"mode_default",selector:{select:{mode:"dropdown",custom_value:!0,options:this._modeOptions()}}},{name:"show_mode_names",selector:{boolean:{}}}]},{type:"expandable",name:"",title:e("ed_section_alarm"),icon:"mdi:shield-home-outline",flatten:!0,schema:[{name:"alarm_entity",selector:{entity:{filter:{domain:"alarm_control_panel"}}}},{name:"alarm_modes",selector:{select:{multiple:!0,mode:"list",options:Ni.map(t=>({value:t,label:e(`alarm_btn_${t}`)}))}}}]},{type:"expandable",name:"",title:e("ed_section_pulse"),icon:"mdi:heart-pulse",flatten:!0,schema:[{name:"pulse",selector:{select:{multiple:!0,reorder:!0,mode:"list",options:Ei.map(t=>({value:t,label:e(`g_${t}`)}))}}},{name:"show_inactive",selector:{boolean:{}}},{name:"nudges",selector:{boolean:{}}},{name:"battery_threshold",selector:{number:{min:1,max:100,mode:"box",unit_of_measurement:"%"}}},{name:"alert_classes",selector:{select:{multiple:!0,custom_value:!0,mode:"dropdown",options:Ro.map(e=>({value:e,label:e.replace(/_/g," ")}))}}},{name:"exclude_entities",selector:{entity:{multiple:!0}}}]},{type:"expandable",name:"",title:e("ed_section_labels"),icon:"mdi:label-multiple-outline",flatten:!0,schema:[{name:"label_include",selector:{label:{multiple:!0}}},{name:"label_exclude",selector:{label:{multiple:!0}}},{name:"label_match",selector:{select:{mode:"dropdown",options:[{value:"any",label:e("ed_label_match_any")},{value:"all",label:e("ed_label_match_all")}]}}},{name:"label_from_device",selector:{boolean:{}}}]},...this._hasShortcuts()?[this._tileGrid()]:[]]}_shortcutSchema(){const e=this._t;return[{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"navigation_path",selector:{navigation:{}}},{type:"grid",name:"",schema:[{name:"color",selector:{ui_color:{}}},{name:"badge",selector:{select:{mode:"dropdown",options:[{value:"none",label:e("ed_badge_none")},...Ei.map(t=>({value:t,label:e(`g_${t}`)}))]}}}]},{name:"badge_entity",selector:{entity:{}}},{name:"entity",selector:{entity:{}}},{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}]}_modeOptions(){const e=this.hass&&this._config?ro(this.hass,this._config):void 0,t=e?this.hass.states[e]?.attributes.options:void 0;return(Array.isArray(t)?t:[]).map(e=>({value:e,label:e}))}_modeSchema(e){return[{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{type:"grid",name:"",schema:[{name:"option",required:!e.name&&!e.entity&&!e.tap_action,selector:{select:{mode:"dropdown",custom_value:!0,options:this._modeOptions()}}},{name:"color",selector:{ui_color:{}}}]},{name:"entity",selector:{entity:{filter:[{domain:"scene"},{domain:"script"},{domain:"input_boolean"},{domain:"switch"}]}}},{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}}]}_formData(){const e=this._config;if("shortcuts"===this.kind)return{...this._defaults,...e};const t="object"==typeof e.today?e.today:{};return{...this._defaults,...e,label_include:yi(e.label_filter?.include),label_exclude:yi(e.label_filter?.exclude),label_match:e.label_filter?.match??"any",label_from_device:e.label_filter?.from_device??!0,today_show:!1!==e.today,today_tomorrow:!1!==t.tomorrow,today_calendars:t.calendars??[],today_entities:(t.entities??[]).map(e=>"string"==typeof e?e:e.entity)}}_todayFrom(e){const t="object"==typeof this._config?.today?this._config.today:{};if(!1===e.today_show)return!1;const i=new Map((t.entities??[]).filter(e=>"object"==typeof e).map(e=>[e.entity,e])),o=(e.today_entities??[]).map(e=>i.get(e)??e),n=Uo({...t,calendars:e.today_calendars,entities:o,tomorrow:!1!==e.today_tomorrow&&void 0});return Object.keys(n).length?n:void 0}_mainChanged(e){e.stopPropagation();const t={...e.detail.value};if("shortcuts"===this.kind){for(const[e,i]of Object.entries(this._defaults))Fo(t[e],i)&&delete t[e];return void this._commit(Uo({...t,shortcuts:this._config?.shortcuts}))}const i=this._todayFrom(t);for(const e of["today_show","today_tomorrow","today_calendars","today_entities"])delete t[e];const o=Uo({include:t.label_include,exclude:t.label_exclude,match:"all"===t.label_match?"all":void 0,from_device:!1!==t.label_from_device&&void 0});for(const e of qo)delete t[e];t.label_filter=Object.keys(o).length?o:void 0;for(const[e,i]of Object.entries(this._defaults))Fo(t[e],i)&&delete t[e];const n=Uo({...t,today:i,shortcuts:this._config?.shortcuts,modes:this._config?.modes});!1===i&&(n.today=!1),this._commit(n)}_items(e){return[...this._config?.[e]??[]]}_setItems(e,t){this._commit(Uo({...this._config,[e]:t}))}_itemChanged(e,t,i){i.stopPropagation();const o=this._items(e),n={...i.detail.value};"shortcuts"===e&&this._foldBadge(n,o[t]),o[t]=Uo(n),this._setItems(e,o)}_foldBadge(e,t){const i=t.badge?.includes(".")?t.badge:void 0,o=i?"none":t.badge??"none",n=e.badge??"none",a=e.badge_entity;delete e.badge_entity,e.badge=n!==o?n:(a||void 0)!==i?a||"none":t.badge??"none","none"===e.badge&&delete e.badge}_shortcutData(e){const t=e.badge?.includes(".")?e.badge:void 0;return{...e,badge:t?"none":e.badge??"none",badge_entity:t}}_addItem(e){const t=this._items(e);t.push("shortcuts"===e?{icon:"mdi:view-dashboard-outline"}:{}),this._open=new Set([...this._open,`${e}:${t.length-1}`]),this._setItems(e,t)}_removeItem(e,t){const i=this._items(e);i.splice(t,1),this._open=new Set,this._setItems(e,i)}_moveItem(e,t,i){const o=this._items(e),n=t+i;n<0||n>=o.length||([o[t],o[n]]=[o[n],o[t]],this._open=new Set,this._setItems(e,o))}_toggleOpen(e){const t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}_commit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config||!this._ready)return G;const e=this._config.modes??[],t=W`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${this._mainSchema()}
        .computeLabel=${this._label}
        @value-changed=${this._mainChanged}
      ></ha-form>
    `;return"shortcuts"===this.kind?W`${t}${this._renderShortcutList()}`:W`
      ${t}
      ${this._config.chips?.length?G:W`<p class="hint">${this._t("ed_chips_yaml")}</p>`}

      <div class="section">
        <div class="section-title"><ha-icon icon="mdi:home-switch-outline"></ha-icon>${this._t("ed_section_modes")}</div>
        <p class="hint">${this._t(this._config.mode_entity&&!e.length?"ed_modes_hint_auto":"ed_modes_hint")}</p>
        ${e.length?W`<p class="hint">${this._t("ed_modes_hint_names")}</p>`:G}
        ${e.map((t,i)=>this._renderItem("modes",t,i,e.length,t.name||t.option||t.entity||this._t("ed_mode_n",{n:i+1}),t.icon,this._modeSchema(t),{}))}
        <button class="add" @click=${()=>this._addItem("modes")}>
          <ha-icon icon="mdi:plus"></ha-icon>${this._t("ed_add_mode")}
        </button>
      </div>

      ${this._hasShortcuts()?this._renderShortcutList(this._t("ed_shortcuts_move")):W`<div class="section">
            <div class="section-title"><ha-icon icon="mdi:view-grid-outline"></ha-icon>${this._t("ed_section_shortcuts")}</div>
            <p class="hint">${this._t("ed_shortcuts_own_card")}</p>
          </div>`}
    `}_renderShortcutList(e){const t=this._config?.shortcuts??[];return W`
      <div class="section">
        <div class="section-title"><ha-icon icon="mdi:view-grid-outline"></ha-icon>${this._t("ed_section_shortcuts")}</div>
        ${e?W`<p class="hint">${e}</p>`:G}
        ${t.map((e,i)=>this._renderItem("shortcuts",this._shortcutData(e),i,t.length,e.name||e.navigation_path||e.entity||this._t("ed_shortcut_n",{n:i+1}),e.icon,this._shortcutSchema(),{}))}
        <button class="add" @click=${()=>this._addItem("shortcuts")}>
          <ha-icon icon="mdi:plus"></ha-icon>${this._t("ed_add_shortcut")}
        </button>
      </div>
    `}_renderItem(e,t,i,o,n,a,r,s){const c=`${e}:${i}`,l=this._open.has(c);return W`
      <div class="item">
        <div class="item-head">
          <button class="head-main" @click=${()=>this._toggleOpen(c)} aria-expanded=${String(l)}>
            <ha-icon .icon=${l?"mdi:chevron-down":"mdi:chevron-right"}></ha-icon>
            ${a?W`<ha-icon class="sc-icon" .icon=${a}></ha-icon>`:G}
            <span>${n}</span>
          </button>
          <button class="icon-btn" title=${this._t("ed_move_up")} ?disabled=${0===i} @click=${()=>this._moveItem(e,i,-1)}>
            <ha-icon icon="mdi:arrow-up"></ha-icon>
          </button>
          <button class="icon-btn" title=${this._t("ed_move_down")} ?disabled=${i===o-1} @click=${()=>this._moveItem(e,i,1)}>
            <ha-icon icon="mdi:arrow-down"></ha-icon>
          </button>
          <button class="icon-btn danger" title=${this._t("ed_remove")} @click=${()=>this._removeItem(e,i)}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${l?W`
              <div class="item-body">
                <ha-form
                  .hass=${this.hass}
                  .data=${{...s,...t}}
                  .schema=${r}
                  .computeLabel=${this._label}
                  @value-changed=${t=>this._itemChanged(e,i,t)}
                ></ha-form>
              </div>
            `:G}
      </div>
    `}}Wo.styles=r`
    :host { display: block; }
    .section { margin-top: 24px; display: flex; flex-direction: column; gap: 8px; }
    .section-title {
      display: flex; align-items: center; gap: 8px;
      font-weight: 500; font-size: 15px; color: var(--primary-text-color);
      --mdc-icon-size: 20px;
    }
    .section-title ha-icon { color: var(--secondary-text-color); }
    .item { border: 1px solid var(--divider-color); border-radius: 12px; overflow: hidden; }
    .item-head { display: flex; align-items: center; gap: 2px; padding: 4px; }
    button {
      font: inherit; color: var(--primary-text-color); background: none; border: none; cursor: pointer;
      border-radius: 8px; --mdc-icon-size: 20px;
    }
    button:hover:not([disabled]) { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
    button[disabled] { opacity: 0.35; cursor: default; }
    .head-main { flex: 1; display: flex; align-items: center; gap: 6px; padding: 8px; text-align: left; min-width: 0; }
    .head-main span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sc-icon { color: var(--secondary-text-color); }
    .icon-btn { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; }
    .icon-btn.danger ha-icon { color: var(--error-color, #db4437); }
    .item-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color); }
    .hint { margin: 8px 0 0; font-size: 13px; color: var(--secondary-text-color); }
    .add {
      display: flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px; border: 1px dashed var(--divider-color); border-radius: 12px; color: var(--primary-color);
      font-weight: 500;
    }
  `,e([he({attribute:!1})],Wo.prototype,"hass",void 0),e([me()],Wo.prototype,"_config",void 0),e([me()],Wo.prototype,"_open",void 0),e([me()],Wo.prototype,"_ready",void 0);class Bo extends Wo{constructor(){super(...arguments),this.kind="shortcuts"}}customElements.get("home-pulse-card-editor")||(customElements.define("home-pulse-card-editor",Wo),customElements.define("home-pulse-shortcuts-card-editor",Bo));const Yo={alerts:{icon:"mdi:alert",iconOff:"mdi:shield-check",keys:["alert","alerts_n","alerts_none"]},lights:{icon:"mdi:lightbulb-on",iconOff:"mdi:lightbulb-outline",keys:["light_on","lights_on_n","lights_off_all"]},doors:{icon:"mdi:door-open",iconOff:"mdi:door-closed",keys:["door_open","doors_open","doors_closed"]},windows:{icon:"mdi:window-open-variant",iconOff:"mdi:window-closed-variant",keys:["window_open","windows_open","windows_closed"]},covers:{icon:"mdi:window-shutter-open",iconOff:"mdi:window-shutter",keys:["cover_open","covers_open_n","covers_closed"]},locks:{icon:"mdi:lock-open-variant",iconOff:"mdi:lock",keys:["lock_unlocked","lock_unlocked","locks_locked"]},fans:{icon:"mdi:fan",iconOff:"mdi:fan-off",keys:["fan_on","fans_on_n","fans_off_all"]},switches:{icon:"mdi:power-socket-eu",iconOff:"mdi:power-plug-off-outline",keys:["switch_on","switches_on_n","switches_off_all"]},media:{icon:"mdi:play-circle",iconOff:"mdi:speaker",keys:["media_playing_n","media_playing_n","media_idle"]},climate:{icon:"mdi:thermostat",iconOff:"mdi:thermostat",keys:["climate_on","climate_on_n","climate_off"]},batteries:{icon:"mdi:battery-alert-variant-outline",iconOff:"mdi:battery",keys:["battery_low","batteries_low","batteries_ok"]}},Go={"":"var(--secondary-text-color)",on:"var(--hpc-amber)",warn:"var(--hpc-orange)",bad:"var(--hpc-red)"},Vo={disarmed:"mdi:shield-off-outline",armed_home:"mdi:shield-home",armed_away:"mdi:shield-lock",armed_night:"mdi:shield-moon",armed_vacation:"mdi:shield-airplane",armed_custom_bypass:"mdi:shield-star",arming:"mdi:shield-sync",pending:"mdi:shield-sync",disarming:"mdi:shield-sync",triggered:"mdi:bell-ring"},Xo={arm_home:"mdi:shield-home",arm_away:"mdi:shield-lock",arm_night:"mdi:shield-moon",arm_vacation:"mdi:shield-airplane",arm_custom_bypass:"mdi:shield-star",disarm:"mdi:shield-off"},Ko={sunny:"var(--hpc-sun)",partlycloudy:"var(--hpc-sun)","clear-night":"var(--hpc-moon)",rainy:"var(--hpc-blue)",pouring:"var(--hpc-blue)",lightning:"var(--hpc-orange)","lightning-rainy":"var(--hpc-orange)",snowy:"var(--hpc-cold)","snowy-rainy":"var(--hpc-cold)",hail:"var(--hpc-cold)"},Jo=e=>Ko[e]??"var(--secondary-text-color)";function Zo(e){const t="triggered"===e?"var(--hpc-red)":["arming","pending","disarming"].includes(e)?"var(--hpc-orange)":e.startsWith("armed")?"var(--hpc-green)":"var(--hpc-blue)";return`var(--state-alarm_control_panel-${e}-color, ${t})`}class Qo extends le{constructor(){super(...arguments),this.layout="default",this.appearance="card",this._popupEntities=[],this._onDialogClosed=()=>{if(this._reopen){const e=this._reopen;this._reopen=void 0,this._openPopup(e)}},this._indexDeps=[],this._labelsRequested=!1,this._persons=[],this._calendars=[],this._watched=new Set,this._checkStatusOverflow=()=>{const e=this.renderRoot.querySelector(".status");e&&e.classList.toggle("overflow",e.scrollLeft+e.clientWidth<e.scrollWidth-4)},this._t=(e,t)=>Lo(this.hass,e,t)}static getConfigElement(){return document.createElement("home-pulse-card-editor")}static getStubConfig(){return{}}setConfig(e){if(!e)throw new Error("Invalid configuration");for(const t of["shortcuts","chips","persons","sections","pulse","alarm_modes","exclude_entities"])if(void 0!==e[t]&&!Array.isArray(e[t]))throw new Error(`\`${t}\` must be a list`);for(const t of e.chips??[])if(!t||"object"!=typeof t||!t.entity)throw new Error("Every item in `chips` needs an `entity`");if(void 0!==e.label_filter&&("object"!=typeof e.label_filter||Array.isArray(e.label_filter)))throw new Error("`label_filter` must be a map with `include` and/or `exclude`");const t=(e.sections??[]).filter(e=>!Ai.includes(e));if(t.length)throw new Error(`Unknown section(s): ${t.join(", ")}. Use ${Ai.join(", ")}.`);this._config={...e},this.layout="compact"===e.layout?"compact":"default",this.appearance="flat"===e.appearance?"flat":"card",this._popup=void 0,this._indexDeps=[]}getCardSize(){const e=this._config?.sections??Si;return Math.max(1,e.length+("compact"===this.layout?0:1))}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._ticker=window.setInterval(()=>this.requestUpdate(),6e4),window.addEventListener("dialog-closed",this._onDialogClosed)}disconnectedCallback(){super.disconnectedCallback(),this._ticker&&window.clearInterval(this._ticker),window.removeEventListener("dialog-closed",this._onDialogClosed),this._unsubscribeForecast(),this._releaseScroll()}_syncForecast(){const e=this.hass,t=this._config?.sections??Si,i=(t.includes("greeting")||t.includes("status"))&&this.isConnected?this._weather:void 0,o=i?oo(e?.states[i]):void 0,n=i&&o?`${i}|${o}`:void 0;n!==this._forecastFor&&(this._unsubscribeForecast(),n&&e?.connection&&(this._forecastFor=n,this._forecastUnsub=e.connection.subscribeMessage(e=>{this._forecast=Array.isArray(e?.forecast)?e.forecast:void 0,this.requestUpdate()},{type:"weather/subscribe_forecast",forecast_type:o,entity_id:i}).catch(()=>{})))}_unsubscribeForecast(){this._forecastUnsub?.then(e=>e?.()),this._forecastUnsub=void 0,this._forecastFor=void 0,this._forecast=void 0}shouldUpdate(e){if(!this._config)return!1;if(e.has("hass")&&this.hass)for(const e of this._tiles?.values()??[])e.hass=this.hass;if(!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),i=this.hass;if(!t||!i)return!0;if(t.entities!==i.entities||t.devices!==i.devices||t.areas!==i.areas||t.user!==i.user||t.locale!==i.locale||t.language!==i.language||t.themes!==i.themes)return!0;for(const e of this._watched)if(t.states[e]!==i.states[e])return!0;return!1}willUpdate(){const e=this.hass,t=this._config;if(!e||!t)return;this._ensureLabelRegistry();const i=[e.entities,e.devices,t,this._labelRegistry];if(!this._index||i.some((e,t)=>e!==this._indexDeps[t])){const o=t.sections??Si,n=(...e)=>e.some(e=>o.includes(e));this._index=Hi(e,t,this._labelFilter()),this._persons=n("status","nudges")?function(e,t){return t.persons?.length?t.persons.filter(t=>e.states[t]):Object.keys(e.states).filter(t=>"person"===Pi(t)&&Di(e,t)).sort(ji(e))}(e,t):[],this._weather=n("greeting","status")?Ii(e,"weather",t.weather_entity):void 0,this._alarm=n("status","alarm","nudges")?Ii(e,"alarm_control_panel",t.alarm_entity):void 0,this._modeEntity=n("modes")?ro(e,t):void 0,this._calendars=n("greeting")?mo(e,t):[],this._watched=function(e,t,i,o){const n=new Set(i);for(const e of o)e&&n.add(e);for(const t of e.chips??[])t.entity&&n.add(t.entity);for(const t of e.shortcuts??[])t.entity&&n.add(t.entity),t.badge&&t.badge.includes(".")&&n.add(t.badge);const a=e.sections??Si,r=new Set;if(a.includes("pulse"))for(const t of e.pulse??Mi)r.add(t);if(a.includes("alerts")&&r.add("alerts"),a.includes("nudges")&&!1!==e.nudges)for(const e of Yi)r.add(e);for(const t of e.shortcuts??[])t.badge&&Ei.includes(t.badge)&&r.add(t.badge);for(const e of r)for(const i of t[e]??[])n.add(i);return n}(t,this._index,this._persons,[this._weather,this._alarm,this._showGlow?"sun.sun":void 0,...n("modes")?uo(e,{...t,mode_entity:this._modeEntity??"none"}):[],...this._calendars,...n("greeting")?_o(t).map(e=>e.entity):[]]),this._indexDeps=i}}_labelFilter(){return function(e,t){if(!wi(e))return bi;const i=yi(e.include),o=yi(e.exclude);return{active:!0,include:new Set(i.map(e=>xi(e,t))),exclude:new Set(o.map(e=>xi(e,t))),match:"all"===e.match?"all":"any",fromDevice:!1!==e.from_device,includeNames:i}}(this._config?.label_filter,this._labelRegistry)}_ensureLabelRegistry(){var e;!this._labelsRequested&&this.hass&&wi(this._config?.label_filter)&&(this._labelsRequested=!0,(e=this.hass,e.callWS?(ki||(ki=e.callWS({type:"config/label_registry/list"}).catch(e=>{throw ki=void 0,e})),ki):Promise.resolve([])).then(e=>this._labelRegistry=e).catch(()=>{}).finally(()=>this.requestUpdate()))}get _showGlow(){return!0}updated(){this._syncForecast(),this._checkStatusOverflow();const e=this.renderRoot.querySelector("dialog.hpc-popup");if(e&&!e.open){try{e.showModal()}catch{e.setAttribute("open","")}this._releaseScroll(),this._unlockScroll=zo(e)}}render(){const e=this.hass,t=this._config;if(!e||!t)return G;const i=this._index??Hi(e,t,this._labelFilter()),o=(t.sections??Si).filter(e=>Ai.includes(e)),n=o.includes("greeting"),a=!o.includes("alarm"),r=o.includes("pulse")?Fi(e,t,i):[],s=(c=e.states["sun.sun"],l=(new Date).getHours(),"below_horizon"===c?.state||"above_horizon"!==c?.state&&(l>=20||l<7));var c,l;const d={greeting:()=>this._renderGreeting(function(e){return e>=5&&e<12?"greet_morning":e>=12&&e<17?"greet_afternoon":e>=17&&e<22?"greet_evening":"greet_night"}((new Date).getHours())),status:()=>this._renderStatus(!n,a),alerts:()=>this._renderAlerts(i),nudges:()=>this._renderNudgeBlock(i),modes:()=>this._renderModes(),alarm:()=>this._renderAlarm(),pulse:()=>this._renderPulse(r),shortcuts:()=>this._renderShortcuts(i)};return W`
      <ha-card class=${s?"night":"day"}>
        ${this._showGlow?W`<div class="glow"></div>`:G}
        <div class="content">${o.map(e=>d[e]())}</div>
      </ha-card>
      ${this._popup?this._renderPopup(Fi(e,{...t,pulse:[this._popup]},i)[0]??this._groupFromIndex(this._popup,i)):G}
    `}_renderGreeting(e){const t=this._config,i=Li(this.hass.user?.name),o=this._t(e),n=t.title?t.title.replace("{name}",i).replace("{greeting}",o):i?this._t("greet_with_name",{greet:o,name:i}):o,a=!1===t.show_date?void 0:new Intl.DateTimeFormat(this.hass.locale?.language||this.hass.language||"en",{weekday:"long",day:"numeric",month:"long"}).format(new Date),r=this._weather?this.hass.states[this._weather]:void 0;return W`
      <div class=${be({greeting:!0,center:!!t.center_greeting})}>
        <div class="hello-text">
          <h2 class="hello">${n}</h2>
          ${a?W`<div class="date">${a}</div>`:G}
          ${this._renderToday()}
        </div>
        ${r?this._renderWeather(r):G}
      </div>
    `}_renderToday(){const e=this.hass,t=this._config,i=function(e,t,i,o=mo(e,t)){const n=ho(t);if(!n)return[];const a=!1!==n.tomorrow,r=[];for(const t of o){const o=e.states[t],n=o&&bo(o,i,a);n&&r.push(n)}for(const{entity:o,name:n}of _o(t)){const t=e.states[o],s=t&&wo(t,n,i,a);s&&r.push(s)}const s=e=>e.until?0:0===e.day?1:1===e.day?2:3;return r.sort((e,t)=>s(e)-s(t)||(e.start?.getTime()??0)-(t.start?.getTime()??0))}(e,t,new Date,this._calendars);if(!i.length)return G;const o=e.locale?.language||e.language||"en",n=e.locale?.time_format,a=new Intl.DateTimeFormat(o,{hour:"numeric",minute:"2-digit",..."24"===n?{hourCycle:"h23"}:"12"===n?{hourCycle:"h12"}:{}}),r=e=>a.format(e),s=i.map(e=>function(e,t,i){if(e.until)return`${e.title} ${t("today_until",{time:i(e.until)})}`;const o=[e.title];return 1===e.day?o.push(t("today_tomorrow")):0===e.day&&e.dated&&o.push(t("today_today")),e.start&&o.push(i(e.start)),o.join(" ")}(e,this._t,r)).join(" · "),c="object"==typeof t.today&&t.today.tap_action||{action:"more-info"};return W`
      <button
        class="today"
        title=${s}
        @click=${()=>this._fireAction({entity:i[0].entity,tap_action:c},"tap")}
      >
        <ha-icon icon="mdi:calendar-today-outline"></ha-icon><span class="today-text">${s}</span>
      </button>
    `}_renderModes(){const e=lo(this.hass,{...this._config,mode_entity:this._modeEntity??"none"});return e.length?W`
      <div class="modes" role="group">
        ${e.map(e=>this._renderMode(e))}
      </div>
    `:G}_renderMode(e){const t=!1!==this._config.show_mode_names&&!!e.name,i=void 0!==e.resetTo?`${e.name} · ${this._t("mode_back_to",{mode:e.resetTo})}`:e.name;return W`
      <button
        class=${be({mode:!0,active:e.active,"icon-only":!t})}
        style=${ke({"--c":e.color?Zi(e.color):"var(--hpc-accent)"})}
        aria-pressed=${String(e.active)}
        aria-label=${i}
        title=${i}
        ${Ao({hasHold:!!e.hold_action})}
        @hpc-action=${t=>this._fireAction({entity:e.entity,tap_action:e.tap_action,hold_action:e.hold_action},t.detail.action)}
      >
        <ha-icon .icon=${e.icon}></ha-icon>
        ${t?W`<span class="mode-name">${e.name}</span>`:G}
      </button>
    `}_renderStatus(e,t){const i=this.hass,o=this._config,n=this._persons.filter(e=>!1!==o.show_away||Ri(i.states[e])),a=e&&this._weather?i.states[this._weather]:void 0,r=t&&this._alarm?i.states[this._alarm]:void 0,s=o.chips??[];return n.length||a||r||s.length?W`
      <div class="status" @scroll=${this._checkStatusOverflow}>
        ${a?this._renderWeatherChip(a):G}
        ${r?this._renderAlarmChip(r):G}
        ${n.map(e=>this._renderPerson(i.states[e]))}
        ${s.map(e=>this._renderExtraChip(e))}
      </div>
    `:G}_renderWeather(e){const t=to(e),i=oo(e),o=i&&this._forecastFor?.startsWith(`${e.entity_id}|`)?function(e,t,i=new Date){if(!Array.isArray(e)||!e.length)return;const o=e.map(e=>({i:e,d:new Date(e.datetime)})).filter(({i:e,d:t})=>"number"==typeof e.temperature&&!Number.isNaN(t.getTime())),n=o.filter(({d:e})=>((e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate())(e,i)).map(({i:e})=>e);let a;if(a="daily"===t?n.length?[n[0]]:o.length?[o[0].i]:[]:"twice_daily"===t||n.length>=3?n:[],!a.length)return;const r=a.map(e=>e.temperature),s=a.map(e=>"number"==typeof e.templow?e.templow:"daily"===t?void 0:e.temperature),c=s.filter(e=>"number"==typeof e),l=Math.round(Math.max(...r)),d=c.length?Math.round(Math.min(...c)):void 0;return void 0!==d&&d<l?{high:l,low:d}:{high:l}}(this._forecast,i):void 0,n=o?void 0===o.low?this._t("weather_high",{high:`${o.high}°`}):this._t("weather_range",{high:`${o.high}°`,low:`${o.low}°`}):"";return W`
      <button
        class="weather"
        title=${n?`${this._format(e)} · ${n}`:this._format(e)}
        style=${ke({"--c":Jo(e.state)})}
        @click=${()=>this._moreInfo(e.entity_id)}
      >
        <span class="weather-main">
          <ha-icon .icon=${eo(e.state)}></ha-icon>${t?W`<span class="temp">${t}</span>`:G}
        </span>
        <span class="weather-cond">${this._format(e)}</span>
        ${o?W`<span class="weather-range" aria-label=${n}>
              <span><ha-icon icon="mdi:arrow-up"></ha-icon>${o.high}°</span>
              ${void 0!==o.low?W`<span><ha-icon icon="mdi:arrow-down"></ha-icon>${o.low}°</span>`:G}
            </span>`:G}
      </button>
    `}_renderWeatherChip(e){const t=to(e);return W`
      <button class="chip colored" style=${ke({"--c":Jo(e.state)})} @click=${()=>this._moreInfo(e.entity_id)}>
        <ha-icon .icon=${eo(e.state)}></ha-icon>
        <span class="label">${t?W`${t}<span class="muted"> · ${this._format(e)}</span>`:this._format(e)}</span>
      </button>
    `}_renderAlarmChip(e){const t=Bi(e,this._config.alarm_modes),i=this.hass.formatEntityState?.(e)??this._t(`alarm_${e.state}`);return W`
      <button
        class=${be({chip:!0,colored:!0,alarm:!0,loud:"triggered"===t?.tone||"pending"===t?.tone})}
        style=${ke({"--c":Zo(e.state)})}
        @click=${()=>this._moreInfo(e.entity_id)}
      >
        <ha-icon .icon=${Vo[e.state]??"mdi:shield-outline"}></ha-icon>
        <span class="label">${i}</span>
      </button>
    `}_renderAlerts(e){const t=this.hass,i=e.alerts.filter(e=>"on"===t.states[e]?.state);return i.length?this._renderAlertBanner({id:"alerts",entities:e.alerts,active:i}):G}_renderPerson(e){if(!e)return G;const t=Ri(e),i=Li(String(e.attributes.friendly_name??e.entity_id.split(".")[1])),o=e.attributes.entity_picture,n=t?"":"not_home"===e.state?this._t("away"):this._format(e);return W`
      <button
        class=${be({chip:!0,person:!0,home:t,away:!t})}
        title=${`${e.attributes.friendly_name??i}: ${t?this._t("home"):n}`}
        @click=${()=>this._moreInfo(e.entity_id)}
      >
        <span
          class=${be({avatar:!0,pic:!!o})}
          style=${ke(o?{backgroundImage:`url("${o}")`}:{})}
          >${o?G:i.charAt(0)}</span
        >
        <span class="label">${i}${n?W`<span class="muted"> · ${n}</span>`:G}</span>
      </button>
    `}_renderExtraChip(e){const t=this.hass.states[e.entity];if(!t)return G;const i=this._format(t),o=e.color?Zi(e.color):"var(--secondary-text-color)";return W`
      <button
        class=${be({chip:!0,colored:!!e.color})}
        style=${ke({"--c":o})}
        ${Ao({hasHold:!!e.hold_action})}
        @hpc-action=${t=>this._fireAction({entity:e.entity,tap_action:e.tap_action??{action:"more-info"},hold_action:e.hold_action},t.detail.action)}
      >
        ${e.icon?W`<ha-icon .icon=${e.icon}></ha-icon>`:W`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`}
        <span class="label">${e.name?W`${e.name}<span class="muted"> · ${i}</span>`:i}</span>
      </button>
    `}_renderAlarm(){if(!this._alarm)return G;const e=this.hass.states[this._alarm],t=Bi(e,this._config.alarm_modes);if(!e||!t)return G;const i=this.hass.formatEntityState?.(e)??this._t(`alarm_${e.state}`);return W`
      <div class=${be({"alarm-row":!0,[t.tone]:!0})} style=${ke({"--c":Zo(e.state)})}>
        <div
          class="alarm-main"
          role="button"
          tabindex="0"
          @click=${()=>this._moreInfo(e.entity_id)}
          @keydown=${t=>("Enter"===t.key||" "===t.key)&&this._moreInfo(e.entity_id)}
        >
          <div class="alarm-icon"><ha-icon .icon=${Vo[e.state]??"mdi:shield-outline"}></ha-icon></div>
          <div class="alarm-titles">
            <span class="alarm-state">${i}</span>
            <span class="alarm-sub">${Do(this.hass,e.last_changed)}</span>
          </div>
        </div>
        <div class="alarm-buttons">${t.buttons.map(t=>this._renderAlarmButton(t,e.entity_id))}</div>
      </div>
    `}_renderAlarmButton(e,t){const i=this._t(`alarm_btn_${e.mode}`),o="disarm"===e.mode?"disarmed":`armed_${e.mode.replace("arm_","")}`;return W`
      <button
        class="alarm-btn"
        style=${ke({"--b":Zo(o)})}
        title=${i}
        aria-label=${i}
        @click=${()=>e.needsCode?this._moreInfo(t):this._fireAction({tap_action:{action:"perform-action",perform_action:e.service,target:{entity_id:t}}},"tap")}
      >
        <ha-icon .icon=${Xo[e.mode]}></ha-icon><span class="label">${i}</span>
      </button>
    `}_renderPulse(e){const t=this._config;this.hass;const i=e.filter(e=>e.active.length>0||t.show_inactive),o=!i.some(e=>e.active.length);return W`
      <div class="pulse">
        <div class="chips">
          ${o?W`<span class="chip calm"><ha-icon icon="mdi:check-circle-outline"></ha-icon>${this._t("all_quiet")}</span>`:G}
          ${i.map(e=>this._renderPulseChip(e))}
        </div>
      </div>
    `}_renderAlertBanner(e){const t=1===e.active.length?this.hass.states[e.active[0]]:void 0,i=t?String(t.attributes.friendly_name??t.entity_id):this._t("alerts_n",{n:e.active.length});return W`
      <div class="banner alert" role="button" tabindex="0" @click=${()=>this._groupClick(e)}>
        <ha-icon class="lead" icon="mdi:alert"></ha-icon>
        <span class="text">${i}</span>
      </div>
    `}_renderNudgeBlock(e){if(!1===this._config.nudges)return G;const t=this.hass,i=Fi(t,{...this._config,pulse:Yi},e),o=function(e,t,i,o){if(!t.length||t.some(t=>Ri(e.states[t])))return[];const n=[],a=e=>i.find(t=>t.id===e)?.active??[];for(const e of["doors","windows"]){const t=a(e);t.length&&n.push({id:`away_${e}`,n:t.length,entities:t,popup:e})}const r=a("locks");r.length&&n.push({id:"away_locks",n:r.length,entities:r,action:{action:"perform-action",perform_action:"lock.lock",target:{entity_id:r}}});const s=a("lights");s.length&&n.push({id:"away_lights",n:s.length,entities:s,action:{action:"perform-action",perform_action:"light.turn_off",target:{entity_id:s}}});const c=a("media");c.length&&n.push({id:"away_media",n:c.length,entities:c,action:{action:"perform-action",perform_action:"media_player.media_pause",target:{entity_id:c}}});const l=o?Bi(e.states[o]):void 0,d=l?.buttons.find(e=>"arm_away"===e.mode);return"disarmed"===l?.tone&&d&&n.push({id:"away_alarm",n:1,entities:[o],action:d.needsCode?{action:"more-info",entity:o}:{action:"perform-action",perform_action:d.service,target:{entity_id:o}}}),n}(t,this._persons,i,this._alarm);return o.length?this._renderNudges(o):G}_renderNudges(e){const t={away_doors:["door_open","doors_open"],away_windows:["window_open","windows_open"],away_locks:["nudge_unlocked","nudge_unlocked_n"],away_lights:["light_on","lights_on_n"],away_media:["media_playing_n","media_playing_n"],away_alarm:["nudge_away_alarm","nudge_away_alarm"]},i=e.map(e=>this._t(t[e.id][1===e.n?0:1],{n:e.n})),o={away_doors:{key:"nudge_fix_doors",icon:"mdi:door-open"},away_windows:{key:"nudge_fix_windows",icon:"mdi:window-open-variant"},away_locks:{key:"nudge_fix_locks",icon:"mdi:lock"},away_lights:{key:"nudge_fix_lights",icon:"mdi:lightbulb-group-off-outline"},away_media:{key:"nudge_fix_media",icon:"mdi:pause"},away_alarm:{key:"nudge_fix_alarm",icon:"mdi:shield-lock"}};return W`
      <div class="banner nudge">
        <ha-icon class="lead" icon="mdi:home-export-outline"></ha-icon>
        <div class="nudge-body">
          <div class="nudge-title">${this._t("nudge_nobody_home")}</div>
          <div class="nudge-what">${i.join(" · ")}</div>
          <div class="nudge-fixes">
            ${e.map(e=>W`<button
                class="fix"
                @click=${()=>e.popup?this._groupClick({id:e.popup,entities:e.entities,active:e.entities}):this._fireAction({entity:e.entities[0],tap_action:e.action},"tap")}
              >
                <ha-icon .icon=${o[e.id].icon}></ha-icon>${this._t(o[e.id].key)}
              </button>`)}
          </div>
        </div>
      </div>
    `}_renderPulseChip(e){const t=Yo[e.id],i=e.active.length,o=this._t(0===i?t.keys[2]:1===i?t.keys[0]:t.keys[1],{n:i});return W`
      <button
        class=${be({chip:!0,active:i>0,idle:0===i})}
        style=${ke({"--c":Go[Ui(e.id)]})}
        @click=${()=>this._groupClick(e)}
      >
        <ha-icon .icon=${i?t.icon:t.iconOff}></ha-icon>
        <span class="label">${o}</span>
      </button>
    `}_groupColor(e){const t=Ui(e);return t?Go[t]:"var(--hpc-accent)"}_renderShortcuts(e){const t=this._config,i=t.shortcuts??[];if(!i.length)return G;const o=Math.min(8,Math.max(1,Math.round(t.columns??4)));let n=0;return W`
      <div class="shortcuts">
        ${function(e,t){if(e<=0)return[];const i=Math.max(1,Math.floor(t)),o=Math.ceil(e/i),n=Math.floor(e/o),a=e%o;return Array.from({length:o},(e,t)=>n+(t<a?1:0))}(i.length,o).map(t=>{const o=i.slice(n,n+=t);return W`<div class="shortcut-row">${o.map(t=>this._renderShortcut(t,e))}</div>`})}
      </div>
    `}_renderShortcut(e,t){const i=this.hass,o=function(e,t,i,o=20){const n=t.badge;if(!n)return;if(Ei.includes(n)){const t=i[n].filter(t=>qi(n,e.states[t],o)).length;return t?String(t):void 0}const a=e.states[n];if(!a||"unavailable"===a.state||"unknown"===a.state)return;if("0"===a.state||"off"===a.state)return;const r=a.attributes.unit_of_measurement;return"%"===r?`${a.state}%`:"°C"===r||"°F"===r?`${a.state}°`:a.state}(i,e,t,this._config.battery_threshold??20),n=e.entity?i.states[e.entity]:void 0,a=e.name??(n?String(n.attributes.friendly_name??""):e.navigation_path??""),r=!1!==this._config.show_names&&!!a;return W`
      <button
        class=${be({shortcut:!0,active:Ki(i,e),named:r})}
        style=${ke({"--c":e.color?Zi(e.color):"var(--hpc-accent)"})}
        title=${a}
        aria-label=${o?`${a} (${o})`:a}
        ${Ao({hasHold:!!e.hold_action,hasDoubleTap:!!e.double_tap_action})}
        @hpc-action=${t=>this._shortcutAction(e,t.detail.action)}
      >
        ${e.icon||!n?W`<ha-icon .icon=${e.icon??"mdi:gesture-tap-button"}></ha-icon>`:W`<ha-state-icon .hass=${i} .stateObj=${n}></ha-state-icon>`}
        ${r?W`<span class="name">${a}</span>`:G}
        ${o?W`<span
              class=${be({badge:!0,toned:!!Ji(e)})}
              style=${ke(Ji(e)?{"--t":Go[Ji(e)]}:{})}
              >${o}</span
            >`:G}
      </button>
    `}_shortcutAction(e,t){this._fireAction({entity:e.entity,tap_action:Vi(e,window.location.pathname),hold_action:e.hold_action,double_tap_action:e.double_tap_action},t)}_groupClick(e){const t=e.active.length?e.active:e.entities;1===t.length?this._moreInfo(t[0]):this._openPopup(e.id)}_fireAction(e,t){const i=e[`${t}_action`];i&&"none"!==i.action&&this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:e,action:t}}))}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}_format(e){if(this.hass?.formatEntityState)return this.hass.formatEntityState(e);const t=e.attributes.unit_of_measurement,i=e.state.replace(/[_-]/g," ");return t?`${e.state} ${t}`:i.charAt(0).toUpperCase()+i.slice(1)}_groupFromIndex(e,t){return{id:e,entities:t[e]??[],active:[]}}async _openPopup(e){const t=this.hass,i=Fi(t,{...this._config,pulse:[e]},this._index??Hi(t,this._config,this._labelFilter()))[0];if(!i)return;let o;this._popupEntities=i.active.length?[...i.active]:[...i.entities],this._popup=e,this._tiles=void 0;try{o=await(window.loadCardHelpers?.())}catch{o=void 0}if(this._popup!==e)return;if(!o)return void(this._tiles=null);const n=new Map;await Promise.all(this._popupEntities.map(async e=>{const t=await o.createCardElement(this._tileConfig(e));t.hass=this.hass,n.set(e,t)})),this._popup===e&&(this._tiles=n)}_tileConfig(e){const t=this.hass.states[e],i=e.split(".")[0],o=[];if("light"===i){(t?.attributes.supported_color_modes??[]).some(e=>"onoff"!==e)&&o.push({type:"light-brightness"})}else"cover"===i?o.push({type:"cover-open-close"}):"climate"===i?o.push({type:"target-temperature"}):"media_player"===i&&o.push({type:"media-player-playback"});return{type:"tile",entity:e,...o.length?{features:o,features_position:"light"===i||"climate"===i?"inline":"bottom"}:{}}}_closePopup(){this.renderRoot.querySelector("dialog.hpc-popup")?.close()}_releaseScroll(){this._unlockScroll?.(),this._unlockScroll=void 0}_onPopupClosed(){this._releaseScroll(),this._popup=void 0,this._tiles=void 0}_onPopupClick(e){e.target===e.currentTarget&&this._closePopup()}_onPopupMoreInfo(){this._reopen=this._popup,this._closePopup()}_bulkActions(e){if(!e.active.length)return[];const t=this._t;switch(e.id){case"lights":return[{label:t("turn_all_off"),icon:"mdi:lightbulb-group-off-outline",service:"light.turn_off"}];case"switches":return[{label:t("turn_all_off"),icon:"mdi:power-plug-off-outline",service:"switch.turn_off"}];case"fans":return[{label:t("turn_all_off"),icon:"mdi:fan-off",service:"fan.turn_off"}];case"covers":return[{label:t("close_all"),icon:"mdi:arrow-down",service:"cover.close_cover"}];case"locks":return[{label:t("lock_all"),icon:"mdi:lock",service:"lock.lock"}];case"media":return[{label:t("pause_all"),icon:"mdi:pause",service:"media_player.media_pause"}];default:return[]}}_renderPopup(e){const t=this.hass,i=Yo[e.id],o=e.active.length>0,n=this._t(`g_${e.id}`),a=this._t("n_of_m_active",{n:e.active.length,m:e.entities.length}),r=this._bulkActions(e),s=function(e,t){const i=new Map;for(const o of t){const t=Wi(e,o);i.has(t)||i.set(t,[]),i.get(t).push(o)}return[...i.entries()].sort(([e],[t])=>void 0===e?1:void 0===t?-1:e.localeCompare(t)).map(([e,t])=>({area:e,entities:t}))}(t,this._popupEntities);return W`
      <dialog
        class="hpc-popup"
        aria-label=${n}
        style=${ke({"--c":this._groupColor(e.id)})}
        @close=${this._onPopupClosed}
        @click=${this._onPopupClick}
        @hass-more-info=${this._onPopupMoreInfo}
      >
        <div class="popup-surface">
          <header class="popup-head">
            <div class=${be({"popup-icon":!0,active:o})}>
              <ha-icon .icon=${o?i.icon:i.iconOff}></ha-icon>
            </div>
            <div class="popup-titles">
              <div class="popup-title">${n}</div>
              <div class="popup-sub">${a}</div>
            </div>
            <button class="popup-close" aria-label=${this._t("close")} @click=${()=>this._closePopup()}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </header>
          ${r.length?W`<div class="popup-bulk">
                ${r.map(t=>W`<button
                    class="bulk"
                    @click=${()=>this._fireAction({tap_action:{action:"perform-action",perform_action:t.service,target:{entity_id:[...e.active]}}},"tap")}
                  >
                    <ha-icon .icon=${t.icon}></ha-icon>${t.label}
                  </button>`)}
              </div>`:G}
          <div class="popup-body">
            ${void 0===this._tiles?G:s.map(t=>W`
                    ${s.length>1||t.area?W`<div class="area-head">${t.area??this._t("no_area")}</div>`:G}
                    <div class="popup-grid">
                      ${t.entities.map(t=>this._tiles?this._tiles.get(t)??G:this._miniTile(t,e.active.includes(t),this._groupColor(e.id)))}
                    </div>
                  `)}
          </div>
        </div>
      </dialog>
    `}_miniTile(e,t,i){const o=this.hass.states[e];return o?W`
      <div
        class=${be({"mini-tile":!0,active:t})}
        style=${ke({"--c":i})}
        role="button"
        tabindex="0"
        @click=${()=>this._moreInfo(e)}
      >
        <div class="mt-icon"><ha-state-icon .hass=${this.hass} .stateObj=${o}></ha-state-icon></div>
        <div class="mt-text">
          <div class="mt-name">${o.attributes.friendly_name??e}</div>
          <div class="mt-state">${this._format(o)} · ${Do(this.hass,o.last_changed)}</div>
        </div>
      </div>
    `:G}}Qo.styles=[jo,Io],e([he({attribute:!1})],Qo.prototype,"hass",void 0),e([he({reflect:!0})],Qo.prototype,"layout",void 0),e([he({reflect:!0})],Qo.prototype,"appearance",void 0),e([me()],Qo.prototype,"_config",void 0),e([me()],Qo.prototype,"_popup",void 0),e([me()],Qo.prototype,"_tiles",void 0);class en extends Qo{static getConfigElement(){return document.createElement("home-pulse-shortcuts-card-editor")}static getStubConfig(){return{shortcuts:[{name:"Lights",icon:"mdi:lightbulb-group",navigation_path:"lights",badge:"lights"},{name:"Climate",icon:"mdi:thermostat",navigation_path:"climate"},{name:"Security",icon:"mdi:shield-half-full",navigation_path:"security",badge:"locks"},{name:"Energy",icon:"mdi:lightning-bolt",navigation_path:"/energy"}]}}setConfig(e){if(!e)throw new Error("Invalid configuration");super.setConfig({...e,appearance:e.appearance??"flat",sections:["shortcuts"]})}getCardSize(){const e=this._config?.shortcuts?.length??0,t=Math.min(8,Math.max(1,Math.round(this._config?.columns??4)));return Math.max(1,2*Math.ceil(e/t))}getGridOptions(){return{columns:12,min_columns:3,rows:"auto"}}get _showGlow(){return!1}render(){return this.hass&&this._config&&!this._config.shortcuts?.length?W`<ha-card class="empty-card"
        ><div class="empty"><ha-icon icon="mdi:view-grid-outline"></ha-icon>${Lo(this.hass,"shortcuts_empty")}</div></ha-card
      >`:super.render()}}customElements.get("home-pulse-card")||(customElements.define("home-pulse-card",Qo),customElements.define("home-pulse-shortcuts-card",en),window.customCards=window.customCards||[],window.customCards.push({type:"home-pulse-card",name:"Home Pulse Card",description:"The overview for the top of your dashboard: greeting, weather, today, people, alarm, house modes and quiet home hints.",preview:!0},{type:"home-pulse-shortcuts-card",name:"Home Pulse Shortcuts",description:"Large shortcut tiles to your other views, with live badges. The companion of Home Pulse Card.",preview:!0}));const tn=e=>e.split(".")[0],on=["state","last_changed"],nn=new Set(["unavailable","unknown"]),an=new Set(["off","unavailable","unknown","closed","locked","idle","standby","not_home","docked","disarmed"]),rn=new Set(["sensor","select","input_select","input_number","input_text","number","text","weather","sun","event","date","datetime","time","button","input_button","scene","script"]),sn=e=>!e||nn.has(e.state);function cn(e){return!(!e||an.has(e.state))&&!rn.has(tn(e.entity_id))}function ln(e){const{min:t,max:i,step:o}=e.attributes;if("number"!=typeof t||"number"!=typeof i||i<=t)return;const n="number"==typeof o&&o>0?o:1,a=Math.round((i-t)/n)+1;return a<2||a>6?void 0:Array.from({length:a},(e,i)=>String(Number((t+i*n).toFixed(6))))}const dn=e=>({list:ln,current:e=>e.state,service:`${e}.set_value`,field:"value",same:(e,t)=>null!=e&&""!==e&&Number(e)===Number(t),value:e=>Number.isNaN(Number(e))?e:Number(e)}),un={select:{list:e=>e.attributes.options,current:e=>e.state,service:"select.select_option",field:"option"},input_select:{list:e=>e.attributes.options,current:e=>e.state,service:"input_select.select_option",field:"option"},fan:{list:e=>e.attributes.preset_modes,current:e=>e.attributes.preset_mode,attribute:"preset_mode",service:"fan.set_preset_mode",field:"preset_mode"},climate:{list:e=>e.attributes.hvac_modes,current:e=>e.state,service:"climate.set_hvac_mode",field:"hvac_mode"},humidifier:{list:e=>e.attributes.available_modes,current:e=>e.attributes.mode,attribute:"mode",service:"humidifier.set_mode",field:"mode"},water_heater:{list:e=>e.attributes.operation_list,current:e=>e.state,service:"water_heater.set_operation_mode",field:"operation_mode"},media_player:{list:e=>e.attributes.source_list,current:e=>e.attributes.source,attribute:"source",service:"media_player.select_source",field:"source"},number:dn("number"),input_number:dn("input_number")},pn={list:e=>e.attributes.preset_modes,current:e=>e.attributes.preset_mode,attribute:"preset_mode",service:"climate.set_preset_mode",field:"preset_mode"};function hn(e,t){const i=un[tn(e.entity_id)];if(i)return"climate"===tn(e.entity_id)&&void 0!==t&&!(i.list(e)??[]).includes(t)&&(pn.list(e)??[]).includes(t)?pn:i}function mn(e){if(!e)return[];const t=hn(e)?.list(e);return Array.isArray(t)?t.filter(e=>"string"==typeof e):[]}function _n(e){const t=e.replace(/_/g," ").trim();return t.charAt(0).toUpperCase()+t.slice(1)}function gn(e,t,i){if(t&&e){const o=hn(t,i);try{const n=o?.attribute?e.formatEntityAttributeValue?.(t,o.attribute,i):e.formatEntityState?.(t,i);if(n)return n}catch{}}return _n(i)}const fn=[[/sleep|night|ύπνο|νύχτ|βράδ/i,"mdi:power-sleep"],[/^off$|κλειστ|σβηστ/i,"mdi:power"],[/turbo|boost|max|full|ενισχ|μέγιστ/i,"mdi:rocket-launch-outline"],[/auto|smart|αυτόματ/i,"mdi:fan-auto"],[/manual|favou?rite|custom|χειροκίνητ|αγαπημ/i,"mdi:hand-back-right-outline"],[/silent|quiet|σιγ|αθόρυβ/i,"mdi:volume-off"],[/^low$|^1$|χαμηλ/i,"mdi:fan-speed-1"],[/medium|middle|^mid$|^2$|μεσαί/i,"mdi:fan-speed-2"],[/^high$|^3$|υψηλ/i,"mdi:fan-speed-3"],[/eco|leaf|οικολ/i,"mdi:leaf"],[/heat_cool|heat-cool/i,"mdi:sun-snowflake-variant"],[/heat|warm|θέρμ|ζεστ/i,"mdi:fire"],[/cool|cold|ψύξ|δροσ/i,"mdi:snowflake"],[/dry|αφύγρ|ξηρ/i,"mdi:water-percent"],[/fan|ανεμ/i,"mdi:fan"],[/away|έξω|απουσ/i,"mdi:home-export-outline"],[/home|σπίτι/i,"mdi:home-outline"],[/comfort|άνεσ/i,"mdi:sofa-outline"],[/baby|child|παιδ|μωρ/i,"mdi:baby-face-outline"],[/pet|κατοικ/i,"mdi:paw"],[/tv|τηλεόρ/i,"mdi:television"],[/music|μουσικ/i,"mdi:music"]];function vn(e){for(const[t,i]of fn)if(t.test(e))return i;return"mdi:tune-variant"}const bn=e=>e>=2&&e<=6;function yn(e,t){if(t.action_entity)return"none"===t.action_entity?void 0:t.action_entity;const i=e.states[t.entity];if(i&&bn(mn(i).length))return t.entity;const o=e.entities[t.entity]?.device_id;if(!o)return;const n=Object.values(e.entities).filter(i=>{if(i.device_id!==o||i.entity_id===t.entity||i.hidden||"diagnostic"===i.entity_category)return!1;const n=tn(i.entity_id);return("select"===n||"input_select"===n)&&bn(mn(e.states[i.entity_id]).length)});if(1===n.length)return n[0].entity_id;const a=n.filter(e=>/mode|preset|λειτουργ/i.test(`${e.entity_id} ${e.name??""}`));return 1===a.length?a[0].entity_id:void 0}const wn={scene:"scene.turn_on",script:"script.turn_on",button:"button.press",input_button:"input_button.press"},xn=new Set(["light","switch","fan","input_boolean","automation","humidifier","siren","media_player","climate","remote","group"]),$n=e=>xn.has(tn(e));function kn(e,t,i){return An(e,t.actions,i,i??t.entity,"")}function An(e,t,i,o,n){if(Array.isArray(t))return t.map((t,i)=>Cn(e,t,o,`${n}${i}`));if(!i)return[];const a=mn(e.states[i]);return bn(a.length)?a.map((t,o)=>Cn(e,{option:t},i,`${n}${o}`)):[]}const Sn=(e,t=4)=>Math.min(6,Math.max(1,Math.round("number"!=typeof e||Number.isNaN(e)?t:e)));function Cn(e,t,i,o){const n=void 0!==t.option&&null!==t.option&&""!==t.option,a=n?String(t.option):void 0,r=t.entity??(n?i:void 0),s=r?e.states[r]:void 0;let c;c=t.tap_action?t.tap_action:r&&void 0!==a?function(e,t,i){const o=(t&&hn(t,i))??un[tn(e)]??un.select;return{action:"perform-action",perform_action:o.service,target:{entity_id:e},data:{[o.field]:o.value?o.value(i):i}}}(r,s,a):r?function(e){const t=wn[tn(e)];return t?{action:"perform-action",perform_action:t,target:{entity_id:e}}:$n(e)?{action:"toggle"}:{action:"more-info"}}(r):{action:"none"};const l=!!r&&(void 0!==a?function(e,t){if(!e||sn(e))return!1;const i=hn(e,t);return!!i&&(i.same?i.same(i.current(e),t):i.current(e)===t)}(s,a):!wn[tn(r)]&&cn(s)),d=void 0!==a?gn(e,s,a):s?String(s.attributes.friendly_name??r):"",u=void 0!==a?vn(a):s?.attributes.icon??(r?"":"mdi:gesture-tap-button");return{key:`${o}:${r??""}:${a??""}`,name:t.name??d,icon:t.icon??u,entity:r,option:a,color:t.color,tap_action:c,hold_action:t.hold_action??(r?{action:"more-info"}:void 0),double_tap_action:t.double_tap_action,active:l,disabled:!!r&&sn(s)}}function En(e){const t=e.state_content;return null==t?on:(Array.isArray(t)?t:[t]).filter(e=>"string"==typeof e&&""!==e)}const Mn=e=>/^[a-z_]+\.[a-z0-9_]+$/.test(e);function Nn(e,t){try{const i=e?.formatEntityState?.(t);if(i)return i}catch{}const i=t.attributes.unit_of_measurement;return i?`${t.state} ${i}`:_n(t.state)}function Tn(e,t){if(e<=0)return[];const i=Math.max(1,Math.floor(t)),o=Math.ceil(e/i),n=Math.floor(e/o),a=e%o;return Array.from({length:o},(e,t)=>n+(t<a?1:0))}function zn(e){return/^(#|rgb|hsl|var\()/i.test(e)?e:"primary"===e||"accent"===e?`var(--${e}-color)`:`var(--${e}-color, ${e})`}function Pn(e,t){if(t)return zn(t);const i=tn(e.entity_id);return`var(--state-${i}-${e.state.replace(/[^a-z0-9_]/gi,"_")}-color, var(--state-${i}-active-color, var(--state-active-color, var(--tpc-active))))`}function On(e){return Array.isArray(e.features)?e.features.filter(e=>!!e&&"object"==typeof e&&!Array.isArray(e)&&"string"==typeof e.type&&""!==e.type.trim()):[]}let Ln=0,Dn=!1;function jn(e){Ln=Date.now()+e,Dn||(Dn=!0,window.addEventListener("click",e=>{Date.now()>Ln||(Ln=0,e.preventDefault(),e.stopImmediatePropagation())},!0))}const In=fe(class extends ve{constructor(e){if(super(e),e.type!==ge)throw new Error("actionHandler must be used on an element")}update(e,[t]){const i=e.element;return i.__tpcOptions=t??{},function(e){if(e.__tpcBound)return;e.__tpcBound=!0;const t="BUTTON"===e.tagName,i=()=>e.__tpcOptions??{};let o,n,a=!1,r=!1,s=0,c=0;const l=t=>e.dispatchEvent(new CustomEvent("tpc-action",{detail:{action:t},bubbles:!1,composed:!1})),d=()=>{o&&window.clearTimeout(o),o=void 0},u=()=>{o&&(d(),r=!0)};e.addEventListener("pointerdown",e=>{i().disabled||0!==e.button||(a=!1,r=!1,s=e.clientX,c=e.clientY,d(),i().hasHold&&(o=window.setTimeout(()=>{a=!0,o=void 0,navigator.vibrate&&navigator.vibrate(30),l("hold")},500)))}),e.addEventListener("pointermove",e=>{o&&(Math.abs(e.clientX-s)>10||Math.abs(e.clientY-c)>10)&&u()}),e.addEventListener("pointercancel",()=>{u(),a&&jn(450)}),e.addEventListener("pointerleave",u),e.addEventListener("contextmenu",e=>{i().hasHold&&e.preventDefault()}),e.addEventListener("pointerup",e=>{0===e.button&&(d(),a&&jn(450))}),e.addEventListener("click",e=>{if(!i().disabled){if(0!==e.detail)return a||r?(a=!1,void(r=!1)):void(i().hasDoubleTap?n?(window.clearTimeout(n),n=void 0,l("double_tap")):n=window.setTimeout(()=>{n=void 0,l("tap")},250):l("tap"));l("tap")}}),e.addEventListener("keydown",e=>{t||i().disabled||"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),l("tap"))})}(i),Y}render(e){return Y}}),Rn={just_now:"just now",unavailable:"Unavailable",missing_entity:"Entity not found: {entity}",pick_entity:"Pick an entity in the editor",ed_entity:"Entity",ed_name:"Name",ed_icon:"Icon",ed_color:"Colour while on",ed_vertical:"Icon above the name",ed_state_content:"Line under the name",ed_info_entities:"Also show the state of",ed_features:"Features: sliders and controls under the tile (YAML, the same as the native tile card's features)",ed_content_state:"State",ed_content_last_changed:"Last changed",ed_content_last_updated:"Last updated",ed_tap_action:"Tap",ed_hold_action:"Hold",ed_double_tap_action:"Double tap",ed_icon_tap_action:"Tap on the icon",ed_section_tile:"Tile",ed_section_interactions:"Interactions",ed_section_actions:"Buttons",ed_action_entity:"Options from",ed_columns:"Buttons per row",ed_show_names:"Show names",ed_hide_actions_when_off:"Hide buttons while off",ed_option:"Option",ed_action_n:"Button {n}",ed_add_action:"Add button",ed_remove:"Remove",ed_move_up:"Up",ed_move_down:"Down",ed_auto_hint:"One button per option of {entity}. Add or customise to choose your own.",ed_auto_none:"Add buttons that set an option, run a scene or script, toggle an entity or do any action.",ed_customize:"Customise these buttons",ed_actions_hint:"A button with an option sets it on its entity (or on “Options from”). Without an option it toggles or runs its entity.",ed_section_rows:"More rows of buttons",ed_rows_hint:"Each row takes its buttons from its own entity: the mode on top, the fan level under it.",ed_row_n:"Row {n}",ed_add_row:"Add a row",ed_row_none:"Pick “Options from” for one button per option, or add buttons of your own."},Hn={en:Rn,el:{just_now:"μόλις τώρα",unavailable:"Μη διαθέσιμο",missing_entity:"Δεν βρέθηκε η οντότητα: {entity}",pick_entity:"Διάλεξε οντότητα στον επεξεργαστή",ed_entity:"Οντότητα",ed_name:"Όνομα",ed_icon:"Εικονίδιο",ed_color:"Χρώμα όταν είναι αναμμένο",ed_vertical:"Εικονίδιο πάνω από το όνομα",ed_state_content:"Γραμμή κάτω από το όνομα",ed_info_entities:"Δείξε και την κατάσταση των",ed_features:"Λειτουργίες: sliders και χειριστήρια κάτω από το πλακίδιο (YAML, ίδιο με τα features της κανονικής κάρτας tile)",ed_content_state:"Κατάσταση",ed_content_last_changed:"Τελευταία αλλαγή",ed_content_last_updated:"Τελευταία ενημέρωση",ed_tap_action:"Πάτημα",ed_hold_action:"Παρατεταμένο πάτημα",ed_double_tap_action:"Διπλό πάτημα",ed_icon_tap_action:"Πάτημα στο εικονίδιο",ed_section_tile:"Πλακίδιο",ed_section_interactions:"Αλληλεπιδράσεις",ed_section_actions:"Κουμπιά",ed_action_entity:"Επιλογές από",ed_columns:"Κουμπιά ανά σειρά",ed_show_names:"Εμφάνιση ονομάτων",ed_hide_actions_when_off:"Κρύψε τα κουμπιά όταν είναι σβηστό",ed_option:"Επιλογή",ed_action_n:"Κουμπί {n}",ed_add_action:"Προσθήκη κουμπιού",ed_remove:"Αφαίρεση",ed_move_up:"Πάνω",ed_move_down:"Κάτω",ed_auto_hint:"Ένα κουμπί για κάθε επιλογή του {entity}. Πρόσθεσε ή προσάρμοσε για να διαλέξεις τα δικά σου.",ed_auto_none:"Πρόσθεσε κουμπιά που αλλάζουν μια επιλογή, τρέχουν σκηνή ή script, ανάβουν/σβήνουν μια οντότητα ή κάνουν οποιαδήποτε ενέργεια.",ed_customize:"Προσάρμοσε αυτά τα κουμπιά",ed_actions_hint:"Ένα κουμπί με επιλογή την ορίζει στην οντότητά του (ή στο «Επιλογές από»). Χωρίς επιλογή ανάβει/σβήνει ή τρέχει την οντότητά του.",ed_section_rows:"Περισσότερες σειρές κουμπιών",ed_rows_hint:"Κάθε σειρά παίρνει τα κουμπιά της από τη δική της οντότητα: η λειτουργία πάνω, η ταχύτητα ανεμιστήρα από κάτω.",ed_row_n:"Σειρά {n}",ed_add_row:"Προσθήκη σειράς",ed_row_none:"Διάλεξε «Επιλογές από» για ένα κουμπί ανά επιλογή, ή πρόσθεσε δικά σου κουμπιά."},fr:{just_now:"à l'instant",unavailable:"Indisponible",missing_entity:"Entité introuvable : {entity}",pick_entity:"Choisissez une entité dans l'éditeur",ed_entity:"Entité",ed_name:"Nom",ed_icon:"Icône",ed_color:"Couleur quand allumé",ed_vertical:"Icône au-dessus du nom",ed_state_content:"Ligne sous le nom",ed_info_entities:"Afficher aussi l'état de",ed_features:"Fonctions : curseurs et commandes sous la tuile (YAML, comme les « features » de la carte tuile native)",ed_content_state:"État",ed_content_last_changed:"Dernier changement",ed_content_last_updated:"Dernière mise à jour",ed_tap_action:"Toucher",ed_hold_action:"Appui long",ed_double_tap_action:"Double toucher",ed_icon_tap_action:"Toucher l'icône",ed_section_tile:"Tuile",ed_section_interactions:"Interactions",ed_section_actions:"Boutons",ed_action_entity:"Options de",ed_columns:"Boutons par rangée",ed_show_names:"Afficher les noms",ed_hide_actions_when_off:"Masquer les boutons quand éteint",ed_option:"Option",ed_action_n:"Bouton {n}",ed_add_action:"Ajouter un bouton",ed_remove:"Retirer",ed_move_up:"Monter",ed_move_down:"Descendre",ed_auto_hint:"Un bouton par option de {entity}. Ajoutez ou personnalisez pour choisir les vôtres.",ed_auto_none:"Ajoutez des boutons qui règlent une option, lancent une scène ou un script, basculent une entité ou font n'importe quelle action.",ed_customize:"Personnaliser ces boutons",ed_actions_hint:"Un bouton avec une option la règle sur son entité (ou sur « Options de »). Sans option, il bascule ou lance son entité.",ed_section_rows:"Autres rangées de boutons",ed_rows_hint:"Chaque rangée prend ses boutons de sa propre entité : le mode en haut, la vitesse du ventilateur en dessous.",ed_row_n:"Rangée {n}",ed_add_row:"Ajouter une rangée",ed_row_none:"Choisissez « Options de » pour un bouton par option, ou ajoutez vos propres boutons."}};function qn(e,t,i={}){const o=function(e){return(e?.locale?.language||e?.language||"en").split("-")[0]}(e);let n=Hn[o]?.[t]??Rn[t]??t;for(const[e,t]of Object.entries(i))n=n.replace(`{${e}}`,String(t));return n}const Un=r`
  :host {
    /* Every variable reads the shared Pulse token first (set by the Pulse theme), then Home Assistant's
       own variable, then a plain literal. Without the Pulse theme the card follows HA's theme. */
    --tpc-accent: var(--pulse-accent, var(--primary-color));
    --tpc-active: var(--pulse-active, var(--amber-color, #ffc107));
    --tpc-neutral-bg: var(--pulse-surface-neutral, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
    --tpc-neutral-bg-hover: var(--pulse-surface-neutral-hover, color-mix(in srgb, var(--primary-text-color) 9%, transparent));
    --tpc-neutral-strong: var(--pulse-surface-neutral-strong, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
    --tpc-radius: var(--pulse-radius, var(--ha-card-border-radius, 12px));
    --tpc-control-radius: var(--pulse-control-radius, var(--ha-card-features-border-radius, var(--feature-border-radius, 12px)));
    --tpc-gap: var(--pulse-gap, 12px);
    --tpc-pad: var(--pulse-pad, 12px);
    --tpc-motion-fast: var(--pulse-motion-fast, 120ms);
    --tpc-motion-normal: var(--pulse-motion-normal, 200ms);
    --tpc-motion-slow: var(--pulse-motion-slow, 250ms);
    --tpc-ease: var(--pulse-ease, ease);
    display: block;
    height: 100%;
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: calc(var(--tpc-gap) - 2px);
    padding: var(--tpc-pad);
    overflow: hidden;
  }

  button {
    font: inherit;
    -webkit-tap-highlight-color: transparent;
  }

  /* ---- The tile ---- */
  .tile {
    --c: var(--secondary-text-color);
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    padding: 6px;
    margin: -6px;
    border-radius: var(--tpc-control-radius);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    outline: none;
    transition: background-color var(--tpc-motion-normal) var(--tpc-ease);
  }
  .tile:hover {
    background: var(--tpc-neutral-bg);
  }
  .tile:focus-visible {
    box-shadow: inset 0 0 0 2px var(--tpc-accent);
  }
  .tile.vertical {
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    padding: 10px 6px 6px;
    text-align: center;
  }

  .icon {
    flex: none;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    border-radius: var(--tile-icon-border-radius, 50%);
    color: var(--c);
    background: var(--tpc-neutral-bg);
    cursor: pointer;
    transition: background-color var(--tpc-motion-slow) var(--tpc-ease), color var(--tpc-motion-slow) var(--tpc-ease),
      transform var(--tpc-motion-fast) var(--tpc-ease);
    --mdc-icon-size: 22px;
  }
  .vertical .icon {
    width: 42px;
    height: 42px;
    --mdc-icon-size: 24px;
  }
  .icon:hover {
    background: var(--tpc-neutral-bg-hover);
  }
  .icon:active {
    transform: scale(0.94);
  }
  .icon:focus-visible {
    outline: 2px solid var(--tpc-accent);
    outline-offset: 2px;
  }
  /* On: the entity's colour on the icon and, softly, behind it (like the native tile). */
  .tile.on .icon {
    background: color-mix(in srgb, var(--c) 18%, transparent);
  }
  .tile.on .icon:hover {
    background: color-mix(in srgb, var(--c) 26%, transparent);
  }
  .tile.unavailable .icon {
    opacity: 0.5;
  }

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .vertical .text {
    flex: none;
    width: 100%;
    align-items: center;
  }
  .name {
    max-width: 100%;
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    letter-spacing: 0.1px;
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .secondary {
    max-width: 100%;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  /* ---- The buttons ---- */
  /* ---- Home Assistant's own tile features (a slider, fan speed), drawn by HA ---- */
  .features {
    display: block;
    min-width: 0;
  }

  .actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .row {
    display: flex;
    gap: 8px;
  }
  .act {
    --c: var(--tpc-accent);
    flex: 1 1 0;
    min-width: 0;
    height: 48px;
    padding: 0 6px;
    box-sizing: border-box;
    border: none;
    border-radius: var(--tpc-control-radius);
    background: var(--tpc-neutral-bg);
    color: var(--secondary-text-color);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    /* Each button decides by its own width whether the name fits beside the icon. */
    container-type: inline-size;
    transition: background-color var(--tpc-motion-slow) var(--tpc-ease), color var(--tpc-motion-slow) var(--tpc-ease),
      transform var(--tpc-motion-fast) var(--tpc-ease);
    --mdc-icon-size: 20px;
  }
  .act.icon-only {
    height: 44px;
  }
  .act:hover:not(.disabled) {
    background: var(--tpc-neutral-bg-hover);
  }
  .act:active:not(.disabled) {
    transform: scale(0.97);
  }
  .act:focus-visible {
    outline: 2px solid var(--tpc-accent);
    outline-offset: -2px;
  }
  /* Lit (the current mode, or its entity is on): a stronger neutral fill and the text colour; the colour
     stays on the icon. Never a tinted fill, the family rule. */
  .act.active,
  .act.active:hover {
    color: var(--primary-text-color);
    background: var(--tpc-neutral-strong);
  }
  .act.active ha-icon,
  .act.active ha-state-icon {
    color: var(--c);
  }
  .act.disabled {
    opacity: 0.4;
    cursor: default;
  }
  /* A tap on its way: the icon breathes until the entity answers (at most a few seconds). */
  .act.pending ha-icon,
  .act.pending ha-state-icon {
    animation: tpc-breathe 900ms var(--tpc-ease) infinite alternate;
  }
  @keyframes tpc-breathe {
    from {
      opacity: 1;
    }
    to {
      opacity: 0.35;
    }
  }

  .act-in {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-width: 0;
  }
  .act-name {
    max-width: 100%;
    font-size: 11px;
    line-height: 14px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Wide enough: icon beside the name, like the buttons of a native tile's features. */
  @container (min-width: 96px) {
    .act-in {
      flex-direction: row;
      gap: 8px;
    }
    .act-name {
      font-size: 13px;
      line-height: 18px;
    }
  }

  .warning {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px;
    font-size: 14px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 20px;
  }
  .warning ha-icon {
    color: var(--warning-color, #ffa600);
  }

  @media (prefers-reduced-motion: reduce) {
    .tile,
    .icon,
    .act {
      transition: none;
    }
    .act.pending ha-icon,
    .act.pending ha-state-icon {
      animation: none;
      opacity: 0.6;
    }
  }
`,Fn={vertical:!0,columns:4,show_names:!0,hide_actions_when_off:!1},Wn=["select","input_select","fan","climate","humidifier","water_heater","media_player","number","input_number"],Bn=-1,Yn=["state","last_changed","last_updated"],Gn=e=>/^[a-z_]+\.[a-z0-9_]+$/.test(e);function Vn(e){const t={};for(const[i,o]of Object.entries(e))null!=o&&""!==o&&(Array.isArray(o)&&0===o.length||(t[i]=o));return t}const Xn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);class Kn extends le{constructor(){super(...arguments),this._open=new Set,this._ready=!1,this._t=(e,t)=>qn(this.hass,e,t),this._label=e=>{const t=`ed_${e.name}`,i=this._t(t);return i===t?e.name:i}}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form")||!customElements.get("ha-selector"))try{const e=await(window.loadCardHelpers?.()),t=await(e?.createCardElement({type:"entities",entities:[]}));await(t?.constructor?.getConfigElement?.())}catch{}}().then(()=>this._ready=!0)}setConfig(e){this._config=e}_actionEntity(){if(this.hass&&this._config?.entity)return yn(this.hass,this._config)}_mainSchema(){const e=this._t,t=this._config?.entity?this.hass?.states[this._config.entity]:void 0,i=t?Object.keys(t.attributes).filter(e=>!["friendly_name","icon","entity_picture","supported_features"].includes(e)):[],o=[...Yn.map(t=>({value:t,label:e(`ed_content_${t}`)})),...i.map(e=>({value:e,label:t&&this.hass?.formatEntityAttributeName?.(t,e)||e}))];return[{name:"entity",required:!0,selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{type:"expandable",name:"",title:e("ed_section_tile"),icon:"mdi:card-outline",flatten:!0,schema:[{type:"grid",name:"",schema:[{name:"vertical",selector:{boolean:{}}},{name:"color",selector:{ui_color:{}}}]},{name:"state_content",selector:{select:{multiple:!0,reorder:!0,mode:"list",options:o}}},{name:"info_entities",selector:{entity:{multiple:!0}}},{name:"features",selector:{object:{}}}]},{type:"expandable",name:"",title:e("ed_section_interactions"),icon:"mdi:gesture-tap",flatten:!0,schema:[{name:"tap_action",selector:{ui_action:{}}},{name:"icon_tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}]},{type:"expandable",name:"",title:e("ed_section_actions"),icon:"mdi:gesture-tap-button",flatten:!0,schema:[{name:"action_entity",selector:{entity:{filter:Wn.map(e=>({domain:e}))}}},{type:"grid",name:"",schema:[{name:"columns",selector:{number:{min:1,max:6,mode:"slider"}}},{name:"show_names",selector:{boolean:{}}}]},{name:"hide_actions_when_off",selector:{boolean:{}}}]}]}_rowSchema(){return[{name:"action_entity",selector:{entity:{filter:Wn.map(e=>({domain:e}))}}},{name:"columns",selector:{number:{min:1,max:6,mode:"slider"}}}]}_buttonRows(){return[...this._config?.button_rows??[]]}_rowTarget(e){return(e===Bn?void 0:this._config?.button_rows?.[e]?.action_entity)||this._actionEntity()||this._config?.entity}_actionSchema(e,t){const i=e.entity??this._rowTarget(t),o=mn(i?this.hass?.states[i]:void 0).map(e=>({value:e,label:e}));return[{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"option",selector:{select:{mode:"dropdown",custom_value:!0,options:o}}},{name:"color",selector:{ui_color:{}}}]},{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}]}_formData(){const e=this._config,t=void 0===e.state_content?on:En(e);return{...Fn,...e,state_content:t.filter(e=>!Gn(e)),info_entities:t.filter(Gn)}}_mainChanged(e){e.stopPropagation();const t={...e.detail.value},i=[...t.state_content??[],...t.info_entities??[]];delete t.info_entities,t.state_content=Xn(i,on)?void 0:i;for(const[e,i]of Object.entries(Fn))Xn(t[e],i)&&delete t[e];const o=Vn({...t,actions:void 0,button_rows:void 0});Array.isArray(t.state_content)&&!t.state_content.length&&(o.state_content=[]),this._config?.actions&&(o.actions=this._config.actions),this._config?.button_rows?.length&&(o.button_rows=this._config.button_rows),this._commit(o)}_autoActions(e){const t=e===Bn?this._actionEntity():this._config?.button_rows?.[e]?.action_entity;return t&&this.hass?mn(this.hass.states[t]).map(e=>({option:e,icon:vn(e)})):[]}_rowActions(e){return e===Bn?this._config?.actions:this._config?.button_rows?.[e]?.actions}_items(e){return[...this._rowActions(e)??[]]}_setItems(e,t){if(e===Bn)return void this._commit({...this._config,actions:t});const i=this._buttonRows();i[e]={...i[e],actions:t},this._commit({...this._config,button_rows:i})}_itemChanged(e,t,i){i.stopPropagation();const o=this._items(e);o[t]=Vn({...i.detail.value}),this._setItems(e,o)}_customize(e){this._open=new Set,this._setItems(e,this._autoActions(e))}_addItem(e){const t=this._rowActions(e)?this._items(e):this._autoActions(e);t.push({}),this._open=new Set([...this._open,`${e}:${t.length-1}`]),this._setItems(e,t)}_removeItem(e,t){const i=this._items(e);i.splice(t,1),this._open=new Set([...this._open].filter(e=>e.startsWith("row:"))),this._setItems(e,i)}_moveItem(e,t,i){const o=this._items(e),n=t+i;n<0||n>=o.length||([o[t],o[n]]=[o[n],o[t]],this._open=new Set([...this._open].filter(e=>e.startsWith("row:"))),this._setItems(e,o))}_toggleOpen(e){const t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}_addRow(){const e=this._buttonRows();e.push({}),this._open=new Set([...this._open,"row:"+(e.length-1)]),this._commit({...this._config,button_rows:e})}_removeRow(e){const t=this._buttonRows();t.splice(e,1),this._open=new Set,this._commit(Vn({...this._config,button_rows:t}))}_moveRow(e,t){const i=this._buttonRows(),o=e+t;o<0||o>=i.length||([i[e],i[o]]=[i[o],i[e]],this._open=new Set,this._commit({...this._config,button_rows:i}))}_rowChanged(e,t){t.stopPropagation();const i=this._buttonRows(),o={...t.detail.value};Xn(o.columns,this._config?.columns??4)&&delete o.columns;const n=o.action_entity!==i[e]?.action_entity?void 0:i[e]?.actions;i[e]=Vn({...o,actions:n}),this._commit({...this._config,button_rows:i})}_commit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){return this.hass&&this._config&&this._ready?W`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${this._mainSchema()}
        .computeLabel=${this._label}
        @value-changed=${this._mainChanged}
      ></ha-form>
      <div class="section">
        <div class="section-title"><ha-icon icon="mdi:gesture-tap-button"></ha-icon>${this._t("ed_section_actions")}</div>
        ${this._renderActionList(Bn)}
      </div>
      ${this._renderRows()}
    `:G}_entityName(e){return e?String(this.hass.states[e]?.attributes.friendly_name??e):""}_renderActionList(e){const t=this._rowActions(e),i=e===Bn?this._actionEntity():this._config.button_rows?.[e]?.action_entity,o=t?0:this._autoActions(e).length;return W`
      ${t?W`<p class="hint">${this._t("ed_actions_hint")}</p>`:o?W`<p class="hint">${this._t("ed_auto_hint",{entity:this._entityName(i)})}</p>
            <button class="add" @click=${()=>this._customize(e)}>
              <ha-icon icon="mdi:pencil-outline"></ha-icon>${this._t("ed_customize")}
            </button>`:W`<p class="hint">${this._t(e===Bn?"ed_auto_none":"ed_row_none")}</p>`}
      ${(t??[]).map((i,o)=>this._renderItem(i,e,o,t.length))}
      <button class="add" @click=${()=>this._addItem(e)}>
        <ha-icon icon="mdi:plus"></ha-icon>${this._t("ed_add_action")}
      </button>
    `}_renderRows(){const e=this._config.button_rows??[];return W`
      <div class="section">
        <div class="section-title"><ha-icon icon="mdi:table-row-plus-after"></ha-icon>${this._t("ed_section_rows")}</div>
        <p class="hint">${this._t("ed_rows_hint")}</p>
        ${e.map((t,i)=>{const o=`row:${i}`,n=this._open.has(o),a=t.action_entity?this._entityName(t.action_entity):this._t("ed_row_n",{n:i+2});return W`
            <div class="item">
              ${this._itemHead(o,n,a,void 0,i,e.length,e=>this._moveRow(i,e),()=>this._removeRow(i))}
              ${n?W`<div class="item-body rows">
                    <ha-form
                      .hass=${this.hass}
                      .data=${{columns:this._config.columns??4,...t}}
                      .schema=${this._rowSchema()}
                      .computeLabel=${this._label}
                      @value-changed=${e=>this._rowChanged(i,e)}
                    ></ha-form>
                    ${this._renderActionList(i)}
                  </div>`:G}
            </div>
          `})}
        <button class="add" @click=${this._addRow}>
          <ha-icon icon="mdi:plus"></ha-icon>${this._t("ed_add_row")}
        </button>
      </div>
    `}_itemTitle(e,t,i){if(e.name)return e.name;if(void 0!==e.option){const i=e.entity??this._rowTarget(t)??this._config.entity;return gn(this.hass,this.hass.states[i],String(e.option))}return e.entity?this._entityName(e.entity):this._t("ed_action_n",{n:i+1})}_itemHead(e,t,i,o,n,a,r,s){return W`
      <div class="item-head">
        <button class="head-main" @click=${()=>this._toggleOpen(e)} aria-expanded=${String(t)}>
          <ha-icon .icon=${t?"mdi:chevron-down":"mdi:chevron-right"}></ha-icon>
          ${o?W`<ha-icon class="sc-icon" .icon=${o}></ha-icon>`:G}
          <span>${i}</span>
        </button>
        <button class="icon-btn" title=${this._t("ed_move_up")} ?disabled=${0===n} @click=${()=>r(-1)}>
          <ha-icon icon="mdi:arrow-up"></ha-icon>
        </button>
        <button class="icon-btn" title=${this._t("ed_move_down")} ?disabled=${n===a-1} @click=${()=>r(1)}>
          <ha-icon icon="mdi:arrow-down"></ha-icon>
        </button>
        <button class="icon-btn danger" title=${this._t("ed_remove")} @click=${s}>
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>
      </div>
    `}_renderItem(e,t,i,o){const n=`${t}:${i}`,a=this._open.has(n);return W`
      <div class="item">
        ${this._itemHead(n,a,this._itemTitle(e,t,i),e.icon,i,o,e=>this._moveItem(t,i,e),()=>this._removeItem(t,i))}
        ${a?W`
              <div class="item-body">
                <ha-form
                  .hass=${this.hass}
                  .data=${e}
                  .schema=${this._actionSchema(e,t)}
                  .computeLabel=${this._label}
                  @value-changed=${e=>this._itemChanged(t,i,e)}
                ></ha-form>
              </div>
            `:G}
      </div>
    `}}Kn.styles=r`
    :host { display: block; }
    .section { margin-top: 24px; display: flex; flex-direction: column; gap: 8px; }
    .section-title {
      display: flex; align-items: center; gap: 8px;
      font-weight: 500; font-size: 15px; color: var(--primary-text-color);
      --mdc-icon-size: 20px;
    }
    .section-title ha-icon { color: var(--secondary-text-color); }
    .item { border: 1px solid var(--divider-color); border-radius: 12px; overflow: hidden; }
    .item-head { display: flex; align-items: center; gap: 2px; padding: 4px; }
    button {
      font: inherit; color: var(--primary-text-color); background: none; border: none; cursor: pointer;
      border-radius: 8px; --mdc-icon-size: 20px;
    }
    button:hover:not([disabled]) { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
    button[disabled] { opacity: 0.35; cursor: default; }
    .head-main { flex: 1; display: flex; align-items: center; gap: 6px; padding: 8px; text-align: left; min-width: 0; }
    .head-main span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sc-icon { color: var(--secondary-text-color); }
    .icon-btn { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; }
    .icon-btn.danger ha-icon { color: var(--error-color, #db4437); }
    .item-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color); }
    .item-body.rows { display: flex; flex-direction: column; gap: 8px; }
    .hint { margin: 0; font-size: 13px; color: var(--secondary-text-color); }
    .add {
      display: flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px; border: 1px dashed var(--divider-color); border-radius: 12px; color: var(--primary-color);
      font-weight: 500;
    }
  `,e([he({attribute:!1})],Kn.prototype,"hass",void 0),e([me()],Kn.prototype,"_config",void 0),e([me()],Kn.prototype,"_open",void 0),e([me()],Kn.prototype,"_ready",void 0),customElements.get("tile-pulse-card-editor")||customElements.define("tile-pulse-card-editor",Kn);const Jn=["fan","climate","humidifier","media_player","light","switch"];let Zn;class Qn extends le{constructor(){super(...arguments),this._deps=[],this._watched=new Set,this._pending=new Map,this._featuresReady=!!customElements.get("hui-card-features"),this._featuresRequested=!1,this._t=(e,t)=>qn(this.hass,e,t)}static getConfigElement(){return document.createElement("tile-pulse-card-editor")}static getStubConfig(e){const t=Object.keys(e?.states??{});for(const i of Jn){const o=t.find(t=>t.startsWith(`${i}.`)&&!e?.entities?.[t]?.hidden);if(o)return{entity:o}}return{entity:t[0]??""}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(!e.entity||"string"!=typeof e.entity)throw new Error("`entity` is required");if(void 0!==e.actions&&!Array.isArray(e.actions))throw new Error("`actions` must be a list");for(const t of e.actions??[])if(!t||"object"!=typeof t)throw new Error("Every item in `actions` must be an object");if(void 0!==e.button_rows&&!Array.isArray(e.button_rows))throw new Error("`button_rows` must be a list");for(const t of e.button_rows??[]){if(!t||"object"!=typeof t)throw new Error("Every item in `button_rows` must be an object");if(void 0!==t.actions&&!Array.isArray(t.actions))throw new Error("`actions` in `button_rows` must be a list")}if(void 0!==e.state_content&&"string"!=typeof e.state_content&&!Array.isArray(e.state_content))throw new Error("`state_content` must be a text or a list");if(void 0!==e.features&&!Array.isArray(e.features))throw new Error("`features` must be a list");this._config={...e},this._deps=[],this._clearPending()}getCardSize(){const e=this._config?On(this._config).length:0,t=this._config?.actions?.length??3,i=(this._config?.button_rows??[]).reduce((e,t)=>e+Math.max(1,Math.ceil((t?.actions?.length??3)/6)),0);return 2+e+(t?Tn(t,Sn(this._config?.columns)).length:0)+i}getGridOptions(){return{columns:6,min_columns:3,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._ticker=window.setInterval(()=>{En(this._config??{}).some(e=>e.startsWith("last"))&&this.requestUpdate()},6e4)}disconnectedCallback(){super.disconnectedCallback(),this._ticker&&window.clearInterval(this._ticker),this._clearPending()}shouldUpdate(e){if(!this._config)return!1;if(!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),i=this.hass;if(!t||!i)return!0;if(t.entities!==i.entities||t.locale!==i.locale||t.language!==i.language||t.themes!==i.themes)return!0;for(const e of this._watched)if(t.states[e]!==i.states[e])return!0;return!1}willUpdate(){const e=this.hass,t=this._config;if(!e||!t)return;const i=[e.entities,t,mn(e.states[t.entity]).length];i.some((e,t)=>e!==this._deps[t])&&(this._deps=i,this._actionEntity=yn(e,t),this._watched=function(e,t){const i=new Set;e.entity&&i.add(e.entity),t&&i.add(t);for(const t of e.actions??[])t?.entity&&i.add(t.entity);for(const t of e.button_rows??[]){t?.action_entity&&i.add(t.action_entity);for(const e of t?.actions??[])e?.entity&&i.add(e.entity)}for(const t of En(e))Mn(t)&&i.add(t);return i}(t,this._actionEntity)),this._featuresReady||this._featuresRequested||!On(t).length||(this._featuresRequested=!0,function(e){if(customElements.get("hui-card-features"))return Promise.resolve(!0);Zn??=(async()=>{try{const t=await(window.loadCardHelpers?.());if(!t)return!1;t.createCardElement({type:"tile",entity:e}),await Promise.race([customElements.whenDefined("hui-card-features"),new Promise(e=>window.setTimeout(e,5e3))])}catch{}return!!customElements.get("hui-card-features")})();const t=Zn;return t.then(e=>{e||Zn!==t||(Zn=void 0)}),t}(t.entity).then(e=>{this._featuresReady=e,e||(this._featuresRequested=!1)}));for(const[t,i]of this._pending)e.states[i.entity]!==i.snapshot&&(window.clearTimeout(i.timer),this._pending.delete(t))}render(){const e=this.hass,t=this._config;if(!e||!t)return G;const i=e.states[t.entity];if(!i)return W`<ha-card
        ><div class="warning"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._t("missing_entity",{entity:t.entity})}</div></ha-card
      >`;const o=!(t.hide_actions_when_off&&function(e){return!(e&&!nn.has(e.state))||!rn.has(tn(e.entity_id))&&an.has(e.state)}(i)),n=o?this._rows():[];return W`<ha-card>${this._renderTile(i)}${this._renderFeatures(i)}${n.length?this._renderActions(n):G}</ha-card>`}_renderTile(e){const t=this.hass,i=this._config,o=cn(e),n=i.name??String(e.attributes.friendly_name??e.entity_id),a=function(e,t,i){if(!t)return[];if(sn(t))return[{kind:"text",value:Nn(e,t)}];const o=[];for(const n of i)if("state"===n)o.push({kind:"text",value:Nn(e,t)});else if("last_changed"===n||"last-changed"===n)o.push({kind:"time",value:t.last_changed});else if("last_updated"===n||"last-updated"===n)o.push({kind:"time",value:t.last_updated});else if(Mn(n)){const t=e.states[n];t&&!sn(t)&&o.push({kind:"text",value:Nn(e,t)})}else if(void 0!==t.attributes[n]&&null!==t.attributes[n]){const i=t.attributes[n],a=e.formatEntityAttributeValue?.(t,n,i)??String(i);o.push({kind:"text",value:a})}return o.filter(e=>""!==e.value)}(t,e,En(i)).map(e=>"time"===e.kind?function(e,t,i=Date.now()){const o=Date.parse(t);if(Number.isNaN(o))return"";const n=Math.round((o-i)/1e3);if(Math.abs(n)<45)return qn(e,"just_now");const a=new Intl.RelativeTimeFormat(e?.locale?.language||e?.language||"en",{numeric:"auto"}),r=[["day",86400],["hour",3600],["minute",60]];for(const[e,t]of r)if(Math.abs(n)>=t)return a.format(Math.round(n/t),e);return a.format(Math.round(n/60),"minute")}(t,e.value):e.value).filter(Boolean).join(" · "),r=!1!==i.vertical,s=i.icon_tap_action??(c=i.entity,$n(c)?{action:"toggle"}:{action:"more-info"});var c;return W`
      <div
        class=${be({tile:!0,vertical:r,on:o,unavailable:sn(e)})}
        style=${ke({"--c":o?Pn(e,i.color):"var(--secondary-text-color)"})}
        role="button"
        tabindex="0"
        aria-label=${a?`${n}, ${a}`:n}
        ${In({hasHold:!0,hasDoubleTap:!!i.double_tap_action})}
        @tpc-action=${e=>this._fire({entity:i.entity,tap_action:i.tap_action??{action:"more-info"},hold_action:i.hold_action??{action:"more-info"},double_tap_action:i.double_tap_action},e.detail.action)}
      >
        <button
          class="icon"
          aria-label=${n}
          ${In({})}
          @pointerdown=${ea}
          @pointerup=${ea}
          @keydown=${ea}
          @click=${ea}
          @tpc-action=${()=>this._fire({entity:i.entity,tap_action:s},"tap")}
        >
          ${i.icon?W`<ha-icon .icon=${i.icon}></ha-icon>`:W`<ha-state-icon .hass=${t} .stateObj=${e}></ha-state-icon>`}
        </button>
        <div class="text">
          <span class="name">${n}</span>
          ${a?W`<span class="secondary">${a}</span>`:G}
        </div>
      </div>
    `}_renderFeatures(e){const t=this._config,i=On(t);return i.length&&this._featuresReady?(this._featureContext?.entity_id!==t.entity&&(this._featureContext={entity_id:t.entity}),W`<hui-card-features
      class="features"
      .hass=${this.hass}
      .context=${this._featureContext}
      .features=${i}
      .color=${cn(e)?Pn(e,t.color):void 0}
    ></hui-card-features>`):G}_rows(){const e=new Map;for(const t of this._pending.values())void 0!==t.option&&e.set(t.entity,t.option);return function(e,t,i){const o=Sn(t.columns),n=[{actions:kn(e,t,i),columns:o}];return(t.button_rows??[]).forEach((a,r)=>{if(!a||"object"!=typeof a)return;const s=a.action_entity||i||t.entity;n.push({actions:An(e,a.actions,a.action_entity||void 0,s,`r${r+1}/`),columns:Sn(a.columns,o)})}),n.filter(e=>e.actions.length)}(this.hass,this._config,this._actionEntity).map(t=>{return{...t,actions:(i=t.actions,o=e,o.size?i.map(e=>e.entity&&void 0!==e.option&&o.has(e.entity)?{...e,active:o.get(e.entity)===e.option}:e):i)};var i,o})}_renderActions(e){const t=!1!==this._config.show_names;return W`
      <div class="actions">
        ${e.map(({actions:e,columns:i})=>{let o=0;return Tn(e.length,i).map(i=>{const n=e.slice(o,o+=i);return W`<div class="row">${n.map(e=>this._renderAction(e,t))}</div>`})})}
      </div>
    `}_renderAction(e,t){const i=this.hass,o=e.entity?i.states[e.entity]:void 0,n=t&&!!e.name;return W`
      <button
        class=${be({act:!0,active:e.active,disabled:e.disabled,pending:this._pending.has(e.key),"icon-only":!n})}
        style=${ke(e.color?{"--c":zn(e.color)}:{})}
        title=${e.name}
        aria-label=${e.name}
        aria-pressed=${e.active?"true":"false"}
        aria-disabled=${e.disabled?"true":"false"}
        ${In({hasHold:!!e.hold_action,hasDoubleTap:!!e.double_tap_action,disabled:e.disabled})}
        @tpc-action=${t=>this._actionTapped(e,t.detail.action)}
      >
        <span class="act-in">
          ${e.icon||!o?W`<ha-icon .icon=${e.icon||"mdi:gesture-tap-button"}></ha-icon>`:W`<ha-state-icon .hass=${i} .stateObj=${o}></ha-state-icon>`}
          ${n?W`<span class="act-name">${e.name}</span>`:G}
        </span>
      </button>
    `}_actionTapped(e,t){if(e.disabled)return;const i=this._fire({entity:e.entity,tap_action:e.tap_action,hold_action:e.hold_action,double_tap_action:e.double_tap_action},t),o="toggle"===e.tap_action.action||void 0!==e.option&&"perform-action"===e.tap_action.action;i&&"tap"===t&&e.entity&&o&&!e.active&&this._setPending(e)}_setPending(e){const t=e.entity;for(const[e,i]of this._pending)i.entity===t&&(window.clearTimeout(i.timer),this._pending.delete(e));const i=window.setTimeout(()=>{this._pending.delete(e.key),this.requestUpdate()},8e3);this._pending.set(e.key,{entity:t,option:e.option,snapshot:this.hass?.states[t],timer:i}),this.requestUpdate()}_clearPending(){for(const e of this._pending.values())window.clearTimeout(e.timer);this._pending.clear()}_fire(e,t){const i=e[`${t}_action`];return!(!i||"none"===i.action)&&(this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:e,action:t}})),!0)}}function ea(e){e.stopPropagation()}Qn.styles=Un,e([he({attribute:!1})],Qn.prototype,"hass",void 0),e([me()],Qn.prototype,"_config",void 0),e([me()],Qn.prototype,"_featuresReady",void 0),customElements.get("tile-pulse-card")||(customElements.define("tile-pulse-card",Qn),window.customCards=window.customCards||[],window.customCards.push({type:"tile-pulse-card",name:"Tile Pulse Card",description:"A tile for one entity with a row of buttons under it: its modes, a select on the same device, scenes or any action, with the current one lit.",preview:!0}));const ta="scene",ia="scene_pulse_undo",oa=`${ta}.${ia}`,na=e=>void 0===e?[]:Array.isArray(e)?e:[e],aa=e=>e.startsWith(`${ta}.`),ra=e=>e.split(".")[0],sa=e=>e.startsWith(`${ta}.scene_pulse_`);function ca(e,t){const i=e.states[t];return String(e.entities[t]?.name||i?.attributes.friendly_name||t.split(".")[1]?.replace(/_/g," ")||t)}const la=e=>(t,i)=>ca(e,t).localeCompare(ca(e,i),void 0,{sensitivity:"base",numeric:!0});const da=e=>!e||"unavailable"===e.state;function ua(e){if(e)return Number.isNaN(Date.parse(e.state))?void 0:e.state}const pa=e=>Array.isArray(e?.attributes.entity_id)?e.attributes.entity_id:[],ha={brightness:5,color_temp_kelvin:150,current_position:3,current_tilt_position:3,percentage:3,temperature:.1,target_temp_low:.1,target_temp_high:.1,volume_level:.03},ma=["preset_mode","hvac_mode","fan_mode","swing_mode","option","source"];function _a(e,t,i){if(!i||"unavailable"===i.state||"unknown"===i.state)return!1;const o=ra(e);if(void 0!==t.state&&!function(e,t,i){return t===i||"cover"===e&&("open"===t&&"opening"===i||"closed"===t&&"closing"===i)}(o,String(t.state),i.state))return!1;if("off"===t.state||"off"===i.state)return!0;for(const[e,o]of Object.entries(ha)){const n=t[e];if("number"!=typeof n)continue;if("color_temp_kelvin"===e&&void 0!==t.color_mode&&"color_temp"!==t.color_mode)continue;const a=i.attributes[e];if("number"!=typeof a||Math.abs(a-n)>o)return!1}for(const e of ma){const o=t[e];if("string"==typeof o&&i.attributes[e]!==o)return!1}return!0}function ga(e,t){const i=Object.entries(t.entities??{});return!!i.length&&i.every(([t,i])=>_a(t,i??{},e.states[t]))}const fa=new Set(["light","cover","fan","climate","media_player"]);function va(e,t,i=15e3){const o=Date.parse(t.state);if(Number.isNaN(o))return!1;const n=pa(t);return!!n.length&&n.every(t=>{const n=e.states[t];if(!n||"unavailable"===n.state)return!1;const a=Date.parse(fa.has(ra(t))?n.last_updated:n.last_changed);return Number.isNaN(a)||a<=o+i})}const ba=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[\s_-]+/g,"");const ya=e=>1e3*Math.max(0,Number(e.transition??0));const wa=new Set(["light","switch","fan","cover","climate","media_player"]);function xa(e,t){const i=e.entities[t];return i?.area_id??(i?.device_id?e.devices?.[i.device_id]?.area_id??void 0:void 0)}const $a=new Set(["friendly_name","icon","entity_picture","supported_features","supported_color_modes","attribution","device_class","unit_of_measurement","restored","editable","id","min_color_temp_kelvin","max_color_temp_kelvin","min_mireds","max_mireds","effect_list","preset_modes","hvac_modes","fan_modes","swing_modes","source_list","sound_mode_list","options","min_temp","max_temp","target_temp_step"]);let ka=0,Aa=!1;function Sa(e){ka=Date.now()+e,Aa||(Aa=!0,window.addEventListener("click",e=>{Date.now()>ka||(ka=0,e.preventDefault(),e.stopImmediatePropagation())},!0))}const Ca=fe(class extends ve{constructor(e){if(super(e),e.type!==ge)throw new Error("actionHandler must be used on an element")}update(e,[t]){const i=e.element;return i.__scpOptions=t??{},function(e){if(e.__scpBound)return;e.__scpBound=!0;const t="BUTTON"===e.tagName,i=()=>e.__scpOptions??{};let o,n,a=!1,r=!1,s=0,c=0;const l=t=>e.dispatchEvent(new CustomEvent("scp-action",{detail:{action:t},bubbles:!1,composed:!1})),d=()=>{o&&window.clearTimeout(o),o=void 0},u=()=>{o&&(d(),r=!0)};e.addEventListener("pointerdown",e=>{i().disabled||0!==e.button||(a=!1,r=!1,s=e.clientX,c=e.clientY,d(),i().hasHold&&(o=window.setTimeout(()=>{a=!0,o=void 0,navigator.vibrate&&navigator.vibrate(30),l("hold")},500)))}),e.addEventListener("pointermove",e=>{o&&(Math.abs(e.clientX-s)>10||Math.abs(e.clientY-c)>10)&&u()}),e.addEventListener("pointercancel",()=>{u(),a&&Sa(450)}),e.addEventListener("pointerleave",u),e.addEventListener("contextmenu",e=>{i().hasHold&&e.preventDefault()}),e.addEventListener("pointerup",e=>{0===e.button&&(d(),a&&Sa(450))}),e.addEventListener("click",e=>{if(!i().disabled){if(0!==e.detail)return a||r?(a=!1,void(r=!1)):void(i().hasDoubleTap?n?(window.clearTimeout(n),n=void 0,l("double_tap")):n=window.setTimeout(()=>{n=void 0,l("tap")},250):l("tap"));l("tap")}}),e.addEventListener("keydown",e=>{t||i().disabled||"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),l("tap"))})}(i),Y}render(e){return Y}}),Ea={title:"Scenes",just_now:"just now",never_ran:"Never run",active:"Active",running:"Running…",done:"Done",unavailable:"Needs a look",for_mode:"For {mode}",more_scenes:"More scenes",other:"Other",empty:"No scenes here yet.",empty_hint:"Pick some in the card editor, or give them the card's label.",empty_new:"New scene",new_scene:"New scene",mode_chip:"House mode: {mode}",run:"Run {name}",more:"More actions for {name}",menu_run:"Run",menu_undo:"Undo last run",menu_show:"What it sets",menu_update:"Update from now",menu_update_sure:"Tap again to replace it",menu_edit:"Edit scene",menu_more_info:"More info",back:"Back",targets_unknown:"Targets are visible to admins for scenes made in the UI.",matches_now:"Already like this",confirm_run:"Run {name}?",ran:"{name} is on",undo:"Undo",undo_chip:"Undo {name}: put back how it was before",undone:"Put back as it was",updated:"{name} now holds how things are",error:"Couldn't do that: {error}",ed_title:"Title",ed_label:"Show scenes with these labels",ed_entities:"Show these scenes first",ed_exclude:"Never show",ed_group_by:"Group by",ed_group_none:"Nothing",ed_group_area:"Area",ed_group_label:"Label",ed_confirm:"Ask before running",ed_transition:"Fade lights in over (seconds)",ed_mode_entity:"House mode selector",ed_undo:"Offer Undo after a run",ed_hint:"The scenes you pick come first, then every scene with one of the labels. With neither, the card shows all your scenes.",ed_mode_hint:"Scenes with a label named like the current house mode (for example “Night”) are shown first.",ed_section_more:"More"},Ma={en:Ea,el:{title:"Σκηνές",just_now:"μόλις τώρα",never_ran:"Δεν έχει τρέξει",active:"Ενεργή",running:"Εκτελείται…",done:"Έγινε",unavailable:"Θέλει έλεγχο",for_mode:"Για {mode}",more_scenes:"Άλλες σκηνές",other:"Άλλες",empty:"Δεν υπάρχουν ακόμη σκηνές εδώ.",empty_hint:"Διάλεξε κάποιες στον επεξεργαστή της κάρτας ή δώσ' τους την ετικέτα της κάρτας.",empty_new:"Νέα σκηνή",new_scene:"Νέα σκηνή",mode_chip:"Λειτουργία σπιτιού: {mode}",run:"Εκτέλεση: {name}",more:"Περισσότερες ενέργειες για {name}",menu_run:"Εκτέλεση",menu_undo:"Αναίρεση τελευταίας εκτέλεσης",menu_show:"Τι ρυθμίζει",menu_update:"Ενημέρωση από τώρα",menu_update_sure:"Πάτα ξανά για αντικατάσταση",menu_edit:"Επεξεργασία σκηνής",menu_more_info:"Πληροφορίες",back:"Πίσω",targets_unknown:"Οι τιμές φαίνονται στους διαχειριστές για σκηνές που φτιάχτηκαν από το UI.",matches_now:"Ήδη έτσι",confirm_run:"Εκτέλεση της σκηνής «{name}»;",ran:"Ενεργή: {name}",undo:"Αναίρεση",undo_chip:"Αναίρεση {name}: επαναφορά όπως ήταν πριν",undone:"Επανήλθαν όπως ήταν",updated:"Η σκηνή «{name}» κράτησε ό,τι ισχύει τώρα",error:"Δεν έγινε: {error}",ed_title:"Τίτλος",ed_label:"Δείξε σκηνές με αυτές τις ετικέτες",ed_entities:"Δείξε πρώτα αυτές τις σκηνές",ed_exclude:"Να μην εμφανίζονται ποτέ",ed_group_by:"Ομαδοποίηση κατά",ed_group_none:"Καμία",ed_group_area:"Χώρο",ed_group_label:"Ετικέτα",ed_confirm:"Ερώτηση πριν την εκτέλεση",ed_transition:"Σταδιακό άναμμα φώτων (δευτερόλεπτα)",ed_mode_entity:"Επιλογέας λειτουργίας σπιτιού",ed_undo:"Πρόταση αναίρεσης μετά την εκτέλεση",ed_hint:"Πρώτα εμφανίζονται οι σκηνές που διαλέγεις, μετά όσες έχουν μία από τις ετικέτες. Χωρίς κανένα από τα δύο, η κάρτα δείχνει όλες τις σκηνές σου.",ed_mode_hint:"Οι σκηνές με ετικέτα που λέγεται όπως η τρέχουσα λειτουργία του σπιτιού (π.χ. «Νύχτα») εμφανίζονται πρώτες.",ed_section_more:"Περισσότερα"},fr:{title:"Scènes",just_now:"à l'instant",never_ran:"Jamais lancée",active:"Active",running:"En cours…",done:"Fait",unavailable:"À vérifier",for_mode:"Pour {mode}",more_scenes:"Autres scènes",other:"Autres",empty:"Pas encore de scènes ici.",empty_hint:"Choisissez-en dans l'éditeur de la carte, ou donnez-leur l'étiquette de la carte.",empty_new:"Nouvelle scène",new_scene:"Nouvelle scène",mode_chip:"Mode de la maison : {mode}",run:"Lancer {name}",more:"Plus d'actions pour {name}",menu_run:"Lancer",menu_undo:"Annuler le dernier lancement",menu_show:"Ce qu'elle règle",menu_update:"Mettre à jour d'après l'état actuel",menu_update_sure:"Touchez encore pour la remplacer",menu_edit:"Modifier la scène",menu_more_info:"Plus d'infos",back:"Retour",targets_unknown:"Les cibles sont visibles par les administrateurs pour les scènes créées dans l'interface.",matches_now:"Déjà comme ça",confirm_run:"Lancer {name} ?",ran:"{name} est active",undo:"Annuler",undo_chip:"Annuler {name} : remettre comme avant",undone:"Remis comme avant",updated:"{name} reprend maintenant l'état actuel",error:"Impossible : {error}",ed_title:"Titre",ed_label:"Afficher les scènes avec ces étiquettes",ed_entities:"Afficher d'abord ces scènes",ed_exclude:"Ne jamais afficher",ed_group_by:"Regrouper par",ed_group_none:"Rien",ed_group_area:"Pièce",ed_group_label:"Étiquette",ed_confirm:"Demander avant de lancer",ed_transition:"Allumer les lumières en fondu sur (secondes)",ed_mode_entity:"Sélecteur du mode de la maison",ed_undo:"Proposer Annuler après un lancement",ed_hint:"Les scènes choisies viennent d'abord, puis toutes les scènes avec une des étiquettes. Sans l'un ni l'autre, la carte affiche toutes vos scènes.",ed_mode_hint:"Les scènes dont une étiquette porte le nom du mode actuel de la maison (par exemple « Nuit ») sont affichées en premier.",ed_section_more:"Plus"}};function Na(e,t,i={}){const o=function(e){return(e?.locale?.language||e?.language||"en").split("-")[0]}(e),n=Ma[o]??Ea,a=1===i.n&&(n[`${t}_one`]??Ea[`${t}_one`])?`${t}_one`:t;let r=n[a]??Ea[a]??t;for(const[e,t]of Object.entries(i))r=r.replace(`{${e}}`,String(t));return r}function Ta(e,t,i,o){!function(e,t,i){e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}(e,"hass-notification",{message:t,...i?{action:i}:{},...o?{duration:o}:{}})}function za(e){return String(e&&"object"==typeof e&&"message"in e?e.message:e)}const Pa=r`
  :host {
    /* Every variable reads the shared Pulse token first (set by the Pulse theme), then Home Assistant's
       own variable, then a plain literal. Without the Pulse theme the card follows HA's theme. */
    --scp-accent: var(--pulse-accent, var(--primary-color));
    --scp-on-accent: var(--pulse-on-accent, var(--text-primary-color, #fff));
    --scp-ok: var(--pulse-ok, var(--green-color, #4caf50));
    --scp-warn: var(--pulse-warn, var(--orange-color, #ff9800));
    --scp-neutral-bg: var(--pulse-surface-neutral, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
    --scp-neutral-bg-hover: var(--pulse-surface-neutral-hover, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    --scp-neutral-strong: var(--pulse-surface-neutral-strong, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
    --scp-radius: var(--pulse-radius, var(--ha-card-border-radius, 12px));
    --scp-control-radius: var(--pulse-control-radius, var(--ha-card-features-border-radius, var(--feature-border-radius, 12px)));
    --scp-chip-height: var(--pulse-chip-height, 30px);
    --scp-row-height: var(--pulse-row-height, 56px);
    --scp-gap: var(--pulse-gap, 12px);
    --scp-pad: var(--pulse-pad, 12px);
    --scp-motion-fast: var(--pulse-motion-fast, 120ms);
    --scp-motion-normal: var(--pulse-motion-normal, 200ms);
    --scp-motion-slow: var(--pulse-motion-slow, 250ms);
    --scp-ease: var(--pulse-ease, ease);
    /* Fills inside the menu: a share of the text colour, because the menu sits on HA's dialog surface,
       where a frosted-white fill (Pulse Glass light) would vanish. */
    --scp-menu-fill: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    --scp-menu-fill-hover: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    display: block;
    height: 100%;
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: calc(var(--scp-gap) - 4px);
    padding: var(--scp-pad);
    overflow: hidden;
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button:focus-visible {
    outline: 2px solid var(--scp-accent);
    outline-offset: 2px;
  }

  /* ---- Header: title, the house mode, "new scene" ---- */
  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: var(--scp-chip-height);
    padding: 0 2px;
  }
  .title {
    flex: 1;
    min-width: 0;
    font-size: 16px;
    font-weight: 500;
    line-height: 22px;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chips {
    display: flex;
    gap: 6px;
    flex: none;
    margin-inline-start: auto;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: var(--scp-chip-height);
    padding: 0 12px 0 10px;
    border-radius: calc(var(--scp-chip-height) / 2);
    background: var(--scp-neutral-bg);
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
    max-width: 160px;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background-color var(--scp-motion-normal) var(--scp-ease), color var(--scp-motion-normal) var(--scp-ease),
      transform var(--scp-motion-fast) var(--scp-ease);
    --mdc-icon-size: 16px;
  }
  .chip:hover {
    background: var(--scp-neutral-bg-hover);
    color: var(--primary-text-color);
  }
  .chip:active {
    transform: scale(0.96);
  }
  .chip.icon-only {
    width: var(--scp-chip-height);
    padding: 0;
    justify-content: center;
  }
  /* A 44px touch target around the 30px chip, without making it look bigger. */
  .chip {
    position: relative;
  }
  .chip::after {
    content: "";
    position: absolute;
    inset: -7px -2px;
  }

  /* ---- Sections ---- */
  .section-title {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 6px 4px 0;
    font-size: 12px;
    font-weight: 500;
    line-height: 16px;
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 14px;
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  /* ---- Rows ---- */
  .row {
    --c: var(--secondary-text-color);
    display: flex;
    align-items: center;
    gap: 4px;
    min-height: var(--scp-row-height);
    border-radius: var(--scp-control-radius);
    transition: background-color var(--scp-motion-normal) var(--scp-ease);
  }
  .row:hover {
    background: var(--scp-neutral-bg);
  }
  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    align-self: stretch;
    padding: 0 4px 0 8px;
    border-radius: var(--scp-control-radius);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    outline: none;
  }
  .main:focus-visible {
    box-shadow: inset 0 0 0 2px var(--scp-accent);
  }
  .disc {
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--scp-neutral-bg);
    color: var(--c);
    transition: color var(--scp-motion-slow) var(--scp-ease), background-color var(--scp-motion-slow) var(--scp-ease);
    --mdc-icon-size: 20px;
  }
  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .name {
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    letter-spacing: 0.1px;
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .secondary {
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  /* Colour by status: only the icon, and the word "Active". */
  .row.active {
    --c: var(--scp-accent);
  }
  .row.active .disc {
    background: color-mix(in srgb, var(--scp-accent) 16%, transparent);
  }
  .row.active .secondary {
    color: var(--scp-accent);
  }
  .row.unavailable {
    --c: var(--scp-warn);
  }
  .row.unavailable .secondary {
    color: var(--scp-warn);
  }
  /* Running: the icon breathes until Home Assistant answers (meaningful motion only). */
  .row.running .disc ha-icon {
    animation: scp-breathe 700ms var(--scp-ease) infinite alternate;
  }
  .row.done {
    --c: var(--scp-ok);
  }
  @keyframes scp-breathe {
    from {
      opacity: 1;
    }
    to {
      opacity: 0.35;
    }
  }

  /* ---- Run and ⋯ buttons ---- */
  .run,
  .more {
    flex: none;
    width: 40px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--scp-control-radius);
    color: var(--secondary-text-color);
    transition: background-color var(--scp-motion-normal) var(--scp-ease), color var(--scp-motion-normal) var(--scp-ease),
      transform var(--scp-motion-fast) var(--scp-ease);
    --mdc-icon-size: 20px;
  }
  .run:hover,
  .more:hover,
  .more[aria-expanded="true"] {
    background: var(--scp-neutral-bg-hover);
    color: var(--primary-text-color);
  }
  .run:active {
    transform: scale(0.92);
  }
  .run[disabled] {
    cursor: default;
    opacity: 0.4;
  }

  /* ---- Menu (a popover in the top layer, so no card can clip it) ---- */
  .menu {
    position: fixed;
    inset: auto;
    margin: 0;
    box-sizing: border-box;
    min-width: 230px;
    max-width: min(320px, calc(100vw - 16px));
    max-height: min(480px, calc(100vh - 16px));
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--divider-color);
    border-radius: var(--scp-control-radius);
    /* HA's own surface for things that float (dialogs): frosted in Pulse Glass, solid elsewhere. */
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
    color: var(--primary-text-color);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
    -webkit-backdrop-filter: var(--ha-dialog-surface-backdrop-filter, none);
    backdrop-filter: var(--ha-dialog-surface-backdrop-filter, none);
  }
  .menu:not(:popover-open):not(.open) {
    display: none;
  }
  .menu-head {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px 8px;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    --mdc-icon-size: 16px;
  }
  .menu-head button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 6px 4px 2px;
    margin: -4px 0;
    border-radius: 8px;
  }
  .menu-head button:hover {
    background: var(--scp-menu-fill);
  }
  .item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: calc(var(--scp-control-radius) - 4px);
    font-size: 14px;
    text-align: start;
    transition: background-color var(--scp-motion-fast) var(--scp-ease), color var(--scp-motion-fast) var(--scp-ease);
    --mdc-icon-size: 20px;
  }
  .item ha-icon {
    color: var(--secondary-text-color);
  }
  .item:hover,
  .item:focus-visible {
    outline: none;
    background: var(--scp-menu-fill);
  }
  .item.sure,
  .item.sure:hover {
    background: var(--scp-accent);
    color: var(--scp-on-accent);
  }
  .item.sure ha-icon {
    color: inherit;
  }
  .sep {
    height: 1px;
    margin: 4px 6px;
    background: var(--divider-color);
  }

  /* "What it sets": one quiet line per entity. */
  .targets {
    display: flex;
    flex-direction: column;
    padding: 0 4px 4px;
  }
  .target {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 36px;
    padding: 0 6px;
    font-size: 13px;
    --mdc-icon-size: 18px;
  }
  .target ha-icon {
    color: var(--secondary-text-color);
    flex: none;
  }
  .target .t-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .target .t-state {
    flex: none;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .target.matches .t-state {
    color: var(--scp-accent);
  }
  .note {
    padding: 6px 10px 8px;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }

  /* ---- Empty ---- */
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 16px 8px;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 13px;
    --mdc-icon-size: 28px;
  }
  .empty > ha-icon {
    opacity: 0.6;
    margin-bottom: 4px;
  }
  .empty .hint {
    font-size: 12px;
    opacity: 0.85;
  }
  .empty .chip {
    margin-top: 8px;
  }

  @media (prefers-reduced-motion: reduce) {
    .row,
    .disc,
    .chip,
    .run,
    .more,
    .item {
      transition: none;
    }
    .row.running .disc ha-icon {
      animation: none;
      opacity: 0.6;
    }
  }
`,Oa={entity:{multiple:!0,filter:[{domain:"scene"}]}};function La(e){const t={};for(const[i,o]of Object.entries(e))null!=o&&""!==o&&(Array.isArray(o)&&!o.length||"group_by"===i&&"none"===o||"undo"===i&&!0===o||"transition"===i&&0===o||(t[i]=o));return t}class Da extends le{constructor(){super(...arguments),this._ready=!1,this._t=e=>Na(this.hass,e),this._label=e=>{const t=`ed_${e.name}`,i=this._t(t);return i===t?e.name:i},this._helper=e=>"mode_entity"===e.name?this._t("ed_mode_hint"):void 0}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form")||!customElements.get("ha-selector"))try{const e=await(window.loadCardHelpers?.()),t=await(e?.createCardElement({type:"entities",entities:[]}));await(t?.constructor?.getConfigElement?.())}catch{}}().then(()=>this._ready=!0)}setConfig(e){this._config=e}_schema(){const e=this._t;return[{name:"title",selector:{text:{}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entities",selector:Oa},{type:"expandable",name:"",title:e("ed_section_more"),icon:"mdi:tune-variant",flatten:!0,schema:[{name:"group_by",selector:{select:{mode:"dropdown",options:["none","area","label"].map(t=>({value:t,label:e(`ed_group_${t}`)}))}}},{name:"mode_entity",selector:{entity:{filter:[{domain:"input_select"},{domain:"select"}]}}},{name:"transition",selector:{number:{min:0,max:300,step:.5,mode:"box",unit_of_measurement:"s"}}},{name:"undo",selector:{boolean:{}}},{name:"confirm",selector:Oa},{name:"exclude",selector:Oa}]}]}_changed(e){e.stopPropagation();const t={...e.detail.value},i=na(t.label);t.label=1===i.length?i[0]:i,"none"!==this._config.mode_entity||t.mode_entity||(t.mode_entity="none");const o={...La(t),type:this._config.type};this._config=o,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:o},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return G;if(!this._ready)return G;const e="none"===this._config.mode_entity?void 0:this._config.mode_entity,t={group_by:"none",undo:!0,...this._config,mode_entity:e,label:na(this._config.label)};return W`
      <p class="hint">${this._t("ed_hint")}</p>
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${this._schema()}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._changed}
      ></ha-form>
    `}}Da.styles=r`
    :host {
      display: block;
    }
    .hint {
      margin: 0 0 12px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
  `,e([he({attribute:!1})],Da.prototype,"hass",void 0),e([me()],Da.prototype,"_config",void 0),e([me()],Da.prototype,"_ready",void 0);const ja={light:"mdi:lightbulb-outline",switch:"mdi:toggle-switch-outline",cover:"mdi:blinds",climate:"mdi:thermostat",fan:"mdi:fan",media_player:"mdi:speaker",input_boolean:"mdi:toggle-switch-outline",input_select:"mdi:format-list-bulleted",select:"mdi:format-list-bulleted",number:"mdi:ray-vertex",input_number:"mdi:ray-vertex",lock:"mdi:lock-outline",vacuum:"mdi:robot-vacuum",humidifier:"mdi:air-humidifier"};class Ia extends le{constructor(){super(...arguments),this._configs=new Map,this._labelNames={},this._menuView="main",this._sure=!1,this._ids=[],this._deps=[],this._watched=new Set,this._running=new Map,this._done=new Map,this._awaiting=new Map,this._undoChip=!1,this._configKeys=new Map,this._labelsLoaded=!1,this._t=(e,t)=>Na(this.hass,e,t),this._menuToggled=e=>{"closed"===e.newState&&(this._menu=void 0,this._sure=!1)}}static getConfigElement(){return document.createElement("scene-pulse-card-editor")}static getStubConfig(e){const t=function(e,t=4){if(!e)return[];const i=e=>Date.parse(e.state)||0;return Object.values(e.states).filter(t=>aa(t.entity_id)&&!sa(t.entity_id)&&!e.entities?.[t.entity_id]?.hidden).sort((e,t)=>i(t)-i(e)).slice(0,t).map(e=>e.entity_id)}(e);return t.length?{entities:t}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");for(const t of["entities","exclude","confirm"]){const i=e[t];if(void 0!==i&&(!Array.isArray(i)||i.some(e=>"string"!=typeof e)))throw new Error(`\`${t}\` must be a list of scene entity ids`)}if(void 0!==e.label&&na(e.label).some(e=>"string"!=typeof e))throw new Error("`label` must be a label id or a list of them");if(void 0!==e.group_by&&!["none","area","label"].includes(e.group_by))throw new Error("`group_by` must be none, area or label");if(void 0!==e.transition&&("number"!=typeof e.transition||e.transition<0||e.transition>300))throw new Error("`transition` must be a number of seconds between 0 and 300");if(void 0!==e.mode_entity&&"string"!=typeof e.mode_entity)throw new Error("`mode_entity` must be an input_select or select entity id, or none");if(void 0!==e.undo&&"boolean"!=typeof e.undo)throw new Error("`undo` must be true or false");this._config={...e},this._deps=[]}getCardSize(){return 1+Math.max(1,this._ids.length)}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._ticker=window.setInterval(()=>this.requestUpdate(),6e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._undoTimer),this._undoChip=!1,this._ticker&&window.clearInterval(this._ticker);for(const e of this._running.values())window.clearTimeout(e.timer);for(const e of this._done.values())window.clearTimeout(e);for(const e of this._awaiting.values())window.clearTimeout(e.timer);this._running.clear(),this._done.clear(),this._awaiting.clear()}shouldUpdate(e){if(!this._config)return!1;if(!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),i=this.hass;if(!t||!i)return!0;if(t.entities!==i.entities||t.areas!==i.areas||t.language!==i.language||t.locale!==i.locale)return!0;if(t.states[oa]!==i.states[oa])return!0;for(const e of this._watched)if(t.states[e]!==i.states[e])return!0;return!1}willUpdate(){const e=this.hass,t=this._config;if(!e||!t)return;const i=[e.entities,t];i.some((e,t)=>e!==this._deps[t])&&(this._deps=i,this._ids=function(e,t){const i=new Set(t.exclude??[]),o=e=>aa(e)&&!i.has(e)&&!sa(e),n=(t.entities??[]).filter(o),a=na(t.label),r=new Set(n),s=Object.keys(e.states).filter(e=>o(e)&&!r.has(e));let c;return c=a.length?s.filter(t=>(e.entities[t]?.labels??[]).some(e=>a.includes(e))):n.length?[]:s.filter(t=>!e.entities[t]?.hidden),[...new Set([...n,...c.sort(la(e))])]}(e,t),this._modeEntity=function(e,t){if("none"!==t.mode_entity)return t.mode_entity?t.mode_entity:Object.keys(e.states).find(t=>("input_select"===ra(t)||"select"===ra(t))&&/(^|\.|_)(house|home)_mode$/.test(t)&&!e.entities?.[t]?.hidden)}(e,t)),this._watched=function(e,t,i,o){const n=new Set(t);for(const o of t){const t=e.states[o];for(const e of pa(t))n.add(e);const a=t?.attributes.id?i.get(String(t.attributes.id)):void 0;for(const e of Object.keys(a?.entities??{}))n.add(e)}return o&&n.add(o),n}(e,this._ids,this._configs,this._modeEntity);for(const[t,i]of this._running)e.states[t]?.state!==i.before&&(window.clearTimeout(i.timer),this._running.delete(t),this._markDone(t));for(const[t,i]of this._awaiting)e.states[t]?.state!==i.before&&(window.clearTimeout(i.timer),this._awaiting.delete(t),this._markDone(t),i.undo&&this._offerUndo(t),this._ranToast(t,i.undo))}updated(){this.hass&&this._config&&(this._loadConfigs(),this._loadLabels())}get _admin(){return!0===this.hass?.user?.is_admin}get _undoOn(){return!1!==this._config?.undo}_loadConfigs(){if(this._admin&&this.hass.callApi)for(const e of this._ids){const t=this.hass.states[e],i=t?.attributes.id?String(t.attributes.id):void 0;if(!i)continue;const o=t.last_updated;this._configKeys.get(i)!==o&&(this._configKeys.set(i,o),this.hass.callApi("GET",`config/scene/config/${encodeURIComponent(i)}`).then(e=>{e&&"object"==typeof e.entities&&(this._configs=new Map(this._configs).set(i,e))}).catch(()=>{}))}}async _loadLabels(){if(!this._labelsLoaded&&(this._modeEntity||"label"===this._config.group_by)){this._labelsLoaded=!0;try{const e=await this.hass.callWS({type:"config/label_registry/list"});this._labelNames=Object.fromEntries(e.map(e=>[e.label_id,e.name]))}catch{}}}_modeLabels(e){return function(e,t){const i=new Set;if(!e)return i;const o=ba(e);if(!o)return i;for(const[e,n]of Object.entries(t))ba(n)===o&&i.add(e);return i.add(o),i}(e,this._labelNames)}render(){const e=this.hass,t=this._config;if(!e||!t)return G;const i=function(e,t){const i=t?e.states[t]:void 0;if(i&&"unavailable"!==i.state&&"unknown"!==i.state)return i.state}(e,this._modeEntity),o=this._modeLabels(i),n=function(e,t,i,o){const n=new Set(t.confirm??[]),a=new Set([...o.modeLabels].map(ba)),r=i.map(t=>{const i=e.states[t],r=i?.attributes.id?String(i.attributes.id):void 0,s=e.entities[t]?.labels??[];return{entity_id:t,name:ca(e,t),status:da(i)?"unavailable":"idle",last:ua(i),id:r,members:pa(i),confirm:n.has(t),forMode:s.some(e=>o.modeLabels.has(e)||a.has(ba(e)))}}),s=r.filter(e=>e.last&&"unavailable"!==e.status).sort((e,t)=>Date.parse(t.last)-Date.parse(e.last))[0];for(const i of r){if("unavailable"===i.status)continue;const n=i.id?o.configs.get(i.id):void 0;n?ga(e,n)&&(i.status="active",i.activeBy="targets"):i===s&&va(e,e.states[i.entity_id],15e3+ya(t))&&(i.status="active",i.activeBy="untouched")}return r}(e,t,this._ids,{configs:this._configs,modeLabels:o}),a=function(e,t,i,o,n,a=new Set){const r=n.modeTitle?i.filter(e=>e.forMode):[],s=r.length?i.filter(e=>!e.forMode):i,c=r.length?[{key:"__mode",title:n.modeTitle,rows:r}]:[];if(!s.length)return c.length?c:[{key:"",title:"",rows:i}];let l;if("none"===o)l=[{key:"",title:"",rows:s}];else{const i=new Set([...na(t.label),...a]),r=t=>{const a=e.entities[t.entity_id];if("area"===o){const t=a?.area_id;return t?{key:t,title:e.areas?.[t]?.name??t}:void 0}const r=n.labelNames??{};return(a?.labels??[]).filter(e=>!i.has(e)).map(e=>({key:e,title:r[e]??e})).sort((e,t)=>e.title.localeCompare(t.title))[0]},c=new Map,d={key:"__other",title:n.other,rows:[]};for(const e of s){const t=r(e);t?(c.has(t.key)||c.set(t.key,{key:t.key,title:t.title,rows:[]}),c.get(t.key).rows.push(e)):d.rows.push(e)}l=[...c.values()].sort((e,t)=>e.title.localeCompare(t.title,void 0,{numeric:!0})),d.rows.length&&l.push(d),1===l.length&&(l=[{key:"",title:"",rows:l[0].rows}])}return c.length&&1===l.length&&!l[0].title&&(l[0]={...l[0],key:"__rest",title:n.rest}),[...c,...l]}(e,t,n,t.group_by??"none",{labelNames:this._labelNames,other:this._t("other"),rest:this._t("more_scenes"),modeTitle:i?this._t("for_mode",{mode:this._modeName(i)}):void 0},o);return W`<ha-card>
      ${this._renderHeader(i)}
      ${n.length?a.map(e=>this._renderGroup(e)):W`<div class="empty">
            <ha-icon icon="mdi:palette-outline"></ha-icon>
            <span>${this._t("empty")}</span>
            <span class="hint">${this._t("empty_hint")}</span>
            ${this._admin?W`<button class="chip" @click=${()=>this._navigate("/config/scene/edit/new")}>
                  <ha-icon icon="mdi:plus"></ha-icon>${this._t("empty_new")}
                </button>`:G}
          </div>`}
      ${this._renderMenu(n)}
    </ha-card>`}_modeName(e){const t=this.hass.states[this._modeEntity];return t&&this.hass.formatEntityState?this.hass.formatEntityState(t,e):e}_renderHeader(e){const t=this._config.title??this._t("title"),i=!!t&&this._admin&&this._ids.length>0,o=this._undoChip&&this._undoOn&&!!this._undoFor&&!!this.hass.states[oa];if(!(t||e||i||o))return G;const n=e?this._modeName(e):"",a=o?this._t("undo_chip",{name:ca(this.hass,this._undoFor)}):"";return W`<div class="header">
      ${t?W`<span class="title">${t}</span>`:G}
      <div class="chips">
        ${o?W`<button class="chip" title=${a} aria-label=${a} @click=${()=>this._undo()}>
              <ha-icon icon="mdi:undo-variant"></ha-icon>${this._t("undo")}
            </button>`:G}
        ${e?W`<button class="chip" title=${this._t("mode_chip",{mode:n})} aria-label=${this._t("mode_chip",{mode:n})}
              @click=${()=>this._fire(this._modeEntity,{action:"more-info"})}>
              <ha-icon icon="mdi:home-switch-outline"></ha-icon>${n}
            </button>`:G}
        ${i?W`<button class="chip icon-only" title=${this._t("new_scene")} aria-label=${this._t("new_scene")}
              @click=${()=>this._navigate("/config/scene/edit/new")}>
              <ha-icon icon="mdi:plus"></ha-icon>
            </button>`:G}
      </div>
    </div>`}_renderGroup(e){return W`${e.title?W`<div class="section-title">
            ${"__mode"===e.key?W`<ha-icon icon="mdi:home-switch-outline"></ha-icon>`:G}${e.title}
          </div>`:G}
      <div class="list">${e.rows.map(e=>this._renderRow(e))}</div>`}_phase(e){return this._running.has(e.entity_id)?"running":this._done.has(e.entity_id)?"done":void 0}_icon(e){const t=this.hass.states[e.entity_id]?.attributes.icon;return"done"===this._phase(e)?"mdi:check":"unavailable"===e.status?"mdi:alert-outline":t?String(t):"active"===e.status?"mdi:palette":"mdi:palette-outline"}_secondary(e){const t=this._phase(e);return"running"===t?this._t("running"):"done"===t?this._t("done"):"unavailable"===e.status?this._t("unavailable"):"active"===e.status?this._t("active"):e.last?function(e,t,i=Date.now()){const o=Date.parse(t);if(Number.isNaN(o))return"";const n=Math.round((o-i)/1e3);if(Math.abs(n)<45)return Na(e,"just_now");const a=new Intl.RelativeTimeFormat((e=>e?.locale?.language||e?.language||"en")(e),{numeric:"auto"}),r=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60]];for(const[e,t]of r)if(Math.abs(n)>=t)return a.format(Math.round(n/t),e);return a.format(Math.round(n/60),"minute")}(this.hass,e.last):this._t("never_ran")}_renderRow(e){const t=this._secondary(e),i=this._phase(e),o="unavailable"===e.status;return W`<div class=${be({row:!0,[e.status]:!0,[i??"rest"]:!0})} data-eid=${e.entity_id}>
      <div
        class="main"
        role="button"
        tabindex="0"
        aria-label=${`${this._t("run",{name:e.name})}, ${t}`}
        ${Ca({hasHold:!0})}
        @scp-action=${t=>"hold"===t.detail.action?this._openMenuOnRelease(e.entity_id):o?this._moreInfo(e.entity_id):this._run(e)}
      >
        <div class="disc"><ha-icon .icon=${this._icon(e)}></ha-icon></div>
        <div class="text">
          <span class="name">${e.name}</span>
          <span class="secondary">${t}</span>
        </div>
      </div>
      <button class="run" aria-label=${this._t("run",{name:e.name})} ?disabled=${o} @click=${()=>this._run(e)}>
        <ha-icon icon="mdi:play"></ha-icon>
      </button>
      <button
        class="more"
        aria-label=${this._t("more",{name:e.name})}
        aria-haspopup="menu"
        aria-expanded=${this._menu===e.entity_id?"true":"false"}
        @click=${()=>this._openMenu(e.entity_id)}
      >
        <ha-icon icon="mdi:dots-vertical"></ha-icon>
      </button>
    </div>`}_renderMenu(e){const t=this._menu?e.find(e=>e.entity_id===this._menu):void 0;return W`<div class="menu" popover="auto" role="menu" @toggle=${this._menuToggled}>
      ${t?"show"===this._menuView?this._renderTargets(t):this._renderMenuMain(t):G}
    </div>`}_renderMenuMain(e){const t=e.id?this._configs.get(e.id):void 0,i=function(e,t){const i=[];return"unavailable"!==e.status&&i.push("run"),t.canUndo&&i.push("undo"),(e.members.length||t.hasConfig)&&i.push("show"),t.admin&&e.id&&t.hasConfig&&i.push("update"),t.admin&&e.id&&i.push("edit"),i.push("more_info"),i}(e,{admin:this._admin,canUndo:this._undoOn&&this._undoFor===e.entity_id&&!!this.hass.states[oa],hasConfig:!!t}),o=e=>i.includes(e),n=(t,i,o=this._t(`menu_${t}`),n="")=>W`<button class="item ${n}" role="menuitem" @click=${()=>this._menuAction(e,t)}>
        <ha-icon .icon=${i}></ha-icon><span>${o}</span>
      </button>`;return W`<div class="menu-head">${e.name}</div>
      ${o("run")?n("run","mdi:play"):G}
      ${o("undo")?n("undo","mdi:undo-variant"):G}
      ${o("show")?n("show","mdi:format-list-checks"):G}
      ${o("update")||o("edit")?W`<div class="sep"></div>`:G}
      ${o("update")?this._sure?n("update","mdi:camera-retake-outline",this._t("menu_update_sure"),"sure"):n("update","mdi:camera-retake-outline"):G}
      ${o("edit")?n("edit","mdi:pencil-outline"):G}
      ${o("more_info")?n("more_info","mdi:information-outline"):G}`}_renderTargets(e){const t=this.hass,i=e.id?this._configs.get(e.id):void 0,o=function(e,t,i){return(i?Object.keys(i.entities??{}):t).map(t=>{const o=i?.entities?.[t];if(!o)return{entity_id:t};const n=ra(t);let a;return"off"!==o.state&&("light"===n&&"number"==typeof o.brightness?a=`${Math.round(o.brightness/255*100)}%`:"cover"===n&&"number"==typeof o.current_position?a=`${o.current_position}%`:"fan"===n&&"number"==typeof o.percentage?a=`${o.percentage}%`:"climate"===n&&"number"==typeof o.temperature?a=`${o.temperature}°`:"media_player"===n&&"number"==typeof o.volume_level&&(a=`${Math.round(100*o.volume_level)}%`)),{entity_id:t,state:void 0===o.state?void 0:String(o.state),extra:a,matches:_a(t,o,e.states[t])}})}(t,e.members,i);return W`<div class="menu-head">
        <button @click=${e=>this._back(e)} aria-label=${this._t("back")}>
          <ha-icon icon="mdi:chevron-left"></ha-icon>${e.name}
        </button>
      </div>
      <div class="targets">
        ${o.map(e=>{const i=t.states[e.entity_id],o=i?.attributes.icon??ja[e.entity_id.split(".")[0]]??"mdi:circle-small",n=[void 0!==e.state?i&&t.formatEntityState?t.formatEntityState(i,e.state):e.state:"",e.extra].filter(Boolean).join(" · ");return W`<div class=${be({target:!0,matches:!!e.matches})} title=${e.matches?this._t("matches_now"):""}>
            <ha-icon .icon=${o}></ha-icon>
            <span class="t-name">${ca(t,e.entity_id)}</span>
            ${n?W`<span class="t-state">${n}</span>`:G}
          </div>`})}
      </div>
      ${i?G:W`<div class="note">${this._t("targets_unknown")}</div>`}`}async _back(e){e.stopPropagation(),this._menuView="main",await this.updateComplete,this._placeMenu()}_openMenuOnRelease(e){const t=()=>{window.removeEventListener("pointerup",t,!0),window.removeEventListener("pointercancel",t,!0),window.setTimeout(()=>this._openMenu(e),0)};window.addEventListener("pointerup",t,!0),window.addEventListener("pointercancel",t,!0)}async _openMenu(e){if(this._menu===e)return void this._closeMenu();this._menu=e,this._menuView="main",this._sure=!1,await this.updateComplete;const t=this.renderRoot.querySelector(".menu");if(t){try{t.matches(":popover-open")||t.showPopover()}catch{t.classList.add("open")}this._placeMenu(),t.querySelector("button")?.focus()}}_placeMenu(){const e=this.renderRoot.querySelector(".menu"),t=this._menu?this.renderRoot.querySelector(`.row[data-eid="${CSS.escape(this._menu)}"] .more`):null;if(!e||!t)return;const i=t.getBoundingClientRect(),o=e.getBoundingClientRect(),n=Math.min(Math.max(8,i.right-o.width),window.innerWidth-o.width-8);let a=i.bottom+4;a+o.height>window.innerHeight-8&&(a=Math.max(8,i.top-o.height-4)),e.style.left=`${n}px`,e.style.top=`${a}px`}_closeMenu(){const e=this.renderRoot.querySelector(".menu");try{e?.matches(":popover-open")&&e.hidePopover()}catch{}e?.classList.remove("open"),this._menu=void 0,this._sure=!1}async _menuAction(e,t){if("show"===t)return this._menuView="show",await this.updateComplete,void this._placeMenu();if("update"!==t||this._sure)switch(this._closeMenu(),t){case"run":return this._run(e);case"undo":return this._undo();case"update":return this._update(e);case"edit":return this._navigate(`/config/scene/edit/${encodeURIComponent(e.id??"")}`);case"more_info":return this._moreInfo(e.entity_id);default:return}else this._sure=!0}_markDone(e){const t=this._done.get(e);t&&window.clearTimeout(t),this._done.set(e,window.setTimeout(()=>{this._done.delete(e),this.requestUpdate()},1600))}async _snapshot(e){if(!this._undoOn)return!1;const t=e.id?this._configs.get(e.id):void 0,i=function(e){const t=e.filter(e=>!aa(e));return t.length?{scene_id:ia,snapshot_entities:t}:void 0}(function(e,t,i,o){if(i.length)return i;const n=Object.keys(o?.entities??{});if(n.length)return n;const a=xa(e,t);return a?Object.keys(e.states).filter(t=>wa.has(ra(t))&&xa(e,t)===a).sort():[]}(this.hass,e.entity_id,e.members,t));if(!i)return!1;try{return await this.hass.callService("scene","create",i),!0}catch{return!1}}_runData(){const e=this._config.transition;return e?{transition:e}:{}}async _run(e){if("unavailable"===e.status)return;const t=this.hass.states[e.entity_id]?.state,i=await this._snapshot(e);if(e.confirm){const o=this._awaiting.get(e.entity_id);o&&window.clearTimeout(o.timer);const n=window.setTimeout(()=>this._awaiting.delete(e.entity_id),6e4);return this._awaiting.set(e.entity_id,{before:t,undo:i,timer:n}),void this._fire(e.entity_id,{action:"perform-action",perform_action:"scene.turn_on",data:this._runData(),target:{entity_id:e.entity_id},confirmation:{text:this._t("confirm_run",{name:e.name})}})}const o=this._running.get(e.entity_id);o&&window.clearTimeout(o.timer);const n=window.setTimeout(()=>{this._running.delete(e.entity_id),this.requestUpdate()},8e3);this._running.set(e.entity_id,{before:t,timer:n}),this.requestUpdate();try{await this.hass.callService("scene","turn_on",this._runData(),{entity_id:e.entity_id}),i&&this._offerUndo(e.entity_id),this._ranToast(e.entity_id,i)}catch(t){window.clearTimeout(n),this._running.delete(e.entity_id),this.requestUpdate(),Ta(this,this._t("error",{error:za(t)}))}}_offerUndo(e){this._undoFor=e,this._undoChip=!0,window.clearTimeout(this._undoTimer),this._undoTimer=window.setTimeout(()=>this._undoChip=!1,12e4)}_ranToast(e,t){const i=ca(this.hass,e);t&&this._undoFor===e?Ta(this,this._t("ran",{name:i}),{text:this._t("undo"),action:()=>this._undo()},1e4):Ta(this,this._t("ran",{name:i}))}async _undo(){if(this.hass.states[oa])try{await this.hass.callService("scene","turn_on",{},{entity_id:oa}),this._undoFor=void 0,this._undoChip=!1,window.clearTimeout(this._undoTimer),Ta(this,this._t("undone")),this.requestUpdate()}catch(e){Ta(this,this._t("error",{error:za(e)}))}}async _update(e){if(!e.id)return;const t=`config/scene/config/${encodeURIComponent(e.id)}`;try{const i=await this.hass.callApi("GET",t),o=function(e,t){const i={};for(const[o,n]of Object.entries(t.entities??{})){const t=e.states[o];if(!t||"unavailable"===t.state||"unknown"===t.state){i[o]=n;continue}const a={};for(const[e,i]of Object.entries(t.attributes))$a.has(e)||(a[e]=i);i[o]={...a,state:t.state}}return{...t,entities:i}}(this.hass,i);await this.hass.callApi("POST",t,o),this._configs=new Map(this._configs).set(e.id,o),Ta(this,this._t("updated",{name:e.name}))}catch(e){Ta(this,this._t("error",{error:za(e)}))}}_moreInfo(e){this._fire(e,{action:"more-info"})}_navigate(e){this._fire("",{action:"navigate",navigation_path:e})}_fire(e,t){this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:{entity:e,tap_action:t},action:"tap"}}))}}Ia.styles=Pa,e([he({attribute:!1})],Ia.prototype,"hass",void 0),e([me()],Ia.prototype,"_config",void 0),e([me()],Ia.prototype,"_configs",void 0),e([me()],Ia.prototype,"_labelNames",void 0),e([me()],Ia.prototype,"_menu",void 0),e([me()],Ia.prototype,"_menuView",void 0),e([me()],Ia.prototype,"_sure",void 0),e([me()],Ia.prototype,"_undoChip",void 0),customElements.get("scene-pulse-card")||(customElements.define("scene-pulse-card",Ia),customElements.define("scene-pulse-card-editor",Da),window.customCards=window.customCards||[],window.customCards.push({type:"scene-pulse-card",name:"Scene Pulse Card",description:"Your scenes in a calm list: run them, undo, see which one is active, edit or re-capture them. The current house mode's scenes come first.",preview:!0}));const Ra=e=>e.split(".")[0],Ha=new Set(["unavailable","unknown"]),qa=e=>!e||Ha.has(e.state),Ua=new Set(["switch","input_boolean","light"]),Fa=e=>Ua.has(Ra(e)),Wa=new Set(["cleaning","returning"]);function Ba(e){return!(!e||qa(e))&&("vacuum"===Ra(e.entity_id)?Wa.has(e.state):!["off","idle","standby","docked","paused"].includes(e.state))}const Ya=e=>/^[a-z_]+\.[a-z0-9_]+$/.test(e);function Ga(e){if(null==e||""===e||"boolean"==typeof e)return;const t=Number(e);return Number.isFinite(t)?t:void 0}function Va(e,t,i){if(Ya(i)){const t=e.states[i];return qa(t)?void 0:t.state}return t?.attributes[i]??void 0}function Xa(e,t,i){const o=Va(e,t,i);if(void 0===o||""===o)return"";try{return Ya(i)?e.formatEntityState?.(e.states[i])??String(o):e.formatEntityAttributeValue?.(t,i)??String(o)}catch{return String(o)}}function Ka(e,t,i=.1){const o=i>=1&&Number.isInteger(t)?0:1;return new Intl.NumberFormat(e.locale?.language||e.language||"en",{minimumFractionDigits:0,maximumFractionDigits:o}).format(t)}const Ja={climate:"current_temperature",humidifier:"current_humidity",fan:"percentage",vacuum:"battery"};function Za(e,t){if(!e||qa(e)||!1===t.target)return;const i=e.attributes,o=Ra(e.entity_id);if("climate"===o){const e=Ga(i.temperature);if(void 0===e)return;return{value:e,min:Ga(i.min_temp)??7,max:Ga(i.max_temp)??35,step:Ga(i.target_temp_step)||.5,unit:"°",service:["climate","set_temperature"],field:"temperature"}}if("humidifier"===o){const e=Ga(i.humidity);if(void 0===e)return;return{value:e,min:Ga(i.min_humidity)??0,max:Ga(i.max_humidity)??100,step:Ga(i.target_humidity_step)||1,unit:"%",service:["humidifier","set_humidity"],field:"humidity"}}}function Qa(e,t){const i=e.min+Math.round((t-e.min)/e.step)*e.step;return Number(Math.min(e.max,Math.max(e.min,i)).toFixed(3))}const er=(e,t)=>e.max<=e.min?0:Math.min(100,Math.max(0,(t-e.min)/(e.max-e.min)*100)),tr=[[/sleep|night|ύπνο|νύχτ/i,"mdi:power-sleep"],[/clothes|laundry|ρούχ/i,"mdi:tshirt-crew"],[/shoe|παπούτσ/i,"mdi:shoe-formal"],[/continuous|συνεχ/i,"mdi:infinity"],[/turbo|boost|max|full|strong|ενισχ/i,"mdi:rocket-launch-outline"],[/heat_cool/i,"mdi:sun-snowflake-variant"],[/auto|smart|αυτόματ/i,"mdi:autorenew"],[/manual|favou?rite|custom|χειροκίνητ/i,"mdi:hand-back-right"],[/silent|quiet|σιγ|αθόρυβ/i,"mdi:volume-off"],[/^low$|^1$|χαμηλ/i,"mdi:fan-speed-1"],[/medium|middle|^mid$|^2$|μεσαί/i,"mdi:fan-speed-2"],[/^high$|^3$|υψηλ/i,"mdi:fan-speed-3"],[/eco|οικολ/i,"mdi:leaf"],[/heat|warm|θέρμ/i,"mdi:fire"],[/cool|cold|ψύξ/i,"mdi:snowflake"],[/dry|αφύγρ|ξηρ/i,"mdi:water-percent"],[/fan|ανεμ/i,"mdi:fan"],[/away|έξω/i,"mdi:home-export-outline"],[/comfort|άνεσ/i,"mdi:sofa-outline"]],ir={climate:{list:"hvac_modes",service:"set_hvac_mode",field:"hvac_mode"},humidifier:{list:"available_modes",current:"mode",service:"set_mode",field:"mode"},fan:{list:"preset_modes",current:"preset_mode",service:"set_preset_mode",field:"preset_mode"},select:{list:"options",service:"select_option",field:"option"},input_select:{list:"options",service:"select_option",field:"option"}},or=e=>{const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)};function nr(e,t,i,o){try{const n=o?e.formatEntityAttributeValue?.(t,o,i):e.formatEntityState?.(t,i);if(n)return n===i?or(n):n}catch{}return or(i)}const ar=e=>"none"===e.mode_entity?void 0:e.mode_entity??e.entity;const rr={fan_mode:{list:"fan_modes",label:"speed",icon:"mdi:fan"},swing_mode:{list:"swing_modes",label:"swing",icon:"mdi:arrow-oscillating"},preset_mode:{list:"preset_modes",label:"preset",icon:"mdi:tune-variant"}};function sr(e,t,i){const o=e.states[t.entity??i??""];if(!o||qa(o))return!1;const n=t.attribute?o.attributes[t.attribute]:o.state;if(null==n)return!1;if(void 0===t.state&&void 0===t.above&&void 0===t.below)return!1;if(void 0!==t.state){if(!(Array.isArray(t.state)?t.state:[t.state]).map(String).includes(String(n)))return!1}if(void 0!==t.above||void 0!==t.below){const e=Ga(n);if(void 0===e)return!1;if(void 0!==t.above&&!(e>t.above))return!1;if(void 0!==t.below&&!(e<t.below))return!1}return!0}const cr=(e,t)=>t.filter(t=>sr(e,t));function lr(e,t,i,o){const n=e.states[t.entity],a=Xa(e,n,t.entity)||n.state;if(qa(n))return(e.formatEntityState?.(n)??i("unavailable"))||i("unavailable");const r=Ra(n.entity_id),s=Za(n,{}),c=s?`${Ka(e,o??s.value,s.step)}${s.unit}`:"";if("climate"===r&&"off"!==n.state){const t=String(n.attributes.hvac_action??""),o=t&&"off"!==t?nr(e,n,t,"hvac_action"):a;return(t?["heating","cooling","preheating"].includes(t):["heat","cool"].includes(n.state))&&c?i("to_target",{state:o,target:c}):o}if("humidifier"===r&&"on"===n.state&&c){const e=Ga(n.attributes.current_humidity),t="dehumidifier"===n.attributes.device_class;return void 0===e||(t?e>(o??s.value):e<(o??s.value))?i("to_target",{state:i(t?"drying":"humidifying"),target:c}):a}return"fan"===r&&"on"===n.state&&n.attributes.preset_mode?nr(e,n,String(n.attributes.preset_mode),"preset_mode"):a}function dr(e,t){if(!t.level)return;const i=Ga(Va(e,e.states[t.entity],t.level));if(void 0===i)return;const o=Math.min(100,Math.max(0,i));return{value:o,low:o<=(t.level_warn??10)}}const ur=(e,t)=>e.trim().toLocaleLowerCase()===t.trim().toLocaleLowerCase();function pr(e,t){const i="cleaning"===e.states[t.entity]?.state,o=t.room_entity&&!qa(e.states[t.room_entity])?e.states[t.room_entity].state:"";return(t.rooms??[]).map(e=>"string"==typeof e?{area:e}:e).filter(e=>e&&e.area).map(t=>{const n=e.areas?.[t.area],a=t.name??n?.name??or(t.area);return{area:t.area,name:a,icon:t.icon??n?.icon??"mdi:floor-plan",now:i&&!!o&&(ur(o,a)||ur(o,n?.name??"")||ur(o,t.area))}})}function hr(e,t,i=[]){return{domain:"vacuum",service:{pause:"pause",resume:"start",clean_rooms:"clean_area",clean_all:"start",dock:"return_to_base",locate:"locate"}[t],data:"clean_rooms"===t?{cleaning_area_id:i}:{},entity:e}}const mr=[["filter_left","filter"],["side_brush_left","side_brush"],["main_brush_left","main_brush"]];function _r(e,t){if(t)return function(e){return/^(#|rgb|hsl|var\()/i.test(e)?e:"primary"===e||"accent"===e?`var(--${e}-color)`:`var(--${e}-color, ${e})`}(t);const i=Ra(e.entity_id);if("vacuum"===i)return"var(--dpc-accent)";return`var(--state-${i}-${e.state.replace(/[^a-z0-9_]/gi,"_")}-color, var(--state-${i}-active-color, var(--state-active-color, var(--dpc-active))))`}const gr=e=>e<=5?Math.max(1,e):Math.ceil(e/2);let fr=0,vr=!1;function br(e){fr=Date.now()+e,vr||(vr=!0,window.addEventListener("click",e=>{Date.now()>fr||(fr=0,e.preventDefault(),e.stopImmediatePropagation())},!0))}const yr=fe(class extends ve{constructor(e){if(super(e),e.type!==ge)throw new Error("actionHandler must be used on an element")}update(e,[t]){const i=e.element;return i.__dpcOptions=t??{},function(e){if(e.__dpcBound)return;e.__dpcBound=!0;const t="BUTTON"===e.tagName,i=()=>e.__dpcOptions??{};let o,n,a=!1,r=!1,s=0,c=0;const l=t=>e.dispatchEvent(new CustomEvent("dpc-action",{detail:{action:t},bubbles:!1,composed:!1})),d=()=>{o&&window.clearTimeout(o),o=void 0},u=()=>{o&&(d(),r=!0)};e.addEventListener("pointerdown",e=>{i().disabled||0!==e.button||(a=!1,r=!1,s=e.clientX,c=e.clientY,d(),i().hasHold&&(o=window.setTimeout(()=>{a=!0,o=void 0,navigator.vibrate&&navigator.vibrate(30),l("hold")},500)))}),e.addEventListener("pointermove",e=>{o&&(Math.abs(e.clientX-s)>10||Math.abs(e.clientY-c)>10)&&u()}),e.addEventListener("pointercancel",()=>{u(),a&&br(450)}),e.addEventListener("pointerleave",u),e.addEventListener("contextmenu",e=>{i().hasHold&&e.preventDefault()}),e.addEventListener("pointerup",e=>{0===e.button&&(d(),a&&br(450))}),e.addEventListener("click",e=>{if(!i().disabled){if(0!==e.detail)return a||r?(a=!1,void(r=!1)):void(i().hasDoubleTap?n?(window.clearTimeout(n),n=void 0,l("double_tap")):n=window.setTimeout(()=>{n=void 0,l("tap")},250):l("tap"));l("tap")}}),e.addEventListener("keydown",e=>{t||i().disabled||"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),l("tap"))})}(i),Y}render(e){return Y}}),wr={just_now:"just now",unavailable:"Unavailable",missing_entity:"Entity not found: {entity}",to_target:"{state} to {target}",drying:"Drying",humidifying:"Humidifying",next:"next {when}",last_clean:"last clean {when}",speed:"Speed",swing:"Swing",preset:"Preset",battery:"Battery",filter:"Filter",side_brush:"Side brush",main_brush:"Main brush",target:"Target",lower:"Lower",raise:"Raise",room_now:"now",clean_all:"Clean everywhere",clean_room:"Clean {room}",clean_rooms:"Clean {n} rooms",pause:"Pause",resume:"Continue",dock:"Back to the dock",locate:"Find it",map:"Map",turn_on:"Turn on {name}",turn_off:"Turn off {name}",alerts_none:"Nothing needs you now. This card hides itself on the dashboard.",ed_entity:"Device",ed_name:"Name",ed_icon:"Icon",ed_color:"Colour while it runs",ed_compact:"Compact, for half a column",ed_section_reading:"Large number and line",ed_reading:"Large number (an entity, an attribute or none)",ed_reading_name:"Text under the number",ed_info:"Also show (entities or attributes)",ed_level:"Part left in % (a filter)",ed_level_name:"Name of the part",ed_level_warn:"Warn at or under",ed_schedule_entity:"Schedule",ed_warnings:"Warnings (YAML)",ed_section_controls:"Controls",ed_target:"Target slider",ed_mode_entity:"Modes from",ed_modes:"Modes (YAML)",ed_selects:"Drop-downs (YAML)",ed_section_vacuum:"Vacuum",ed_map_entity:"Map",ed_map_style:"Map colours",ed_map_calm:"Calm greys",ed_map_original:"The map's own",ed_rooms:"Rooms (YAML)",ed_room_entity:"Current room",ed_last_clean_entity:"Last clean",ed_wear:"Wear of the parts (YAML)",ed_section_interactions:"Interactions",ed_tap_action:"Tap",ed_hold_action:"Hold",ed_alerts:"Alerts (YAML)",ed_alerts_hint:"Each alert: entity, state (or above / below), name, text, icon. The card shows only the ones that hold."},xr={en:wr,el:{just_now:"μόλις τώρα",unavailable:"Μη διαθέσιμο",missing_entity:"Δεν βρέθηκε η οντότητα: {entity}",to_target:"{state} έως {target}",drying:"Αφύγρανση",humidifying:"Ύγρανση",next:"επόμενο {when}",last_clean:"τελευταίο καθάρισμα {when}",speed:"Ταχύτητα",swing:"Περσίδες",preset:"Πρόγραμμα",battery:"Μπαταρία",filter:"Φίλτρο",side_brush:"Πλ. βούρτσα",main_brush:"Κύρ. βούρτσα",target:"Στόχος",lower:"Λιγότερο",raise:"Περισσότερο",room_now:"τώρα",clean_all:"Καθάρισε παντού",clean_room:"Καθάρισε: {room}",clean_rooms:"Καθάρισε {n} δωμάτια",pause:"Παύση",resume:"Συνέχεια",dock:"Επιστροφή στη βάση",locate:"Βρες τη",map:"Χάρτης",turn_on:"Άναψε: {name}",turn_off:"Σβήσε: {name}",alerts_none:"Τίποτα δεν σε χρειάζεται τώρα. Η κάρτα κρύβεται στο dashboard.",ed_entity:"Συσκευή",ed_name:"Όνομα",ed_icon:"Εικονίδιο",ed_color:"Χρώμα όταν λειτουργεί",ed_compact:"Συμπαγής, για μισή στήλη",ed_section_reading:"Μεγάλος αριθμός και γραμμή",ed_reading:"Μεγάλος αριθμός (οντότητα, attribute ή none)",ed_reading_name:"Κείμενο κάτω από τον αριθμό",ed_info:"Δείξε και (οντότητες ή attributes)",ed_level:"Υπόλοιπο σε % (ένα φίλτρο)",ed_level_name:"Όνομα του ανταλλακτικού",ed_level_warn:"Προειδοποίηση στο ή κάτω από",ed_schedule_entity:"Πρόγραμμα",ed_warnings:"Προειδοποιήσεις (YAML)",ed_section_controls:"Χειριστήρια",ed_target:"Μπάρα στόχου",ed_mode_entity:"Λειτουργίες από",ed_modes:"Λειτουργίες (YAML)",ed_selects:"Λίστες επιλογής (YAML)",ed_section_vacuum:"Σκούπα",ed_map_entity:"Χάρτης",ed_map_style:"Χρώματα χάρτη",ed_map_calm:"Ήρεμα γκρι",ed_map_original:"Του χάρτη",ed_rooms:"Δωμάτια (YAML)",ed_room_entity:"Τρέχον δωμάτιο",ed_last_clean_entity:"Τελευταίο καθάρισμα",ed_wear:"Φθορά ανταλλακτικών (YAML)",ed_section_interactions:"Αλληλεπιδράσεις",ed_tap_action:"Πάτημα",ed_hold_action:"Παρατεταμένο πάτημα",ed_alerts:"Ειδοποιήσεις (YAML)",ed_alerts_hint:"Κάθε ειδοποίηση: entity, state (ή above / below), name, text, icon. Η κάρτα δείχνει μόνο όσες ισχύουν."},fr:{just_now:"à l'instant",unavailable:"Indisponible",missing_entity:"Entité introuvable : {entity}",to_target:"{state} jusqu'à {target}",drying:"Déshumidification",humidifying:"Humidification",next:"prochain {when}",last_clean:"dernier nettoyage {when}",speed:"Vitesse",swing:"Oscillation",preset:"Préréglage",battery:"Batterie",filter:"Filtre",side_brush:"Br. latérale",main_brush:"Br. principale",target:"Cible",lower:"Diminuer",raise:"Augmenter",room_now:"en cours",clean_all:"Tout nettoyer",clean_room:"Nettoyer : {room}",clean_rooms:"Nettoyer {n} pièces",pause:"Pause",resume:"Reprendre",dock:"Retour à la base",locate:"Localiser",map:"Carte",turn_on:"Allumer : {name}",turn_off:"Éteindre : {name}",alerts_none:"Rien à faire pour l'instant. La carte se masque sur le tableau de bord.",ed_entity:"Appareil",ed_name:"Nom",ed_icon:"Icône",ed_color:"Couleur en marche",ed_compact:"Compacte, pour une demi-colonne",ed_section_reading:"Grand nombre et ligne",ed_reading:"Grand nombre (entité, attribut ou none)",ed_reading_name:"Texte sous le nombre",ed_info:"Afficher aussi (entités ou attributs)",ed_level:"Reste en % (un filtre)",ed_level_name:"Nom de la pièce",ed_level_warn:"Avertir à ou sous",ed_schedule_entity:"Programme",ed_warnings:"Avertissements (YAML)",ed_section_controls:"Commandes",ed_target:"Curseur de cible",ed_mode_entity:"Modes de",ed_modes:"Modes (YAML)",ed_selects:"Listes déroulantes (YAML)",ed_section_vacuum:"Aspirateur",ed_map_entity:"Carte",ed_map_style:"Couleurs de la carte",ed_map_calm:"Gris calmes",ed_map_original:"Celles de la carte",ed_rooms:"Pièces (YAML)",ed_room_entity:"Pièce actuelle",ed_last_clean_entity:"Dernier nettoyage",ed_wear:"Usure des pièces (YAML)",ed_section_interactions:"Interactions",ed_tap_action:"Toucher",ed_hold_action:"Appui long",ed_alerts:"Alertes (YAML)",ed_alerts_hint:"Chaque alerte : entity, state (ou above / below), name, text, icon. La carte ne montre que celles qui sont vraies."}};function $r(e,t,i={}){const o=function(e){return(e?.locale?.language||e?.language||"en").split("-")[0]}(e);let n=xr[o]?.[t]??wr[t]??t;for(const[e,t]of Object.entries(i))n=n.replace(`{${e}}`,String(t));return n}function kr(e,t,i=Date.now()){const o=Date.parse(t);if(Number.isNaN(o))return"";const n=Math.round((o-i)/1e3);if(Math.abs(n)<45)return $r(e,"just_now");const a=new Intl.RelativeTimeFormat(e?.locale?.language||e?.language||"en",{numeric:"auto"}),r=[["day",86400],["hour",3600],["minute",60]];for(const[e,t]of r)if(Math.abs(n)>=t)return a.format(Math.round(n/t),e);return a.format(Math.round(n/60),"minute")}const Ar=r`
  :host {
    /* Shared Pulse token first (set by the Pulse theme), then Home Assistant's variable, then a literal. */
    --dpc-accent: var(--pulse-accent, var(--primary-color));
    --dpc-on-accent: var(--pulse-on-accent, var(--text-primary-color, #fff));
    --dpc-active: var(--pulse-active, var(--amber-color, #ffc107));
    --dpc-warn: var(--pulse-warn, var(--warning-color, #ffa600));
    --dpc-neutral-bg: var(--pulse-surface-neutral, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
    --dpc-neutral-bg-hover: var(--pulse-surface-neutral-hover, color-mix(in srgb, var(--primary-text-color) 9%, transparent));
    --dpc-neutral-strong: var(--pulse-surface-neutral-strong, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
    --dpc-track: color-mix(in srgb, var(--primary-text-color) 16%, transparent);
    --dpc-control-radius: var(--pulse-control-radius, var(--ha-card-features-border-radius, 12px));
    --dpc-gap: var(--pulse-gap, 12px);
    --dpc-pad: calc(var(--pulse-pad, 12px) + 4px);
    --dpc-glow: calc(var(--pulse-glow-alpha, 0.14) * 140%);
    --dpc-motion-fast: var(--pulse-motion-fast, 120ms);
    --dpc-motion-slow: var(--pulse-motion-slow, 250ms);
    --dpc-ease: var(--pulse-ease, ease);
    --c: var(--secondary-text-color);
    display: block;
  }
  :host([hidden]) {
    display: none;
  }
  ha-card {
    position: relative;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    padding: var(--dpc-pad);
    color: var(--primary-text-color);
  }
  /* The device's colour, softly, from the corner its icon sits in. */
  .glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    opacity: 0;
    background: radial-gradient(120% 130% at 0 0, color-mix(in srgb, var(--c) var(--dpc-glow), transparent), transparent 62%);
    transition: opacity var(--dpc-motion-slow) var(--dpc-ease);
  }
  .glow.on {
    opacity: 1;
  }
  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  button,
  select {
    font: inherit;
    color: inherit;
    -webkit-tap-highlight-color: transparent;
  }
  button {
    border: none;
    padding: 0;
    cursor: pointer;
    touch-action: manipulation;
  }
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--dpc-accent);
    outline-offset: 2px;
  }
  .icon {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    box-sizing: border-box;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--dpc-neutral-bg);
    color: var(--secondary-text-color);
    transition: background-color var(--dpc-motion-slow) var(--dpc-ease), color var(--dpc-motion-slow) var(--dpc-ease);
    --mdc-icon-size: 24px;
  }
  .on > .icon,
  .icon.on {
    color: var(--c);
    background: color-mix(in srgb, var(--c) 20%, transparent);
  }
  .name {
    font-size: 16px;
    line-height: 21px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .status {
    font-size: 13px;
    line-height: 17px;
    color: var(--secondary-text-color);
    margin-top: 1px;
    font-variant-numeric: tabular-nums;
  }
  .warn {
    color: var(--dpc-warn);
  }
  .x {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .missing {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--secondary-text-color);
  }
`,Sr=[Ar,r`
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      border-radius: var(--dpc-control-radius);
      user-select: none;
      -webkit-user-select: none;
    }
    .reading {
      flex: none;
      text-align: right;
    }
    .big {
      font-size: 34px;
      line-height: 34px;
      font-weight: 400;
      letter-spacing: -0.035em;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .big sup {
      font-size: 14px;
      line-height: 1;
      letter-spacing: 0;
      color: var(--secondary-text-color);
      vertical-align: top;
      position: relative;
      top: 3px;
      margin-left: 2px;
    }
    .big.text {
      font-size: 20px;
      letter-spacing: -0.01em;
    }
    .reading .status {
      font-size: 12px;
      margin-top: 2px;
    }

    /* ---- Target ---- */
    .target {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 16px;
    }
    .round {
      flex: none;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--dpc-neutral-bg);
      transition: background-color var(--dpc-motion-fast) var(--dpc-ease), transform var(--dpc-motion-fast) var(--dpc-ease);
      --mdc-icon-size: 22px;
    }
    .round:hover,
    .mode:hover,
    .room:hover,
    .pick:hover {
      background: var(--dpc-neutral-bg-hover);
    }
    .round:active,
    .mode:active,
    .go:active {
      transform: scale(0.96);
    }
    .slider {
      position: relative;
      flex: 1;
      min-width: 0;
      height: 48px;
      cursor: pointer;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
      border-radius: 10px;
    }
    .rail {
      position: absolute;
      left: 10px;
      right: 10px;
      top: 0;
      bottom: 0;
    }
    .line,
    .fill {
      position: absolute;
      top: 29px;
      height: 6px;
      border-radius: 3px;
    }
    .line {
      left: -10px;
      right: -10px;
      background: var(--dpc-track);
    }
    .fill {
      background: var(--k);
      opacity: 0.9;
    }
    .now {
      position: absolute;
      top: 26px;
      width: 3px;
      height: 12px;
      margin-left: -1.5px;
      border-radius: 2px;
      background: var(--primary-text-color);
    }
    .knob {
      position: absolute;
      top: 22px;
      width: 20px;
      height: 20px;
      margin-left: -10px;
      box-sizing: border-box;
      border-radius: 50%;
      border: 5px solid var(--k);
      background: var(--primary-background-color);
      transition: transform var(--dpc-motion-fast) var(--dpc-ease);
    }
    .dragging .knob {
      transform: scale(1.25);
    }
    .goal {
      position: absolute;
      top: 1px;
      transform: translateX(-50%);
      font-size: 13px;
      line-height: 18px;
      font-weight: 600;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    /* ---- Modes ---- */
    .modes {
      display: grid;
      gap: 6px;
      margin-top: 12px;
    }
    .mode {
      min-width: 0;
      min-height: 54px;
      padding: 0 2px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 16px;
      letter-spacing: -0.02em;
      transition: background-color var(--dpc-motion-slow) var(--dpc-ease), color var(--dpc-motion-slow) var(--dpc-ease),
        transform var(--dpc-motion-fast) var(--dpc-ease);
      --mdc-icon-size: 20px;
    }
    .mode span {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .mode.active {
      letter-spacing: -0.035em;
    }
    .mode.active,
    .room.active {
      background: var(--dpc-neutral-strong);
      color: var(--primary-text-color);
      font-weight: 600;
    }
    .on .mode.active ha-icon,
    .room.active ha-icon {
      color: var(--c);
    }
    .pending ha-icon {
      animation: dpc-breathe 900ms var(--dpc-ease) infinite alternate;
    }
    @keyframes dpc-breathe {
      to {
        opacity: 0.35;
      }
    }

    /* ---- Drop-downs ---- */
    .picks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
      margin-top: 6px;
    }
    .pick {
      position: relative;
      min-width: 0;
      height: 44px;
      box-sizing: border-box;
      padding: 0 10px 0 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      color: var(--secondary-text-color);
      font-size: 13px;
      --mdc-icon-size: 18px;
    }
    .pick:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
    .pick:focus-within {
      outline: 2px solid var(--dpc-accent);
    }
    /* The label gives way whole when there is no room for both: it wraps out of the one visible line. */
    .pick .text {
      flex: 1;
      min-width: 0;
      height: 20px;
      line-height: 20px;
      display: flex;
      flex-flow: row-reverse wrap;
      justify-content: space-between;
      gap: 0 8px;
      overflow: hidden;
      white-space: nowrap;
    }
    .pick b {
      max-width: 100%;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pick select {
      position: absolute;
      inset: 0;
      width: 100%;
      opacity: 0;
      cursor: pointer;
      font-size: 16px; /* smaller makes iOS zoom in */
    }
    .pick option {
      color: var(--primary-text-color);
      background: var(--card-background-color);
    }

    /* ---- Switch ---- */
    .switch {
      flex: none;
      width: 52px;
      height: 44px;
      background: none;
      display: grid;
      align-items: center;
    }
    .switch i {
      display: block;
      width: 52px;
      height: 30px;
      box-sizing: border-box;
      padding: 4px;
      border-radius: 15px;
      background: var(--dpc-track);
      transition: background-color var(--dpc-motion-slow) var(--dpc-ease);
    }
    .switch i::after {
      content: "";
      display: block;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: var(--secondary-text-color);
      transition: transform var(--dpc-motion-slow) var(--dpc-ease), background-color var(--dpc-motion-slow) var(--dpc-ease);
    }
    .switch[aria-checked="true"] i {
      background: var(--c);
    }
    .switch[aria-checked="true"] i::after {
      transform: translateX(22px);
      background: var(--primary-background-color);
    }

    /* ---- Compact ---- */
    .compact .head {
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0;
    }
    .compact .icon {
      width: 52px;
      height: 52px;
    }
    .compact .icon.ring {
      background: none;
    }
    .icon svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
      fill: none;
      stroke-width: 3.5;
      stroke-linecap: round;
    }
    .icon svg .all {
      stroke: var(--dpc-track);
    }
    .icon svg .left {
      stroke: currentColor;
    }
    .icon svg.low .left {
      stroke: var(--dpc-warn);
    }
    .compact .big {
      font-size: 30px;
    }
    .compact .x {
      order: 3;
      flex: 1 0 100%;
      margin-top: 10px;
      min-height: 58px;
    }
    /* Two side by side stay level, whatever their lines need. */
    .body.compact {
      height: 100%;
    }
    .compact .modes {
      margin-top: auto;
      padding-top: 12px;
    }
    .compact .name {
      font-size: 15px;
    }
    .compact .mode {
      min-height: 44px;
    }

    /* ---- Vacuum ---- */
    .clean {
      display: grid;
      grid-template-columns: minmax(104px, 34%) 1fr;
      gap: 12px;
      margin-top: 14px;
    }
    .clean.no-map {
      grid-template-columns: 1fr;
    }
    .map {
      position: relative;
      min-height: 200px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      overflow: hidden;
    }
    .map img {
      position: absolute;
      inset: 8px;
      width: calc(100% - 16px);
      height: calc(100% - 16px);
      object-fit: contain;
    }
    .map.calm img {
      filter: grayscale(1) contrast(1.1);
      opacity: 0.55;
    }
    .map.calm.dark img {
      filter: grayscale(1) brightness(1.55) contrast(0.85);
      opacity: 0.8;
    }
    .rooms {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .room {
      flex: 1;
      min-height: 44px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 12px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      color: var(--secondary-text-color);
      font-size: 14px;
      text-align: left;
      transition: background-color var(--dpc-motion-slow) var(--dpc-ease);
      --mdc-icon-size: 18px;
    }
    .room span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .room small {
      margin-left: auto;
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .run {
      display: flex;
      gap: 6px;
      margin-top: 14px;
    }
    .go {
      flex: 1;
      min-width: 0;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-accent);
      color: var(--dpc-on-accent);
      font-size: 14px;
      font-weight: 600;
      transition: transform var(--dpc-motion-fast) var(--dpc-ease);
      --mdc-icon-size: 20px;
    }
    .run .round {
      width: 48px;
      height: 48px;
      border-radius: var(--dpc-control-radius);
    }
    .wear {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
      gap: 14px;
      margin-top: 16px;
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .wear div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0 4px;
      min-width: 0;
    }
    .wear span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .wear b {
      font-weight: 500;
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .wear i {
      grid-column: 1 / -1;
      height: 4px;
      margin-top: 6px;
      border-radius: 2px;
      background: var(--dpc-track);
      overflow: hidden;
    }
    .wear i::after {
      content: "";
      display: block;
      width: var(--w);
      height: 100%;
      border-radius: 2px;
      background: var(--secondary-text-color);
    }
    .wear .low b {
      color: var(--dpc-warn);
    }
    .wear .low i::after {
      background: var(--dpc-warn);
    }

    @media (prefers-reduced-motion: reduce) {
      * ,
      *::after {
        transition: none !important;
        animation: none !important;
      }
    }
  `],Cr=[Ar,r`
    :host {
      --c: var(--dpc-warn);
    }
    .alert {
      width: 100%;
      min-height: 44px;
      display: flex;
      align-items: center;
      gap: 12px;
      background: none;
      text-align: left;
      border-radius: var(--dpc-control-radius);
    }
    .alert + .alert {
      margin-top: 21px;
    }
    .alert + .alert::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      height: 1px;
      transform: translateY(-33px);
      background: var(--divider-color);
    }
  `];const Er={compact:!1,target:!0,map_style:"calm",level_warn:10};function Mr(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>null!=t&&""!==t&&Er[e]!==t))}const Nr=r`
  :host {
    display: block;
  }
  .hint {
    margin: 0 0 12px;
    font-size: 13px;
    color: var(--secondary-text-color);
  }
`;class Tr extends le{constructor(){super(...arguments),this._ready=!1,this._hint="",this._t=e=>$r(this.hass,e),this._label=e=>{const t=`ed_${e.name}`,i=this._t(t);return i===t?e.name:i}}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form")||!customElements.get("ha-selector"))try{const e=await(window.loadCardHelpers?.()),t=await(e?.createCardElement({type:"entities",entities:[]}));await(t?.constructor?.getConfigElement?.())}catch{}}().then(()=>this._ready=!0)}setConfig(e){this._config=e}_changed(e){var t,i,o;e.stopPropagation(),this._config={...Mr(e.detail.value),type:this._config.type},t=this,i="config-changed",o={config:this._config},t.dispatchEvent(new CustomEvent(i,{detail:o,bubbles:!0,composed:!0}))}render(){return this.hass&&this._config&&this._ready?W`${this._hint?W`<p class="hint">${this._t(this._hint)}</p>`:G}
      <ha-form
        .hass=${this.hass}
        .data=${this._data()}
        .schema=${this._schema()}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>`:G}_data(){return this._config}}Tr.styles=Nr,e([he({attribute:!1})],Tr.prototype,"hass",void 0),e([me()],Tr.prototype,"_config",void 0),e([me()],Tr.prototype,"_ready",void 0);const zr=(...e)=>({entity:e.length?{filter:e.map(e=>({domain:e}))}:{}}),Pr={object:{}};customElements.get("device-pulse-card-editor")||customElements.define("device-pulse-card-editor",class extends Tr{_data(){return{...Er,...this._config}}_schema(){const e=this._t,t=Ra(String(this._config.entity??"")),i=(t,i,o)=>({type:"expandable",name:"",title:e(t),icon:i,flatten:!0,schema:o}),o=[..."climate"===t||"humidifier"===t?[{name:"target",selector:{boolean:{}}}]:[],{name:"mode_entity",selector:zr("select","input_select","climate","humidifier","fan")},{name:"modes",selector:Pr},{name:"selects",selector:Pr}],n=[{name:"map_entity",selector:zr("camera","image")},{name:"map_style",selector:{select:{mode:"dropdown",options:["calm","original"].map(t=>({value:t,label:e(`ed_map_${t}`)}))}}},{name:"rooms",selector:Pr},{name:"room_entity",selector:zr("sensor")},{name:"last_clean_entity",selector:zr("sensor")},{name:"wear",selector:Pr}];return[{name:"entity",required:!0,selector:zr("climate","humidifier","fan","vacuum","switch","input_boolean","light")},{name:"name",selector:{text:{}}},{type:"grid",name:"",flatten:!0,schema:[{name:"icon",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}}]},{name:"compact",selector:{boolean:{}}},i("ed_section_reading","mdi:numeric",[{name:"reading",selector:{text:{}}},{name:"reading_name",selector:{text:{}}},{name:"info",selector:{text:{multiple:!0}}},{name:"level",selector:{text:{}}},{name:"level_name",selector:{text:{}}},{name:"level_warn",selector:{number:{min:0,max:100,mode:"box",unit_of_measurement:"%"}}},{name:"schedule_entity",selector:zr("switch","schedule")},{name:"warnings",selector:Pr}]),"vacuum"===t?i("ed_section_vacuum","mdi:robot-vacuum",n):i("ed_section_controls","mdi:tune-variant",o),i("ed_section_interactions","mdi:gesture-tap",[{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}}])]}}),customElements.get("device-pulse-alerts-card-editor")||customElements.define("device-pulse-alerts-card-editor",class extends Tr{constructor(){super(...arguments),this._hint="ed_alerts_hint"}_schema(){return[{name:"alerts",selector:Pr}]}});class Or extends le{constructor(){super(...arguments),this.preview=!1,this.connectedWhileHidden=!0}static getConfigElement(){return document.createElement("device-pulse-alerts-card-editor")}static getStubConfig(){return{alerts:[]}}setConfig(e){if(!e||!Array.isArray(e.alerts))throw new Error("`alerts` must be a list");for(const t of e.alerts){if(!t||"object"!=typeof t||!t.entity||!t.name)throw new Error("Every alert needs an `entity` and a `name`");if(void 0===t.state&&void 0===t.above&&void 0===t.below)throw new Error("Every alert needs a `state`, `above` or `below`")}this._config={...e}}getCardSize(){return this.hidden?0:1+(this.hass&&this._config?cr(this.hass,this._config.alerts).length:0)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._ticker=window.setInterval(()=>this.requestUpdate(),6e4)}disconnectedCallback(){super.disconnectedCallback(),this._ticker&&window.clearInterval(this._ticker)}shouldUpdate(e){if(!e.has("hass")||e.size>1)return!0;const t=e.get("hass");return!t||!this.hass||t.locale!==this.hass.locale||t.themes!==this.hass.themes||(this._config?.alerts??[]).some(e=>t.states[e.entity]!==this.hass.states[e.entity])}willUpdate(){if(!this.hass||!this._config)return;const e=!this.preview&&!cr(this.hass,this._config.alerts).length;e!==this.hidden&&(this.hidden=e,this.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:!e},bubbles:!0,composed:!0})))}render(){const e=this.hass;if(!e||!this._config)return G;const t=cr(e,this._config.alerts);return t.length?W`<ha-card>
      <div class="glow on"></div>
      <div class="body">${t.map(t=>this._renderAlert(e,t))}</div>
    </ha-card>`:W`<ha-card><div class="missing">${$r(e,"alerts_none")}</div></ha-card>`}_renderAlert(e,t){const i=(e=>void 0!==e.state&&!e.attribute)(t)?kr(e,e.states[t.entity].last_changed):"",o=[t.text,i].filter(Boolean).join(" · ");return W`<button class="alert" @click=${()=>this._tap(t)}>
      <div class="icon on"><ha-icon .icon=${t.icon??"mdi:alert-circle-outline"}></ha-icon></div>
      <div class="x">
        <div class="name">${t.name}</div>
        ${o?W`<div class="status">${o}</div>`:G}
      </div>
    </button>`}_tap(e){const t={entity:e.entity,tap_action:e.tap_action??{action:"more-info"}};this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:t,action:"tap"}}))}}Or.styles=Cr,e([he({attribute:!1})],Or.prototype,"hass",void 0),e([he({type:Boolean})],Or.prototype,"preview",void 0),e([me()],Or.prototype,"_config",void 0),customElements.get("device-pulse-alerts-card")||(customElements.define("device-pulse-alerts-card",Or),window.customCards=window.customCards||[],window.customCards.push({type:"device-pulse-alerts-card",name:"Device Pulse Alerts",description:"What needs you: a full tank, a worn filter. Hidden while there is nothing to do.",preview:!1}));const Lr=["climate","humidifier","fan","vacuum","switch","input_boolean","light"];class Dr extends le{constructor(){super(...arguments),this._picked=new Set,this._watched=new Set,this._pending=new Map,this._t=(e,t)=>$r(this.hass,e,t)}static getConfigElement(){return document.createElement("device-pulse-card-editor")}static getStubConfig(e){const t=Object.keys(e?.states??{});for(const i of Lr){const o=t.find(t=>t.startsWith(`${i}.`)&&!e?.entities?.[t]?.hidden);if(o)return{entity:o}}return{entity:""}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(!e.entity||"string"!=typeof e.entity)throw new Error("`entity` is required");if(!Lr.includes(Ra(e.entity)))throw new Error(`\`entity\` must be one of: ${Lr.join(", ")}`);for(const t of["modes","selects","info","warnings","rooms","wear"])if(void 0!==e[t]&&!Array.isArray(e[t]))throw new Error(`\`${t}\` must be a list`);for(const t of e.warnings??[])if(!t||"object"!=typeof t||!t.text)throw new Error("Every warning needs a `text`");this._config&&this._config.entity!==e.entity&&(this._picked=new Set),this._config={...e},this._watched=function(e){const t=new Set([e.entity]),i=e=>e&&Ya(e)&&t.add(e);return[e.reading,e.mode_entity,e.level,e.schedule_entity,e.map_entity,e.room_entity,e.last_clean_entity].forEach(i),(e.info??[]).forEach(i),(e.selects??[]).forEach(i),(e.warnings??[]).forEach(e=>i(e?.entity)),(e.wear??[]).forEach(e=>i("string"==typeof e?e:e?.source)),t}(e),this._clearPending()}getCardSize(){return{climate:5,humidifier:4,vacuum:8,fan:3}[Ra(this._config?.entity??"")]??1}getGridOptions(){return{columns:this._config?.compact?6:12,min_columns:this._config?.compact?5:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._ticker=window.setInterval(()=>{(this._config?.last_clean_entity||this._config?.schedule_entity)&&this.requestUpdate()},6e4)}disconnectedCallback(){super.disconnectedCallback(),this._ticker&&window.clearInterval(this._ticker),this._drag=void 0,this._clearPending()}shouldUpdate(e){if(!this._config)return!1;if(!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),i=this.hass;if(!t||!i)return!0;if(t.areas!==i.areas||t.locale!==i.locale||t.language!==i.language||t.themes!==i.themes)return!0;if(t.formatEntityState!==i.formatEntityState)return!0;for(const e of this._watched)if(t.states[e]!==i.states[e])return!0;return!1}willUpdate(){for(const[e,t]of this._pending){const i=this.hass?.states[t.entity];i===t.snapshot||i&&!this._confirmed(e,t,i)||(window.clearTimeout(t.timer),this._pending.delete(e))}}_confirmed(e,t,i){return"target"===e?Za(i,{})?.value===t.value:"power"===e?"off"===i.state==("off"===t.value):"mode"===e?[i.state,i.attributes.mode,i.attributes.preset_mode].includes(t.value):i.attributes[e]===t.value||i.state===t.value}render(){const e=this.hass,t=this._config;if(!e||!t)return G;const i=e.states[t.entity];if(!i)return W`<ha-card
        ><div class="missing"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._t("missing_entity",{entity:t.entity})}</div></ha-card
      >`;const o=Ba(i),n=Za(i,t),a=n?this._drag??Number(this._pending.get("target")?.value??n.value):void 0,r=function(e,t){if("none"===t.reading)return;const i=e.states[t.entity],o=t.reading??Ja[Ra(t.entity)];if(!o||!i)return;const n=Va(e,i,o);if(void 0===n)return;const a=Ga(n);let r="";return Ya(o)?r=String(e.states[o].attributes.unit_of_measurement??"").replace(/^°[CF]$/,"°"):/humidity|percentage|battery/.test(o)?r="%":/temperature/.test(o)&&(r="°"),{value:void 0===a?Xa(e,i,o):Ka(e,a),unit:r,number:a,source:o}}(e,t),s="vacuum"===Ra(t.entity);return W`<ha-card style=${ke({"--c":_r(i,t.color)})}>
      <div class=${be({glow:!0,on:o})}></div>
      <div class=${be({body:!0,on:o,compact:!!t.compact})}>
        ${this._renderHead(i,o,r,a)} ${n?this._renderTarget(n,a,r,o):G}
        ${s?this._renderVacuum(i):W`${this._renderModes()}${this._renderSelects()}`}
      </div>
    </ha-card>`}_name(e){return this._config.name??String(e.attributes.friendly_name??e.entity_id)}_status(e,t){const i=this.hass,o=this._config,n=[{text:lr(i,o,this._t,t)}];if(qa(e))return n;if(Fa(o.entity)&&"on"===e.state&&n.push({text:kr(i,e.last_changed)}),o.schedule_entity&&"off"===e.state){const e=function(e,t,i=Date.now()){const o="string"==typeof t?Date.parse(t):NaN;if(Number.isNaN(o)||o<i)return"";const n=e.locale?.language||e.language||"en",a="server"===e.locale?.time_zone?e.config?.time_zone:void 0,r=e=>new Intl.DateTimeFormat("en-CA",{timeZone:a,dateStyle:"short"}).format(e),s=e.locale?.time_format;return new Intl.DateTimeFormat(n,{timeZone:a,hour:"2-digit",minute:"2-digit",..."24"===s?{hourCycle:"h23"}:"12"===s?{hour12:!0}:{},...r(o)===r(i)?{}:o-i<5184e5?{weekday:"short"}:{day:"numeric",month:"short"}}).format(o)}(i,i.states[o.schedule_entity]?.attributes.next_trigger);e&&n.push({text:this._t("next",{when:e})})}if("vacuum"===Ra(o.entity)){const t=o.last_clean_entity?i.states[o.last_clean_entity]:void 0,a=t&&!Ba(e)?kr(i,t.state):"";a&&n.push({text:this._t("last_clean",{when:a})});const r=pr(i,o).find(e=>e.now);r&&n.push({text:r.name})}const a=dr(i,o);if(a){const e=`${o.level_name??this._t("filter")} ${Ka(i,a.value,1)}%`;n.push({text:e,warn:a.low})}for(const t of o.info??[]){const o=Xa(i,e,t);o&&n.push({text:o})}for(const e of o.warnings??[])sr(i,e,o.entity)&&n.push({text:e.text,warn:!0});return n}_renderHead(e,t,i,o){const n=this.hass,a=this._config,r=this._name(e),s=this._status(e,o),c=function(e){if(!e||qa(e))return;const t=Ra(e.entity_id);if("climate"===t){if(!(384&~(Number(e.attributes.supported_features)||0)))return{domain:t,service:"off"===e.state?"turn_on":"turn_off",data:{},entity:e.entity_id};const i=e.attributes.hvac_modes??[],o="off"===e.state?i.find(e=>"off"!==e):i.includes("off")?"off":void 0;return o?{domain:t,service:"set_hvac_mode",data:{hvac_mode:o},entity:e.entity_id}:void 0}return"humidifier"===t||"fan"===t||Ua.has(t)?{domain:t,service:"off"===e.state?"turn_on":"turn_off",data:{},entity:e.entity_id}:void 0}(e),l=Fa(a.entity),d=a.compact?dr(n,a):void 0,u="on"===(this._pending.get("power")?.value??e.state),p=a.compact&&s.length>1?[s.slice(0,1),s.slice(1)]:[s];return W`<div
      class=${be({head:!0,on:t})}
      role="button"
      tabindex="0"
      aria-label=${[r,...s.map(e=>e.text)].join(", ")}
      ${yr({hasHold:!0})}
      @dpc-action=${e=>this._headAction(e.detail.action)}
    >
      <button
        class=${be({icon:!0,on:t,ring:!!d,pending:this._pending.has("power")})}
        aria-label=${c?this._t(c.service.endsWith("off")||"off"===c.data.hvac_mode?"turn_off":"turn_on",{name:r}):r}
        ${yr({})}
        @pointerdown=${jr}
        @pointerup=${jr}
        @keydown=${jr}
        @click=${jr}
        @dpc-action=${()=>c?this._toggle(e,c):this._headAction("tap")}
      >
        ${d?B`<svg viewBox="0 0 52 52" class=${d.low?"low":""} aria-hidden="true">
              <circle class="all" cx="26" cy="26" r="23.5"></circle>
              ${d.value>0?B`<circle class="left" cx="26" cy="26" r="23.5" pathLength="100" stroke-dasharray="${d.value} 100"></circle>`:G}
            </svg>`:G}
        ${a.icon?W`<ha-icon .icon=${a.icon}></ha-icon>`:W`<ha-state-icon .hass=${n} .stateObj=${e}></ha-state-icon>`}
      </button>
      <div class="x">
        <div class="name">${r}</div>
        ${p.map(e=>W`<div class="status">${e.map((e,t)=>W`${t?" · ":""}<span class=${e.warn?"warn":""}>${e.text}</span>`)}</div>`)}
      </div>
      ${i?W`<div class="reading">
            <div class=${be({big:!0,text:void 0===i.number})}>
              ${i.value}${i.unit&&i.unit.length<=2?W`<sup>${i.unit}</sup>`:G}
            </div>
            ${this._readingName(i)}
          </div>`:G}
      ${l?W`<button
            class="switch"
            role="switch"
            aria-checked=${u?"true":"false"}
            aria-label=${r}
            ?disabled=${!c}
            @pointerdown=${jr}
            @pointerup=${jr}
            @keydown=${jr}
            @click=${t=>{jr(t),c&&this._toggle(e,c)}}
          >
            <i></i>
          </button>`:G}
    </div>`}_readingName(e){const t="vacuum"===Ra(this._config.entity)&&!this._config.reading,i=[this._config.reading_name??(t?this._t("battery"):""),e.unit.length>2?e.unit:""].filter(Boolean).join(" ");return i?W`<div class="status">${i}</div>`:G}_renderTarget(e,t,i,o){const n=this.hass,a=er(e,t),r="%"===e.unit?"%"===i?.unit:"°"===i?.unit,s=void 0!==i?.number&&r?er(e,i.number):void 0,c=`${Ka(n,t,e.step)}${e.unit}`;return W`<div class="target" style=${ke({"--k":o?"var(--c)":"var(--secondary-text-color)"})}>
      <button class="round" aria-label=${this._t("lower")} @click=${()=>this._nudgeTarget(e,t,-1)}><ha-icon icon="mdi:minus"></ha-icon></button>
      <div
        class=${be({slider:!0,dragging:void 0!==this._drag})}
        role="slider"
        tabindex="0"
        aria-label=${this._t("target")}
        aria-valuemin=${e.min}
        aria-valuemax=${e.max}
        aria-valuenow=${t}
        aria-valuetext=${c}
        @pointerdown=${t=>this._dragStart(t,e)}
        @pointermove=${t=>this._dragMove(t,e)}
        @pointerup=${()=>this._dragEnd(e)}
        @pointercancel=${()=>this._drag=void 0}
        @keydown=${i=>this._sliderKey(i,e,t)}
      >
        <div class="rail">
          <div class="line"></div>
          ${void 0!==s?W`<div class="fill" style=${ke({left:`${Math.min(a,s)}%`,width:`${Math.abs(a-s)}%`})}></div>
                <div class="now" style=${ke({left:`${s}%`})}></div>`:G}
          <div class="knob" style=${ke({left:`${a}%`})}></div>
          <div class="goal" style=${ke({left:`${a}%`})}>${c}</div>
        </div>
      </div>
      <button class="round" aria-label=${this._t("raise")} @click=${()=>this._nudgeTarget(e,t,1)}><ha-icon icon="mdi:plus"></ha-icon></button>
    </div>`}_renderModes(){const e=this._config,t=function(e,t,i){const o=ar(t),n=o?e.states[o]:void 0,a=o?ir[Ra(o)]:void 0;if(!n||!a||qa(n))return[];const r=Array.isArray(n.attributes[a.list])?n.attributes[a.list].map(String):[],s=t.modes?t.modes.map(e=>"string"==typeof e?{option:e}:e).filter(e=>r.includes(e.option)):r.filter(e=>"off"!==e).map(e=>({option:e})),c=i??String(a.current?n.attributes[a.current]??"":n.state);return s.map(t=>{return{option:t.option,name:t.name??nr(e,n,t.option,a.current),icon:t.icon??(i=t.option,tr.find(([e])=>e.test(i))?.[1]??"mdi:tune-variant"),active:t.option===c};var i})}(this.hass,e,this._pending.get("mode")?.value);if(!t.length)return G;const i=!e.compact;return W`<div class="modes" style=${ke({"grid-template-columns":`repeat(${gr(t.length)}, minmax(0, 1fr))`})}>
      ${t.map(e=>W`<button
          class=${be({mode:!0,active:e.active,pending:e.active&&this._pending.has("mode")})}
          title=${e.name}
          aria-label=${e.name}
          aria-pressed=${e.active?"true":"false"}
          @click=${()=>this._setMode(e)}
        >
          <ha-icon .icon=${e.icon}></ha-icon>${i?W`<span>${e.name}</span>`:G}
        </button>`)}
    </div>`}_renderSelects(){const e=function(e,t){const i=e.states[t.entity];if(!i||qa(i))return[];const o="climate"===Ra(t.entity),n=t.selects??(o?["fan_mode","swing_mode"]:[]),a=[];for(const r of n)if(Ya(r)){const t=e.states[r],i=Ra(r);if(!t||qa(t)||!ir[i]||"option"!==ir[i].field)continue;const o=t.attributes.options??[];a.push({key:r,name:String(t.attributes.friendly_name??r),icon:String(t.attributes.icon??"mdi:form-dropdown"),value:t.state,options:o.map(i=>({value:i,name:nr(e,t,i)})),call:e=>({domain:i,service:"select_option",data:{option:e},entity:r})})}else if(o&&rr[r]){const o=rr[r],n=i.attributes[o.list];if(!Array.isArray(n)||!n.length)continue;a.push({key:r,label:o.label,icon:o.icon,value:String(i.attributes[r]??""),options:n.map(t=>({value:String(t),name:nr(e,i,String(t),r)})),call:e=>({domain:"climate",service:`set_${r}`,data:{[r]:e},entity:t.entity})})}return a}(this.hass,this._config);return e.length?W`<div class="picks">
      ${e.map(e=>{const t=String(this._pending.get(e.key)?.value??e.value),i=e.label?this._t(e.label):e.name??e.key;return W`<label class="pick">
          <ha-icon .icon=${e.icon}></ha-icon><span class="text"
            ><b>${e.options.find(e=>e.value===t)?.name??t}</b><span>${i}</span></span
          ><ha-icon icon="mdi:chevron-down"></ha-icon>
          <select aria-label=${i} @change=${t=>this._setSelect(e,t.target.value)}>
            ${e.options.map(e=>W`<option value=${e.value} .selected=${e.value===t}>${e.name}</option>`)}
          </select>
        </label>`})}
    </div>`:G}_renderVacuum(e){const t=this.hass,i=this._config,o=pr(t,i),n=function(e,t){const i=t?e.states[t]:void 0,o=i&&!qa(i)?i.attributes.entity_picture:void 0;if("string"!=typeof o||!o)return;if(o.startsWith("data:"))return o;const n=`${o}${o.includes("?")?"&":"?"}v=${Date.parse(i.last_updated)||0}`;return o.startsWith("/")&&e.hassUrl?e.hassUrl(n):n}(t,i.map_entity),a=function(e,t,i){const o=e.states[t.entity];if(!o||"vacuum"!==Ra(t.entity))return[];const n=t.wear?t.wear.map(e=>"string"==typeof e?{source:e,name:void 0}:e):mr.map(([e])=>({source:e,name:void 0})),a=[];for(const t of n){const n=Ga(Va(e,o,t.source));if(void 0===n)continue;const r=mr.find(([e])=>e===t.source)?.[1],s=t.name??(r?i(r):String(e.states[t.source]?.attributes.friendly_name??or(t.source)));a.push({name:s,value:Math.min(100,Math.max(0,n)),low:n<=10})}return a}(t,i,this._t),r=o.filter(e=>this._picked.has(e.area)),s=function(e,t){return"cleaning"===e.state?"pause":"paused"!==e.state||t?t?"clean_rooms":"clean_all":"resume"}(e,r.length),c="clean_rooms"===s&&1===r.length?this._t("clean_room",{room:r[0].name}):this._t(s,{n:r.length}),l=qa(e);return W`
      ${n||o.length?W`<div class=${be({clean:!0,"no-map":!n||!o.length})}>
            ${n?W`<button class=${be({map:!0,calm:"original"!==i.map_style,dark:!!t.themes?.darkMode})} aria-label=${this._t("map")} @click=${()=>this._moreInfo(i.map_entity)}>
                  <img src=${n} alt="" />
                </button>`:G}
            ${o.length?W`<div class="rooms">${o.map(e=>this._renderRoom(e))}</div>`:G}
          </div>`:G}
      <div class="run">
        <button class="go" ?disabled=${l} @click=${()=>this._run(s,r)}>
          <ha-icon .icon=${"pause"===s?"mdi:pause":"mdi:play"}></ha-icon>${c}
        </button>
        <button class="round" title=${this._t("dock")} aria-label=${this._t("dock")} ?disabled=${l} @click=${()=>this._call(hr(i.entity,"dock"))}>
          <ha-icon icon="mdi:home-import-outline"></ha-icon>
        </button>
        <button class="round" title=${this._t("locate")} aria-label=${this._t("locate")} ?disabled=${l} @click=${()=>this._call(hr(i.entity,"locate"))}>
          <ha-icon icon="mdi:map-marker-radius"></ha-icon>
        </button>
      </div>
      ${a.length?W`<div class="wear">
            ${a.map(e=>W`<div class=${e.low?"low":""} style=${ke({"--w":`${e.value}%`})}><span>${e.name}</span><b>${Ka(t,e.value,1)}%</b><i></i></div>`)}
          </div>`:G}
    `}_renderRoom(e){const t=this._picked.has(e.area);return W`<button class=${be({room:!0,active:t||e.now})} aria-pressed=${t?"true":"false"} @click=${()=>this._pick(e.area)}>
      <ha-icon .icon=${e.icon}></ha-icon><span>${e.name}</span>${e.now?W`<small>${this._t("room_now")}</small>`:G}
    </button>`}_dragStart(e,t){0===e.button&&(e.currentTarget.setPointerCapture(e.pointerId),this._drag=this._valueAt(e,t))}_dragMove(e,t){void 0!==this._drag&&(this._drag=this._valueAt(e,t))}_dragEnd(e){if(void 0===this._drag)return;const t=this._drag;this._drag=void 0,this._setTarget(e,t)}_valueAt(e,t){const i=e.currentTarget.querySelector(".rail").getBoundingClientRect();return Qa(t,t.min+Math.min(1,Math.max(0,(e.clientX-i.left)/i.width))*(t.max-t.min))}_sliderKey(e,t,i){const o={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(o)this._nudgeTarget(t,i,o);else if("Home"===e.key)this._setTarget(t,t.min,700);else{if("End"!==e.key)return;this._setTarget(t,t.max,700)}e.preventDefault()}_nudgeTarget(e,t,i){this._setTarget(e,Qa(e,t+i*e.step),700)}_setTarget(e,t,i=0){const o=this._config.entity;this._nudge&&window.clearTimeout(this._nudge),this._nudge=void 0,this._setPending("target",t,o);const n=()=>{this._nudge=void 0,this._call({domain:e.service[0],service:e.service[1],data:{[e.field]:t},entity:o},"target")};i?this._nudge=window.setTimeout(n,i):n()}_setMode(e){const t=ar(this._config),i=function(e,t,i){const o=Ra(e),n=ir[o];if(n&&(!i||"climate"===o))return{domain:o,service:n.service,data:{[n.field]:i?"off":t},entity:e}}(t,e.option,e.active);i&&(this._setPending("mode",e.active?"off":e.option,t),this._call(i,"mode"))}_setSelect(e,t){const i=e.call(t);this._setPending(e.key,t,i.entity),this._call(i,e.key)}_toggle(e,t){this._setPending("power","off"===e.state?"on":"off",e.entity_id),this._call(t,"power")}_pick(e){const t=new Set(this._picked);t.delete(e)||t.add(e),this._picked=t}_run(e,t){this._call(hr(this._config.entity,e,t.map(e=>e.area))),"clean_rooms"===e&&(this._picked=new Set)}async _call(e,t){try{await this.hass.callService(e.domain,e.service,e.data,{entity_id:e.entity})}catch{const e=t?this._pending.get(t):void 0;e&&(window.clearTimeout(e.timer),this._pending.delete(t)),this.requestUpdate()}}_setPending(e,t,i){const o=this._pending.get(e);o&&window.clearTimeout(o.timer);const n=window.setTimeout(()=>{this._pending.delete(e),this.requestUpdate()},8e3);this._pending.set(e,{value:t,entity:i,snapshot:this.hass?.states[i],timer:n}),this.requestUpdate()}_clearPending(){this._nudge&&window.clearTimeout(this._nudge),this._nudge=void 0;for(const e of this._pending.values())window.clearTimeout(e.timer);this._pending.clear()}_moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}_headAction(e){const t=this._config,i={action:"more-info"},o={entity:t.entity,tap_action:t.tap_action??i,hold_action:t.hold_action??i};this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:o,action:e}}))}}function jr(e){e.stopPropagation()}Dr.styles=Sr,e([he({attribute:!1})],Dr.prototype,"hass",void 0),e([me()],Dr.prototype,"_config",void 0),e([me()],Dr.prototype,"_drag",void 0),e([me()],Dr.prototype,"_picked",void 0),customElements.get("device-pulse-card")||(customElements.define("device-pulse-card",Dr),window.customCards=window.customCards||[],window.customCards.push({type:"device-pulse-card",name:"Device Pulse Card",description:"One device in full: an air conditioner, dehumidifier, purifier, vacuum or switch, with its reading, target and modes.",preview:!0}));console.info("%c PULSE-CARDS %c v1.5.0 ","color:#fff;background:#03a9f4;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#03a9f4;background:#fff0;font-weight:700;padding:2px 4px");
