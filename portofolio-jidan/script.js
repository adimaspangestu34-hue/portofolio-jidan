// ===== EDIT DI SINI =====
const DATA = {
  nama: "Adimas Pangestu Azidan Rizqi",
  panggilan: "Jidan",
  alias: "Idan Dev",
  foto: "", // contoh: "foto.jpg"
  email: "emailkamu@example.com",
  sosmed: {
    GitHub: "https://github.com/username",
    Instagram: "https://instagram.com/username",
    LinkedIn: "https://linkedin.com/in/username"
  },
  proyek: [
    {judul:"Kalkulator", deskripsi:"Kalkulator sederhana untuk latihan event dan logika.", tech:["HTML","CSS","JavaScript"], gambar:"", link:""},
    {judul:"To-Do List", deskripsi:"Catatan tugas yang bisa ditambah dan dihapus.", tech:["HTML","CSS","JavaScript"], gambar:"", link:""},
    {judul:"Halaman Profil", deskripsi:"Halaman profil responsif untuk latihan layout.", tech:["HTML","CSS"], gambar:"", link:""}
  ]
};
// ========================

const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
const isi = (attr, v) => document.querySelectorAll(`[${attr}]`).forEach(e => e.textContent = v);
isi("data-name", DATA.nama);
isi("data-nick", DATA.panggilan);
isi("data-alias", DATA.alias);
$("#foto").textContent = DATA.panggilan[0];
if (DATA.foto) $("#foto").replaceChildren(el("img", {src: DATA.foto, alt: "Foto " + DATA.panggilan}));

DATA.proyek.forEach(p => {
  const thumb = el("div", {className:"thumb"}, p.gambar ? el("img", {src:p.gambar, alt:p.judul}) : "</>");
  const chips = el("div", {className:"chips"}, ...p.tech.map(t => el("span", {className:"tag", textContent:t})));
  const aksi = p.link
    ? el("a", {href:p.link, target:"_blank", rel:"noopener", className:"btn", textContent:"Buka proyek"})
    : el("small", {textContent:"Segera dikerjakan"});
  $("#projects").append(el("article", {className:"card"}, thumb, el("h3", {textContent:p.judul}), el("p", {textContent:p.deskripsi}), chips, aksi));
});

$("#links").append(el("a", {className:"btn fill", href:"mailto:" + DATA.email, textContent:"Kirim Email"}));
for (const [nama, url] of Object.entries(DATA.sosmed))
  $("#links").append(el("a", {className:"btn", href:url, target:"_blank", rel:"noopener", textContent:nama}));

$("#year").textContent = new Date().getFullYear();

const menu = $(".menu"), burger = $("#burger");
const setMenu = buka => { menu.classList.toggle("open", buka); burger.setAttribute("aria-expanded", buka); };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = () => setMenu(false);

// tandai menu sesuai bagian yang sedang dilihat
const spy = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting)
    document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("on", a.hash === "#" + x.target.id));
}), {rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("section").forEach(s => spy.observe(s));
