(function(){
  var B=window.BACKEND||{},AUTH=window.ADMIN_AUTH||{};
  var $=function(id){return document.getElementById(id);};
  function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  var SEC={A:"A · Monumentos y visitas",B:"B · Rutas a pie",C:"C · Actividades y planes",D:"D · Cena y comida",G:"General"};
  var meta={};
  window.SECTIONS.forEach(function(s){
    s.groups.forEach(function(g){g.opts.forEach(function(o){meta[o.id]={t:o.t,sec:s.id,group:g.label};});});
    if(s.sit)s.sit.opts.forEach(function(o){meta[o.id]={t:o.t,sec:s.id,group:"¿Comer sentados?"};});
  });
  var data=[];
  function summaryText(){
    var L=[],n=data.length;
    L.push("Votos de Bélgica (3–6 dic 2026) · "+n+" "+(n===1?"persona":"personas")+": "+data.map(function(v){return v.n;}).join(", "));
    ["A","B","C","D"].forEach(function(k){
      var rows=ranking(k);
      L.push("");L.push(SEC[k]);
      if(!rows.length)L.push("  (sin votos)");
      rows.forEach(function(r){L.push("  "+r.c+" · "+r.t+(r.names.length?" ("+r.names.join(", ")+")":""));});
    });
    var cm=[];
    data.forEach(function(v){Object.keys(v.c||{}).forEach(function(k){cm.push("  "+v.n+" ["+(SEC[k]||k)+"]: "+String(v.c[k]).replace(/\s+/g," "));});});
    L.push("");L.push("Comentarios");
    if(!cm.length)L.push("  (ninguno)");else cm.forEach(function(c){L.push(c);});
    return L.join("\n");
  }
  function ranking(sec){
    var map={};
    data.forEach(function(v){(v.p||[]).forEach(function(id){
      var m=meta[id];if(!m||m.sec!==sec)return;
      (map[id]=map[id]||{t:m.t,c:0,names:[]});map[id].c++;map[id].names.push(v.n);
    });});
    return Object.keys(map).map(function(k){return map[k];}).sort(function(a,b){return b.c-a.c||a.t.localeCompare(b.t,"es");});
  }
  function render(){
    var n=data.length;
    $("nv").textContent=n+(n===1?" persona ha votado":" personas han votado");
    $("voters").innerHTML=n?('<table><tr><th>Nombre</th><th>Marcas</th><th>Enviado</th></tr>'+data.map(function(v){
      var d=v.t?new Date(v.t).toLocaleString("es-ES"):"";
      return '<tr><td>'+esc(v.n)+'</td><td class="num">'+(v.p||[]).length+'</td><td>'+esc(d)+'</td></tr>';
    }).join("")+'</table>'):'<p class="small">Aún no ha votado nadie.</p>';
    var h="";
    ["A","B","C","D"].forEach(function(k){
      var rows=ranking(k),max=rows.length?rows[0].c:1;
      h+='<section class="box"><h2>'+esc(SEC[k])+'</h2>';
      if(!rows.length)h+='<p class="small">Sin votos todavía.</p>';
      else h+='<table>'+rows.map(function(r){
        return '<tr><td>'+esc(r.t)+'<div class="bar" style="width:'+Math.round(100*r.c/max)+'%"></div><div class="names">'+esc(r.names.join(", "))+'</div></td><td class="num">'+r.c+'</td></tr>';
      }).join("")+'</table>';
      h+='</section>';
    });
    $("rank").innerHTML=h;
    var cm="";
    data.forEach(function(v){Object.keys(v.c||{}).forEach(function(k){
      cm+='<div class="cm"><b>'+esc(v.n)+'</b> · '+esc(SEC[k]||k)+'<br>'+esc(v.c[k])+'</div>';
    });});
    $("comments").innerHTML=cm||'<p class="small">Sin comentarios.</p>';
    $("people").innerHTML=data.map(function(v){
      var by={};(v.p||[]).forEach(function(id){var m=meta[id];var k=m?m.sec:"?";(by[k]=by[k]||[]).push(m?m.t:id);});
      var inner=["A","B","C","D"].filter(function(k){return by[k];}).map(function(k){
        return '<p><b>'+esc(SEC[k])+'</b></p><ul>'+by[k].map(function(t){return '<li>'+esc(t)+'</li>';}).join("")+'</ul>';
      }).join("")||'<p class="small">Sin marcas.</p>';
      return '<details><summary>'+esc(v.n)+' ('+(v.p||[]).length+')</summary>'+inner+'</details>';
    }).join("")||'<p class="small">Nadie todavía.</p>';
  }
  function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(b){return ("0"+b.toString(16)).slice(-2);}).join("");}
  function check(pw){
    if(!window.crypto||!crypto.subtle)return Promise.reject(new Error("crypto"));
    var enc=new TextEncoder();
    return crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]).then(function(k){
      return crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode(AUTH.salt),iterations:AUTH.iter,hash:"SHA-256"},k,256);
    }).then(function(b){return hex(b)===AUTH.hash;});
  }
  function load(pw){
    if(!B.url||!AUTH.hash){$("lmsg").textContent="El backend no está configurado.";return Promise.resolve(false);}
    $("lmsg").textContent="Comprobando…";$("lmsg").className="small";
    return check(pw).then(function(ok){
      if(!ok)throw new Error("pw");
      return fetch(B.url+"?_="+Date.now(),{cache:"no-store"});
    }).then(function(r){
      if(!r.ok)throw new Error("http "+r.status);return r.text();
    }).then(function(t){
      t=(t||"").trim();var d=t?JSON.parse(t):{votes:{}};
      data=Object.keys(d.votes||{}).map(function(k){return d.votes[k];}).filter(function(v){return v&&typeof v==="object"&&v.n;})
        .sort(function(a,b){return String(a.n).localeCompare(String(b.n),"es");});
      $("login").hidden=true;$("panel").hidden=false;
      $("stamp").textContent="Actualizado a las "+new Date().toLocaleTimeString("es-ES");
      render();return true;
    }).catch(function(e){
      $("lmsg").textContent=(e.message==="pw")?"Contraseña incorrecta.":"No se pudo conectar. Inténtalo de nuevo.";
      $("lmsg").className="err";
      sessionStorage.removeItem("bf-admin");
      return false;
    });
  }
  $("go").addEventListener("click",function(){var pw=$("pw").value;if(!pw)return;load(pw).then(function(ok){if(ok)sessionStorage.setItem("bf-admin",pw);$("pw").value="";});});
  $("pw").addEventListener("keydown",function(e){if(e.key==="Enter")$("go").click();});
  $("refresh").addEventListener("click",function(){var pw=sessionStorage.getItem("bf-admin");if(pw)load(pw);});
  $("out").addEventListener("click",function(){sessionStorage.removeItem("bf-admin");location.reload();});
  $("copysum").addEventListener("click",function(){
    var t=summaryText();
    function ok(){$("stamp").textContent="Resumen copiado.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){window.prompt("Copia el resumen:",t);});}else{window.prompt("Copia el resumen:",t);}
  });
  $("dl").addEventListener("click",function(){
    var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="votos-belgica.json";document.body.appendChild(a);a.click();a.remove();
  });
  var saved=sessionStorage.getItem("bf-admin");if(saved)load(saved);
})();
