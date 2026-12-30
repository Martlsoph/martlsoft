/* Geheimeingang „Zum Fuchsbau“ in der Kopfzeile von martlsoft.com, nur in der deutschen Fassung.
   Einbinden direkt nach js/i18n.js: <script src="js/fuchsbau.js"></script>, Bild: img/akku.webp */
(() => {
  if (!window.I18N || window.I18N.lang !== "de") return;
  const bar = document.querySelector(".header .wrap");
  if (!bar) return;
  const css = document.createElement("style");
  css.textContent = `
.fuchsbau{position:relative;align-self:stretch;width:74px;flex:none;margin-left:auto;margin-right:14px;text-decoration:none}
.fuchsbau+.lang{margin-left:0!important}
.fuchsbau i{position:absolute;inset:0;overflow:hidden}
.fuchsbau img{position:absolute;left:8px;top:100%;width:58px;height:auto;transform:translateY(-62%);transition:transform .25s ease-out}
.fuchsbau:hover img,.fuchsbau:focus-visible img{transform:translateY(-100%)}
.fuchsbau span{position:absolute;top:calc(100% + 12px);left:50%;transform:translate(-50%,-6px);background:#ffd21f;color:#14233f;font-weight:700;font-size:1rem;line-height:1.3;white-space:nowrap;padding:10px 16px;border-radius:14px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.fuchsbau span::before{content:"";position:absolute;left:50%;top:-6px;width:14px;height:14px;margin-left:-7px;background:inherit;transform:rotate(45deg)}
.fuchsbau:hover span,.fuchsbau:focus-visible span{opacity:1;transform:translate(-50%,0)}
.fuchsbau b{display:none;position:absolute;top:7px;left:0;right:0;text-align:center;font-size:12px;line-height:1;font-weight:700;color:#fff}
.header.solid .fuchsbau b{color:var(--ink)}
@media (max-width:760px),(hover:none){
 .fuchsbau{width:62px;margin-right:8px}
 .fuchsbau b{display:block}
 .fuchsbau span{display:none}
 .fuchsbau img,.fuchsbau:hover img,.fuchsbau:focus-visible img{left:8px;width:46px;transform:translateY(-94%)}
}
@media (max-width:350px){
 .fuchsbau{width:48px;margin-right:2px}
 .fuchsbau b{font-size:11px}
 .fuchsbau img,.fuchsbau:hover img,.fuchsbau:focus-visible img{left:3px;width:42px}
}
@media (min-width:761px) and (max-width:980px){
 .header .nav{gap:2px;margin-right:6px}.header .nav a{padding:8px 7px;white-space:nowrap}
 .header .lang select{max-width:6rem}
}
@media (prefers-reduced-motion:reduce){.fuchsbau img,.fuchsbau span{transition:none}}`;
  document.head.append(css);
  const a = document.createElement("a");
  a.className = "fuchsbau";
  a.href = "https://martlsoft.com/familie-fuchs/";
  a.setAttribute("aria-label", "Zum Fuchsbau: Familie Fuchs");
  a.innerHTML = '<b aria-hidden="true">Fuchsbau</b><i><img src="img/akku.webp" alt=""></i><span aria-hidden="true">Psst. Hier geht’s zum Fuchsbau.</span>';
  bar.insertBefore(a, bar.querySelector(".lang") || bar.querySelector(".burger"));
})();
