/* The opening: SUYASH in forest green on cream, then the camera dives into the crossbar of the A
   and the page is simply there. About one second.

   It is a plain inline script on purpose: it runs as the HTML arrives, without waiting for React and the
   rest of the JavaScript to download, which on a phone is several seconds of blank screen. */

const SCRIPT = `
(function () {
  var root = document.documentElement;
  var wrap = document.getElementById("intro");
  var back = wrap && wrap.firstElementChild;
  var c = wrap && wrap.lastElementChild;
  if (!wrap || !c) return;
  var done = false;
  function end() {
    if (done) return;
    done = true;
    wrap.style.display = "none";
    root.style.overflow = "";
  }
  if (!c.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return end();

  var WORD = "SUYASH", HOLD = 300, ZOOM = 760;
  var family = getComputedStyle(root).getPropertyValue("--font-bricolage").trim() || "sans-serif";
  root.style.overflow = "hidden";
  setTimeout(end, 3000);

  function draw() {
    if (done) return;
    var W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    var ctx = c.getContext("2d");
    c.width = W * dpr;
    c.height = H * dpr;
    c.style.width = W + "px";
    c.style.height = H + "px";
    ctx.scale(dpr, dpr);

    ctx.font = "800 100px " + family;
    var fs = Math.min((W * 0.9 * 100) / ctx.measureText(WORD).width, H * 0.42);
    var font = "800 " + fs + "px " + family;
    ctx.font = font;
    ctx.textBaseline = "alphabetic";
    var m = ctx.measureText(WORD);
    var x = (W - m.width) / 2, cap = m.actualBoundingBoxAscent, baseline = H / 2 + cap / 2;

    // the A's crossbar is the lowest filled run in its centre column
    var ax = x + ctx.measureText("SUYA").width - ctx.measureText("A").width / 2;
    var oy = baseline - cap * 0.3;
    var probe = document.createElement("canvas");
    probe.width = 1;
    probe.height = Math.ceil(H);
    var pc = probe.getContext("2d", { willReadFrequently: true });
    pc.font = font;
    pc.textBaseline = "alphabetic";
    pc.fillText(WORD, x - Math.round(ax), baseline);
    var col = pc.getImageData(0, 0, 1, probe.height).data;
    for (var y = 0, start = -1; y < probe.height; y++) {
      var on = col[y * 4 + 3] > 140;
      if (on && start < 0) start = y;
      if (!on && start >= 0) { oy = (start + y) / 2; start = -1; }
    }

    // a cream sheet with the word cut out of it, over solid green, so every letter is the same green
    ctx.fillStyle = "#f2eee3";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillText(WORD, x, baseline);
    back.style.opacity = "1";
    wrap.style.background = "transparent";

    // as the camera goes in, the green clears to show the page
    back.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { delay: HOLD + ZOOM * 0.45, duration: ZOOM * 0.45, fill: "forwards" }
    );
    c.style.transformOrigin = ax + "px " + oy + "px";
    c.animate(
      [
        { transform: "scale(1)", opacity: 1, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        { transform: "scale(1.05)", opacity: 1, offset: HOLD / (HOLD + ZOOM), easing: "cubic-bezier(0.55, 0, 0.7, 0.15)" },
        { transform: "scale(80)", opacity: 1, offset: 0.93 },
        { transform: "scale(100)", opacity: 0 }
      ],
      { duration: HOLD + ZOOM, fill: "forwards" }
    ).onfinish = end;
  }

  var font = document.fonts ? document.fonts.load("800 100px " + family) : Promise.resolve();
  var patience = new Promise(function (r) { setTimeout(r, 900); });
  Promise.race([font, patience]).then(draw, draw).catch(end);
})();
`;

export function Intro() {
  return (
    <>
      <div className="intro" id="intro" aria-hidden="true" suppressHydrationWarning>
        <i className="intro-green" suppressHydrationWarning />
        <canvas suppressHydrationWarning />
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
