// The loading screen, on the first visit only: plum, with the Karevo symbol.
// It covers the real loading of the fonts and hero art, then slides up out
// of the way like a blind, revealing the page as the hero rises in. It stays
// at least 300ms (so the symbol never just flickers) and at most 650ms.
// Later page loads in the same visit skip it, and so does moving between
// pages. With less motion asked for it never shows.
//
// The CSS lifts it at 900ms by itself, so a page never stays covered if
// scripts fail. The script lifts it sooner and tells the hero (see
// lib/curtain.ts) to start. The screen is hidden, never removed, so React
// finds the page as it left it.

import Image from "next/image";

// Runs straight after the screen is drawn: skips it if this visit already saw it.
const FIRST = `try{if(sessionStorage.getItem("kv-seen"))document.documentElement.classList.add("kv-seen");else sessionStorage.setItem("kv-seen","1")}catch(e){}`;

const LIFT = `(function(){
var c=document.getElementById("kv-curtain");
function lift(){if(window.__kvReady)return;window.__kvReady=true;if(c){c.classList.add("is-up");setTimeout(function(){c.style.display="none"},700)}window.dispatchEvent(new Event("kv:ready"))}
if(!c||document.documentElement.classList.contains("kv-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)return lift();
var art=[].slice.call(document.querySelectorAll("img[data-hero-art]")).map(function(i){return i.decode?i.decode().catch(function(){}):0});
var fonts=document.fonts&&document.fonts.ready?document.fonts.ready:0;
function least(){var d=300-performance.now();return d>0?new Promise(function(r){setTimeout(r,d)}):0}
Promise.race([Promise.all([fonts].concat(art)),new Promise(function(r){setTimeout(r,650)})]).then(least,least).then(lift,lift);
})();`;

/** The screen itself. Put it first in <body>. */
export function Curtain() {
  return (
    <>
      <div id="kv-curtain" aria-hidden="true" suppressHydrationWarning>
        <Image
          src="/brand/karevo-symbol-white.png"
          alt=""
          width={254}
          height={248}
          priority
          className="kv-curtain-mark"
        />
      </div>
      <script dangerouslySetInnerHTML={{ __html: FIRST }} />
    </>
  );
}

/** The script that lifts it. Put it last in <body>, after the hero art. */
export function CurtainScript() {
  return <script dangerouslySetInnerHTML={{ __html: LIFT }} />;
}
