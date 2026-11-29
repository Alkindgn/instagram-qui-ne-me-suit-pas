(async () => {
  if (!/(^|\.)instagram\.com$/.test(location.hostname)) { alert("Ouvre instagram.com (connecté à ton compte) puis clique à nouveau sur le favori."); return; }
  const id = (document.cookie.match(/ds_user_id=(\d+)/) || [])[1];
  if (!id) { alert("Connecte-toi à Instagram puis relance."); return; }
  const H = { "X-IG-App-ID": "936619743392459", "X-Requested-With": "XMLHttpRequest" };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  document.getElementById("qnms")?.remove();
  const box = document.createElement("div");
  box.id = "qnms";
  box.style.cssText = "position:fixed;inset:4vh auto auto 50%;transform:translateX(-50%);width:min(560px,94vw);max-height:92vh;overflow:auto;z-index:999999;background:#fff;color:#18181b;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.35);font:15px/1.5 system-ui,sans-serif;padding:20px";
  document.body.appendChild(box);
  const say = h => { box.innerHTML = '<button id="qx" style="float:right;border:0;background:none;font-size:22px;cursor:pointer">×</button>' + h; box.querySelector("#qx").onclick = () => box.remove(); };
  let stop = false;
  const get = async (kind, label) => {
    const out = new Map(); let max = "";
    do {
      if (stop || !document.body.contains(box)) throw new Error("Arrêté.");
      const r = await fetch("/api/v1/friendships/" + id + "/" + kind + "/?count=50" + (max ? "&max_id=" + encodeURIComponent(max) : ""), { headers: H, credentials: "include" });
      if (r.status === 429) { say("<b>Instagram demande une pause</b><br>Reprise dans 60 s…"); await sleep(60000); continue; }
      if (!r.ok) throw new Error(label + " : erreur " + r.status);
      const j = await r.json();
      for (const u of j.users || []) out.set(u.username, u.full_name || "");
      max = j.next_max_id || "";
      say("<b>Lecture de tes " + label + "…</b><br>" + out.size + " comptes récupérés");
      await sleep(1000 + Math.random() * 1000);
    } while (max);
    return out;
  };
  try {
    const followers = await get("followers", "abonnés");
    const following = await get("following", "abonnements");
    const not = [...following.keys()].filter(u => !followers.has(u)).sort();
    const copy = (txt, b) => navigator.clipboard.writeText(txt).then(() => { b.textContent = "Copié !"; });
    say('<h2 style="margin:0 0 4px;font-size:22px">' + not.length + " ne te suivent pas</h2>" +
      '<p style="margin:0 0 12px;color:#62626b">' + followers.size + " abonnés · " + following.size + " abonnements</p>" +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">' +
      ["Copier la liste", "Copier mes abonnés", "Copier mes abonnements"].map((t, i) => '<button data-i="' + i + '" style="padding:8px 12px;border-radius:8px;border:1px solid #ddd;background:' + (i ? "#fff" : "#e5484d;color:#fff") + ';cursor:pointer">' + t + "</button>").join("") + "</div>" +
      '<ol style="margin:0;padding-left:1.6em">' + not.map(u => '<li style="padding:3px 0"><a href="/' + encodeURIComponent(u) + '/" target="_blank" style="color:#18181b;font-weight:600">@' + esc(u) + "</a> " + (following.get(u) ? '<span style="color:#62626b">' + esc(following.get(u)) + "</span>" : "") + "</li>").join("") + "</ol>");
    const lists = [not, [...followers.keys()], [...following.keys()]];
    box.querySelectorAll("button[data-i]").forEach(b => b.onclick = () => copy(lists[b.dataset.i].join("\n"), b));
  } catch (e) {
    say("<b>Échec</b><br>" + esc(e.message) + "<br><small>Recharge Instagram, vérifie que tu es connecté, puis réessaie dans quelques minutes.</small>");
  }
})();