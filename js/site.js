// Ortak header ve footer: partials/header.html ve partials/footer.html dosyalarini duzenleyin.
(function(){
  function load(id,url,done){
    var el=document.getElementById(id); if(!el) return;
    fetch(url).then(function(r){return r.text()}).then(function(t){
      el.outerHTML=t; if(done) done();
    }).catch(function(){});
  }
  load('site-header','partials/header.html',function(){
    var p=location.pathname.split('/').pop()||'index.html';
    if(p.indexOf('.')<0) p+='.html';
    var key=p.indexOf('soru')===0?'soru.html':(/^(tyt|ayt)-/.test(p)?'ders.html':p);
    var links=document.querySelectorAll('header nav a');
    for(var i=0;i<links.length;i++){
      if(links[i].getAttribute('href')===key) links[i].className='on';
    }
  });
  load('site-footer','partials/footer.html');
})();
