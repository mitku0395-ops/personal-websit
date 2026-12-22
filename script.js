th.onclick=e=>{e.preventDefault();document.documentElement.classList.toggle("dark")};
document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>document.querySelectorAll(".p").forEach(c=>c.hidden=b.dataset.f!="all"&&c.dataset.c!=b.dataset.f));
cp.onclick=()=>navigator.clipboard.writeText("mitkuzerefaw@gmail.com").then(()=>cp.textContent="Copied ✓");
f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href="mailto:mitkuzerefaw@gmail.com?subject="+encodeURIComponent("Portfolio message from "+d.get("n"))+"&body="+encodeURIComponent(d.get("m")+"\n\n"+d.get("e"))};
document.querySelectorAll(".view").forEach(b=>b.onclick=()=>{big.src=b.previousElementSibling.src;dlg.showModal()});
