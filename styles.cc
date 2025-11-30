:root{
  --bg:#f7f7fb;
  --card:#ffffff;
  --accent:#0b6efd;
  --text:#222;
  --muted:#666;
  font-family:Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);line-height:1.5}
.container{max-width:1000px;margin:0 auto;padding:1rem}
.site-header{background:var(--card);border-bottom:1px solid #e6e6ee}
.site-header .container{display:flex;align-items:center;justify-content:space-between;padding:1rem}
.lang-switch button{margin-left:.5rem;padding:.35rem .6rem;border:1px solid #ddd;background:transparent;border-radius:4px;cursor:pointer}
.lang-switch button.active{background:var(--accent);color:#fff;border-color:var(--accent)}

#hero{padding:2rem 0}
#services{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem}
.service{background:var(--card);padding:1rem;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.04)}
form{display:grid;gap:.6rem;max-width:600px}
input,textarea{padding:.6rem;border:1px solid #ddd;border-radius:6px}
button[type="submit"]{background:var(--accent);color:#fff;border:none;padding:.6rem 1rem;border-radius:6px;cursor:pointer}
.site-footer{padding:1rem 0;text-align:center;color:var(--muted);margin-top:2rem}
@media (max-width:600px){
  .site-header .container{flex-direction:column;align-items:flex-start}
}
