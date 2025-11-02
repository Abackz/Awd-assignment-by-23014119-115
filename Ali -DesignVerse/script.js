(function(){
  function setTheme(t){ document.documentElement.setAttribute('data-theme', t); localStorage.setItem('ali-theme', t); }
  var saved = localStorage.getItem('ali-theme');
  if(saved) setTheme(saved); else setTheme('light');
  window.toggleAliTheme = function(){
    var cur = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(cur === 'light' ? 'dark' : 'light');
  };

  function reveal(){
    document.querySelectorAll('.section').forEach(function(s){
      var r = s.getBoundingClientRect();
      if(r.top < window.innerHeight - 80) s.classList.add('inview');
    });
  }
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);
  setTimeout(reveal,300);
})();