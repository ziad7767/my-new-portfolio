const $ = (id) => document.getElementById(id);

// ---------- Videos and thumbnails (edit them in projects.js) ----------
const make = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
};

// Turns a normal YouTube, Vimeo or Drive link into its player address.
const player = (link) => {
  const yt = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  if (yt) return { src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`, cover: `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` };
  const vimeo = link.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return { src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
  const drive = link.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return { src: `https://drive.google.com/file/d/${drive[1]}/preview` };
  return { file: link };
};

const show = (p) => {
  const v = p.video ? player(p.video) : {};
  const el = make(!p.video ? "img" : v.file ? "video" : "iframe");
  if (!p.video) {
    el.alt = p.title;
  } else if (v.file) {
    el.controls = el.autoplay = el.playsInline = true;
    if (p.image) el.poster = p.image; // cover while the video loads
  } else {
    el.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    el.allowFullscreen = true;
    el.referrerPolicy = "strict-origin-when-cross-origin";
    el.title = p.title;
  }
  el.src = !p.video ? p.image : v.file || v.src;
  $("stage").className = p.tall ? "tall" : "";
  $("stage").replaceChildren(el);
  $("viewer").showModal();
};

projects.forEach((p) => {
  const card = make("button", "card");
  card.type = "button";
  card.onclick = () => show(p);

  const v = p.video ? player(p.video) : {};
  const cover = p.image || v.cover;
  const shot = make("span", "shot");
  if (cover) {
    const img = make("img");
    img.src = cover;
    img.alt = "";
    img.loading = "lazy";
    shot.append(img);
  } else if (v.file) {
    const clip = make("video");
    clip.src = v.file + "#t=0.5";
    clip.muted = true;
    clip.preload = "metadata";
    shot.append(clip);
  }
  if (p.video) shot.append(make("span", "play", "تشغيل"));

  const head = make("span", "head");
  head.append(make("strong", "", p.title));
  if (p.type) head.append(make("span", "type", p.type));
  card.append(shot, head);
  if (p.text) card.append(make("span", "info", p.text));
  $(!p.video ? "thumbs" : p.tall ? "tall" : "wide").append(card);
});

$("thumbsTitle").hidden = !$("thumbs").children.length;
if (!projects.length) $("wide").append(make("p", "soon", "أعمالي الجديدة في الطريق. راسلني وسأرسل لك نماذج."));

// Stops the video and cancels its download, so the next one gets the full connection.
const clearStage = () => {
  const v = $("stage").querySelector("video");
  if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
  $("stage").replaceChildren();
};
const closeViewer = () => {
  clearStage();
  $("viewer").close();
};
$("close").onclick = closeViewer;
$("viewer").onclick = (e) => { if (e.target === $("viewer")) closeViewer(); };
$("viewer").oncancel = clearStage; // Escape key
// ---------- Top bar ----------
const links = [...document.querySelectorAll("#nav a")];
const openMenu = (open) => {
  $("top").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
  $("menu").textContent = open ? "إغلاق" : "القائمة";
};
$("menu").onclick = () => openMenu(!$("top").classList.contains("open"));
links.forEach((a) => a.addEventListener("click", () => openMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") openMenu(false); });

const onScroll = () => {
  $("top").classList.toggle("on", scrollY > innerHeight * 0.5);
  let current = "";
  document.querySelectorAll("main section").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });
  links.forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Typing effect ----------
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = ["مونتير فيديو", "مصمم صور مصغرة", "صانع محتوى"];
  let w = 0, n = words[0].length, step = -1;
  $("role").classList.add("typing");
  const tick = () => {
    n += step;
    $("role").textContent = words[w].slice(0, n);
    let wait = step > 0 ? 80 : 40;
    if (n === 0) { w = (w + 1) % words.length; step = 1; wait = 300; }
    else if (step > 0 && n === words[w].length) { step = -1; wait = 2400; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2400);
}

// ---------- Contact form: opens WhatsApp with the message ready ----------
$("form").onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `مرحبًا زياد، أنا ${f.get("name")}.\nأحتاج: ${f.get("need")}\n\n${f.get("msg")}`;
  window.open("https://wa.me/201094657335?text=" + encodeURIComponent(text), "_blank", "noopener");
};
// ---------- Motion: reveals on scroll, parallax, progress bar ----------
$("curtain").onclick = () => $("curtain").classList.add("gone");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const items = document.querySelectorAll("main h2, .work h3, .card, .svc article, .about .lead, .about p, .direct li, #form");
  const seen = new IntersectionObserver((list) => {
    list.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      seen.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  items.forEach((el) => {
    el.classList.add("r");
    const row = el.parentElement.children;
    if (el.classList.contains("card")) el.style.setProperty("--d", ([...row].indexOf(el) % 4) * 0.1 + "s");
    seen.observe(el);
  });

  const hero = document.querySelector(".hero");
  const pics = document.querySelectorAll(".svc img");
  let ticking = false;
  const paint = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.setProperty("--s", max > 0 ? scrollY / max : 0);
    if (scrollY < hero.offsetHeight) {
      hero.querySelector("h1").style.setProperty("--y", scrollY * -0.18 + "px");
      hero.querySelector(".me").style.setProperty("--y", scrollY * 0.12 + "px");
    }
    pics.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      img.style.setProperty("--p", ((r.top + r.height / 2 - innerHeight / 2) * -0.08).toFixed(1) + "px");
    });
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  paint();
}