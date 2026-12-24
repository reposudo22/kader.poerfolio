/* ============ SETTINGS (edit here) ============ */
const WHATSAPP = "201204836144";
const MESSAGE = "مرحبًا KADER، أريد الاستفسار عن خدمات المونتاج.";
const SOCIAL = { instagram: "", facebook: "" }; // paste your page links

/* ============ PROJECTS (edit here) ============
   title, description : any text
   category : "Video Editing" | "Social Media Content" | "AI Generated Videos" |
              "Commercial Videos" | "Cinematic Editing" (or your own)
   thumbnail: image path, or "" for a plain placeholder
   video    : MP4 path, or a YouTube / Vimeo link
   type     : "mp4" | "youtube" | "vimeo"                                  */
const PROJECTS = [
  { title: "عرض سيارة فاخرة", description: "استعراض التفاصيل الداخلية والخارجية بإيقاع إعلاني وكتابة متزامنة.", category: "Commercial Videos", thumbnail: "assets/images/thumb1.webp", video: "assets/videos/vid1.mp4", type: "mp4" },
  { title: "ريلز بعناصر متحركة", description: "محتوى قصير يجمع المتحدث مع الجرافيك والعناوين المتحركة.", category: "Social Media Content", thumbnail: "assets/images/thumb2.webp", video: "assets/videos/vid2.mp4", type: "mp4" },
  { title: "حديث إلى الكاميرا", description: "مونتاج نظيف مع ترجمة متزامنة تُبقي المشاهد متابعًا.", category: "Video Editing", thumbnail: "assets/images/thumb3.webp", video: "assets/videos/vid3.mp4", type: "mp4" },
  { title: "خلف كل فيديو قصير", description: "لقطات خارجية وكواليس التصوير في حكاية واحدة.", category: "Cinematic Editing", thumbnail: "assets/images/thumb4.webp", video: "assets/videos/vid4.mp4", type: "mp4" },
  { title: "حكاية طلاب", description: "فيديو دعائي تعليمي بانتقالات سريعة وعناوين عربية بارزة.", category: "Social Media Content", thumbnail: "assets/images/thumb5.webp", video: "assets/videos/vid5.mp4", type: "mp4" },
  { title: "شخصية البروكلي", description: "شخصية كرتونية ثلاثية الأبعاد تتحدث، مصنوعة بالذكاء الاصطناعي.", category: "AI Generated Videos", thumbnail: "assets/images/thumb6.webp", video: "assets/videos/vid6.mp4", type: "mp4" },
  { title: "شخصية الطماطم", description: "شخصية معبّرة داخل مطبخ، مصنوعة بالذكاء الاصطناعي.", category: "AI Generated Videos", thumbnail: "assets/images/thumb7.webp", video: "assets/videos/vid7.mp4", type: "mp4" }
];

const SERVICES = [ // [title, description, SVG icon path]
  ["مونتاج الفيديوهات الاحترافية", "قص وترتيب وصوت يخدم القصة من أول لقطة لآخرها.", "M3 5h18v14H3zM7 5v14M17 5v14"],
  ["مونتاج Reels وShorts", "إيقاع سريع وترجمة واضحة لشاشة الموبايل.", "M7 2h10v20H7zM10 9l5 3-5 3z"],
  ["صناعة الفيديوهات بالذكاء الاصطناعي", "شخصيات ومشاهد مولّدة تحوّل الفكرة إلى صورة.", "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"],
  ["الإعلانات التجارية", "فيديو يُبرز منتجك ويدعو المشاهد للتحرك.", "M3 10v4h4l10 5V5L7 10zM20 9v6"],
  ["الموشن جرافيك", "عناوين ورسوم متحركة تشرح وتلفت الانتباه.", "M3 8h9M2 12h7M4 16h8M17 7a5 5 0 110 10 5 5 0 010-10z"],
  ["تحسين الألوان والمؤثرات البصرية", "تصحيح وتلوين ومؤثرات تمنح الصورة طابعها.", "M12 3a9 9 0 100 18 9 9 0 000-18zM12 3v18M12 7l7 3M12 12l9 1"]
];

const $ = s => document.querySelector(s);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || "", textContent: text || "" });
document.documentElement.classList.add("js");

document.querySelectorAll(".wa").forEach(a => a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`);
document.querySelectorAll("[data-social]").forEach(a => {
  const url = SOCIAL[a.dataset.social];
  if (url) Object.assign(a, { href: url, target: "_blank", rel: "noopener" });
  else a.title = "قريبًا";
});

// Gallery
const cards = PROJECTS.map(p => {
  const card = el("button", "card"), shot = el("span", "shot");
  card.type = "button";
  card.dataset.cat = p.category;
  if (p.thumbnail) shot.append(Object.assign(el("img"), { src: p.thumbnail, alt: "", loading: "lazy" }));
  shot.append(el("span", "play"));
  const badge = el("span", "badge" + (p.category.startsWith("AI") ? " ai" : ""), p.category);
  badge.dir = "ltr";
  card.append(shot, badge, el("b", "", p.title), el("small", "", p.description));
  card.onclick = () => openVideo(p);
  $("#grid").append(card);
  return card;
});

["الكل", ...new Set(PROJECTS.map(p => p.category))].forEach((name, i) => {
  const b = el("button", "", name);
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    [...$("#filters").children].forEach(x => x.setAttribute("aria-pressed", x === b));
    cards.forEach(c => c.hidden = i > 0 && c.dataset.cat !== name);
  };
  $("#filters").append(b);
});

// Modal player
const modal = $("#modal"), player = $("#player");
function openVideo(p) {
  let node;
  if (p.type === "mp4") {
    node = Object.assign(el("video"), { src: p.video, poster: p.thumbnail, controls: true, playsInline: true });
  } else {
    const yt = p.video.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    const vm = p.video.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    const src = p.type === "youtube" && yt ? `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`
              : p.type === "vimeo" && vm ? `https://player.vimeo.com/video/${vm[1]}?autoplay=1` : "";
    node = src ? Object.assign(el("iframe"), { src, allow: "autoplay; fullscreen", title: p.title })
               : el("p", "", "رابط الفيديو غير صحيح.");
  }
  player.replaceChildren(node);
  $("#mTitle").textContent = p.title;
  $("#mDesc").textContent = p.description;
  modal.showModal();
  if (node.play) node.play().catch(() => {});
}
$("#close").onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => player.replaceChildren(); // stops playback

SERVICES.forEach(([title, text, d]) => {
  const li = el("li");
  li.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><h3>${title}</h3><p>${text}</p>`;
  $("#serviceList").append(li);
});

// Mobile menu
const menu = $("#menu"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = () => setMenu(false);

// Reveal + gold dust
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { rootMargin: "0px 0px -60px" });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));
for (let i = 0; i < 18; i++) {
  const d = el("i");
  d.style.cssText = `left:${Math.random() * 100}%;top:${30 + Math.random() * 65}%;animation-delay:${Math.random() * 9}s`;
  $("#dust").append(d);
}
