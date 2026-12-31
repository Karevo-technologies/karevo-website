// The loading screen: flat plum, no logo animation and no spinner. It covers
// the real loading of the fonts and hero art on the first visit only, and
// lifts as soon as they are ready, after half a second at most, fading over
// 240ms. Later page loads in the same visit skip it, and so does moving
// between pages. With less motion asked for it never shows.
//
// The CSS lifts it at 500ms by itself, so a page never stays covered if
// scripts fail. The script lifts it sooner and tells the hero (see
// lib/curtain.ts) to start rising in. The screen is hidden, never removed, so
// React finds the page as it left it.

// Runs straight after the screen is drawn: skips it if this visit already saw it.
const FIRST = `try{if(sessionStorage.getItem("kv-seen"))document.documentElement.classList.add("kv-seen");else sessionStorage.setItem("kv-seen","1")}catch(e){}`;

const LIFT = `(function(){
var c=document.getElementById("kv-curtain");
function lift(){if(window.__kvReady)return;window.__kvReady=true;if(c){c.classList.add("is-up");setTimeout(function(){c.style.display="none"},400)}window.dispatchEvent(new Event("kv:ready"))}
if(!c||document.documentElement.classList.contains("kv-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)return lift();
var art=[].slice.call(document.querySelectorAll("img[data-hero-art]")).map(function(i){return i.decode?i.decode().catch(function(){}):0});
var fonts=document.fonts&&document.fonts.ready?document.fonts.ready:0;
Promise.race([Promise.all([fonts].concat(art)),new Promise(function(r){setTimeout(r,500)})]).then(lift,lift);
})();`;

/** The plum screen itself. Put it first in <body>. */
export function Curtain() {
  return (
    <>
      <div id="kv-curtain" aria-hidden="true" suppressHydrationWarning />
      <script dangerouslySetInnerHTML={{ __html: FIRST }} />
    </>
  );
}

/** The script that lifts it. Put it last in <body>, after the hero art. */
export function CurtainScript() {
  return <script dangerouslySetInnerHTML={{ __html: LIFT }} />;
}
