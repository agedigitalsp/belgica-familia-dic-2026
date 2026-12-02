(function(){
  var KEY="bf-dic-2026-v2";
  var state={who:"",picks:{}};
  try{var s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&s.picks){state=s;}}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function mapUrl(pts){
    var f=function(p){return p[0]+","+p[1];};
    var u="https://www.google.com/maps/dir/?api=1&travelmode=walking&origin="+f(pts[0])+"&destination="+f(pts[pts.length-1]);
    if(pts.length>2){u+="&waypoints="+pts.slice(1,-1).map(f).join("%7C");}
    return u;
  }
  function optHtml(o){
    var h='<div class="opt" data-id="'+o.id+'"><label><input type="checkbox" data-id="'+o.id+'"><span class="t">'+esc(o.t)+'</span></label>';
    if(o.desc)h+='<p class="desc">'+esc(o.desc)+'</p>';
    var meta=[];
    if(o.time)meta.push('<span><b>Duración:</b> '+esc(o.time)+'</span>');
    if(o.price)meta.push('<span><b>Precio:</b> '+esc(o.price)+'</span>');
    if(meta.length)h+='<p class="meta">'+meta.join("")+'</p>';
    var chips="";
    if(o.where)chips+='<span class="badge place">'+esc(o.where)+'</span>';
    if(o.coat)chips+='<span class="badge coat">Abrigo: '+esc(o.coat)+'</span>';
    if(chips)h+='<p class="chips">'+chips+'</p>';
    if(o.stops)h+='<p class="stops"><b>Paradas:</b> '+o.stops.map(esc).join(" → ")+'</p>';
    if(o.warm)h+='<p class="warm">'+esc(o.warm)+'</p>';
    if(o.hours||o.note||o.link||o.map){
      h+='<details class="more"><summary>Ver detalles</summary>';
      if(o.hours)h+='<p><b>Horario:</b> '+esc(o.hours)+'</p>';
      if(o.note)h+='<p>'+esc(o.note)+'</p>';
      var ls="";
      if(o.map)ls+='<a href="'+esc(mapUrl(o.map))+'" target="_blank" rel="noopener">Ver ruta en el mapa</a>';
      if(o.link)ls+=(ls?' · ':'')+'<a href="'+esc(o.link)+'" target="_blank" rel="noopener">Más información</a>';
      if(ls)h+='<p class="lk">'+ls+'</p>';
      h+='</details>';
    }
    return h+'</div>';
  }
  var html="";
  window.SECTIONS.forEach(function(s){
    html+='<section class="box sec" id="'+s.id+'" aria-labelledby="h-'+s.id+'"><h2 id="h-'+s.id+'">'+esc(s.title)+'</h2><p class="intro">'+esc(s.intro)+'</p>';
    s.groups.forEach(function(g){
      html+='<h3>'+esc(g.label)+'</h3>'+g.opts.map(optHtml).join("");
    });
    if(s.sit){
      html+='<h3>'+esc(s.sit.question)+'</h3>'+s.sit.opts.map(function(o){
        return '<div class="opt" data-id="'+o.id+'"><label><input type="checkbox" data-id="'+o.id+'"><span class="t">'+esc(o.t)+'</span></label></div>';
      }).join("");
    }
    html+='</section>';
  });
  document.getElementById("sections").innerHTML=html;
  document.getElementById("cal").innerHTML=window.CALENDAR.map(function(d){
    return '<div class="calday"><h3>'+esc(d.day)+'</h3><ul>'+d.lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join("")+'</ul></div>';
  }).join("");
  document.getElementById("links").innerHTML=window.LINKS.map(function(l){return '<li><a href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+'</a></li>';}).join("");

  var who=document.getElementById("who"),summary=document.getElementById("summary"),wa=document.getElementById("wa"),count=document.getElementById("count"),fabn=document.getElementById("fabn"),msg=document.getElementById("msg");
  who.value=state.who||"";

  var titleById={};
  window.SECTIONS.forEach(function(s){
    s.groups.forEach(function(g){g.opts.forEach(function(o){titleById[o.id]=o.t;});});
    if(s.sit)s.sit.opts.forEach(function(o){titleById[o.id]=o.t;});
  });

  function buildText(){
    var name=(state.who||"").trim()||"(sin nombre)";
    var lines=["Mis votos de Bélgica — "+name];
    var n=0;
    window.SECTIONS.forEach(function(s){
      var ch=[];
      s.groups.forEach(function(g){g.opts.forEach(function(o){if(state.picks[o.id]){ch.push("• "+o.t);n++;}});});
      if(s.sit){
        var sc=[];s.sit.opts.forEach(function(o){if(state.picks[o.id])sc.push("• "+o.t);});
        if(sc.length){ch.push("¿Comer sentados en restaurante?");ch=ch.concat(sc);}
      }
      if(ch.length){lines.push("");lines.push(s.title+":");ch.forEach(function(c){lines.push(c);});}
    });
    if(n===0&&lines.length===1)lines.push("","(todavía no he marcado nada)");
    return {text:lines.join("\n"),n:n};
  }
  function render(){
    var b=buildText();
    summary.value=b.text;
    wa.href="https://wa.me/?text="+encodeURIComponent(b.text);
    count.textContent=b.n===0?"Aún no has marcado nada.":"Has marcado "+b.n+(b.n===1?" cosa.":" cosas.");
    fabn.textContent=b.n;
    document.querySelectorAll("input[type=checkbox][data-id]").forEach(function(cb){
      var id=cb.getAttribute("data-id");var on=!!state.picks[id];cb.checked=on;
      cb.closest(".opt").classList.toggle("on",on);
    });
    window.SECTIONS.forEach(function(s){
      var c=0;
      s.groups.forEach(function(g){g.opts.forEach(function(o){if(state.picks[o.id])c++;});});
      var el=document.querySelector('.n[data-n="'+s.id+'"]');
      if(el)el.textContent=c?"("+c+")":"";
    });
  }
  document.addEventListener("change",function(e){
    var t=e.target;
    if(t&&t.matches&&t.matches("input[type=checkbox][data-id]")){state.picks[t.getAttribute("data-id")]=t.checked;save();render();}
  });
  who.addEventListener("input",function(){state.who=who.value;save();render();});
  document.getElementById("reset").addEventListener("click",function(){
    if(window.confirm("¿Borrar todas tus marcas?")){state.picks={};save();render();msg.textContent="Marcas borradas.";}
  });
  document.getElementById("copy").addEventListener("click",function(){
    var text=summary.value;
    function ok(){msg.textContent="Copiado. Ya puedes pegarlo en WhatsApp.";}
    function fb(){summary.removeAttribute("readonly");summary.focus();summary.select();try{document.execCommand("copy");ok();}catch(e){msg.textContent="No se pudo copiar solo: mantén pulsado el texto y elige Copiar.";}summary.setAttribute("readonly","");}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok,fb);}else{fb();}
  });
  document.getElementById("tallybtn").addEventListener("click",function(){
    var text=document.getElementById("paste").value;
    var people=(text.match(/Mis votos de Bélgica —/g)||[]).length;
    var counts={};
    text.split(/\r?\n/).forEach(function(l){
      l=l.trim();
      if(l.indexOf("• ")===0){var k=l.slice(2).trim();counts[k]=(counts[k]||0)+1;}
    });
    var rows=Object.keys(titleById).map(function(id){return [titleById[id],counts[titleById[id]]||0];}).filter(function(r){return r[1]>0;});
    rows.sort(function(a,b){return b[1]-a[1];});
    var out=document.getElementById("tally");
    if(people===0&&rows.length===0){out.innerHTML='<p class="small">No he encontrado votos en el texto pegado.</p>';return;}
    out.innerHTML='<p class="count">Personas que han votado: '+people+'</p>'+rows.map(function(r){return '<div class="tallyrow"><span>'+esc(r[0])+'</span><strong>'+r[1]+'</strong></div>';}).join("");
  });
  render();
})();
