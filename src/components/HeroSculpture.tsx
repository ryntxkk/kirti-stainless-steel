export function HeroSculpture() {
  return <div className="sculpture-scene">
    <span className="sculpture-label">FORM / FINISH / POSSIBILITY</span>
    <span className="finish-chip">A reflection of your style</span>
    <svg viewBox="0 0 560 500" role="img" aria-label="Illustrative three-dimensional polished steel pillars on a display platform, not a shop product photograph">
      <defs>
        <linearGradient id="showroom-chrome"><stop stopColor="#20354d"/><stop offset=".13" stopColor="#98b8dc"/><stop offset=".27" stopColor="#f4fbff"/><stop offset=".36" stopColor="#fff"/><stop offset=".43" stopColor="#829ebf"/><stop offset=".55" stopColor="#203b60"/><stop offset=".7" stopColor="#a8c3e1"/><stop offset=".84" stopColor="#eff6ff"/><stop offset=".93" stopColor="#d39775"/><stop offset="1" stopColor="#4c5267"/></linearGradient>
        <linearGradient id="showroom-top" x2=".7" y2="1"><stop stopColor="#dceaff"/><stop offset=".4" stopColor="#9eb7d6"/><stop offset="1" stopColor="#425d81"/></linearGradient>
        <linearGradient id="showroom-plinth" x2="0" y2="1"><stop stopColor="#2b456b"/><stop offset="1" stopColor="#0d192f"/></linearGradient>
        <linearGradient id="showroom-copper"><stop stopColor="#75412e"/><stop offset=".25" stopColor="#ffd9a2"/><stop offset=".46" stopColor="#c47d4a"/><stop offset=".7" stopColor="#ffca8e"/><stop offset="1" stopColor="#81533c"/></linearGradient>
        <radialGradient id="showroom-orb" cx=".3" cy=".25"><stop stopColor="#fff"/><stop offset=".3" stopColor="#d5e7fc"/><stop offset=".58" stopColor="#7b9dc5"/><stop offset=".8" stopColor="#2d476b"/><stop offset="1" stopColor="#b5c7dd"/></radialGradient>
      </defs>
      <ellipse cx="292" cy="423" rx="207" ry="31" fill="#070f23" opacity=".4"/>
      <path d="M81 355 305 294 493 359 274 433Z" fill="url(#showroom-top)" stroke="#9ab3d3" strokeWidth=".7"/>
      <path d="M81 355 274 422 493 359 493 392 274 460 81 388Z" fill="url(#showroom-plinth)" stroke="#5a7397" strokeWidth=".7"/>
      <path d="M81 355 274 422 493 359" fill="none" stroke="#f6bf8f" strokeWidth="2"/>
      <path d="M81 379 274 445 493 378" fill="none" stroke="#6985b2" opacity=".4"/>
      <g transform="translate(135 101) scale(.72)">
        <ellipse cx="36" cy="353" rx="47" ry="13" fill="#111d32" opacity=".4"/>
        <path d="M7 333H65V344H7Z" fill="url(#showroom-chrome)"/><ellipse cx="36" cy="333" rx="29" ry="7" fill="url(#showroom-top)"/>
        <rect x="24" y="27" width="24" height="307" rx="5" fill="url(#showroom-chrome)"/>
        <rect x="15" y="115" width="42" height="91" rx="12" fill="url(#showroom-copper)"/>
        <path d="M17 128H55M17 190H55" stroke="#ffe5b7" strokeWidth="2"/>
        <circle cx="36" cy="18" r="24" fill="url(#showroom-orb)"/>
      </g>
      <g transform="translate(369 122) scale(.65)">
        <ellipse cx="36" cy="353" rx="47" ry="13" fill="#111d32" opacity=".4"/>
        <rect x="9" y="333" width="54" height="12" rx="2" fill="url(#showroom-chrome)"/>
        <rect x="20" y="12" width="32" height="322" rx="2" fill="url(#showroom-chrome)"/>
        <path d="M20 86H52M20 93H52M20 245H52M20 252H52" stroke="#223c5c" strokeWidth="2"/>
        <path d="M15 2H57V22H15Z" fill="url(#showroom-chrome)"/><path d="M15 2 36-5 57 2 36 9Z" fill="#dceafd"/>
      </g>
      <g transform="translate(247 35)">
        <ellipse cx="38" cy="354" rx="57" ry="14" fill="#0c182c" opacity=".48"/>
        <path d="M0 339H76V351H0Z" fill="url(#showroom-chrome)"/><ellipse cx="38" cy="339" rx="38" ry="9" fill="url(#showroom-top)"/>
        <path d="M22 57H54V101C54 126 71 142 71 163C71 190 51 198 51 224V274C51 294 61 308 61 329H15C15 308 25 294 25 274V224C25 198 5 190 5 163C5 142 22 126 22 101Z" fill="url(#showroom-chrome)" stroke="#c6d9ec" strokeWidth=".5"/>
        <path d="M20 65H56M18 96H58M13 208H63M18 276H58M12 323H64" stroke="#cbdcf0" strokeWidth="5"/>
        <rect x="13" y="42" width="50" height="19" rx="3" fill="url(#showroom-chrome)"/>
        <circle cx="38" cy="19" r="31" fill="url(#showroom-orb)" stroke="#bad0e7" strokeWidth=".5"/>
        <ellipse cx="29" cy="9" rx="9" ry="5" fill="white" opacity=".7" transform="rotate(-35 29 9)"/>
        <path d="M30 111C29 135 16 144 17 164C18 182 31 193 32 216" stroke="#fff" strokeWidth="3" fill="none" opacity=".75"/>
        <rect x="15" y="326" width="46" height="9" rx="2" fill="url(#showroom-copper)"/>
      </g>
      <path d="M69 234V219H84M461 269H476V284" stroke="#d9b48e" fill="none" opacity=".7"/>
      <circle cx="92" cy="140" r="3" fill="#ffba7b"/><circle cx="454" cy="318" r="2" fill="#96b9ee"/>
    </svg>
    <span className="art-label">DESIGN ILLUSTRATION · NOT A PRODUCT PHOTO</span>
  </div>;
}
