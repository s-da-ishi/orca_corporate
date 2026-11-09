/* ORCA — interaction layer. Native anchors and readable content work without JS. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  root.classList.add('js');
  const intro = document.querySelector('.intro');
  if (intro) {
    let seen = false;
    try { seen = sessionStorage.getItem('orca-intro') === 'seen'; sessionStorage.setItem('orca-intro', 'seen'); } catch (_) {}
    if (seen || reduced.matches || location.hash) intro.remove();
    else setTimeout(() => { intro.classList.add('is-done'); setTimeout(() => intro.remove(), 900); }, 1450);
  }
  function updateClock() {
    const time = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Tokyo',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date());
    document.querySelectorAll('.japan-time').forEach(el => { el.textContent = time; });
  }
  updateClock(); setInterval(updateClock, 30000);
  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Intl.DateTimeFormat('en', {timeZone:'Asia/Tokyo',year:'numeric'}).format(new Date());

  // Native dialog supplies focus containment; Escape and link navigation restore scrolling.
  const menu = document.getElementById('site-menu');
  const menuButton = document.getElementById('menu-toggle');
  function closeMenu() { if (menu && menu.open) menu.close(); }
  if (menu && menuButton) {
    menuButton.addEventListener('click', () => { menu.showModal(); document.body.classList.add('menu-open'); menuButton.setAttribute('aria-expanded','true'); });
    menu.querySelector('.menu-close').addEventListener('click', closeMenu);
    menu.addEventListener('close', () => { document.body.classList.remove('menu-open'); menuButton.setAttribute('aria-expanded','false'); });
    menu.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => { closeMenu(); }));
  }
  const guide = document.getElementById('recruit-dialog');
  const guideButton = document.querySelector('.recruit-open');
  if (guide && guideButton) {
    function openGuide() {
      if (guide.open) return;
      guide.showModal();
      guide.scrollTop = 0;
      document.body.classList.add('menu-open');
      guideButton.setAttribute('aria-expanded', 'true');
    }
    guideButton.addEventListener('click', openGuide);
    guide.querySelector('.recruit-close').addEventListener('click', () => guide.close());
    guide.addEventListener('close', () => {
      document.body.classList.remove('menu-open');
      guideButton.setAttribute('aria-expanded', 'false');
    });
    guide.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => guide.close()));
    // Keep existing shared links to the guide usable.
    if (location.hash === '#recruit-journey') openGuide();
    addEventListener('hashchange', () => { if (location.hash === '#recruit-journey') openGuide(); });
  }
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:0.07,rootMargin:'0px 0px -25px 0px'});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));

  const gallery = document.querySelector('.approach-gallery');
  const track = document.querySelector('.gallery-track');
  const galleryCount = document.getElementById('gallery-count');
  const prev = document.querySelector('.gallery-prev');
  const next = document.querySelector('.gallery-next');
  let activeSlide = 0, scheduled = false;
  function updateScroll() {
    scheduled = false;
    document.body.classList.toggle('at-top', scrollY < 100);
    if (!gallery || !track || innerWidth <= 760 || reduced.matches) return;
    const rect = gallery.getBoundingClientRect();
    const distance = Math.max(1, gallery.offsetHeight - innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / distance));
    track.style.transform = `translate3d(${-progress * 200 / 3}%,0,0)`;
    activeSlide = Math.max(0,Math.min(2,Math.round(progress * 2)));
    galleryCount.textContent = `0${activeSlide + 1} / 03`;
    prev.disabled = activeSlide === 0;
    next.disabled = activeSlide === 2;
  }
  function queueScroll() { if (!scheduled) { scheduled=true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll', queueScroll, {passive:true});
  addEventListener('resize', queueScroll); reduced.addEventListener('change',queueScroll); updateScroll();
  function goSlide(delta) {
    const index = Math.max(0,Math.min(2,activeSlide + delta));
    const top = gallery.getBoundingClientRect().top + scrollY;
    scrollTo({top:top + index / 2 * (gallery.offsetHeight - innerHeight),behavior:reduced.matches?'instant':'smooth'});
  }
  if (prev && next) { prev.addEventListener('click',()=>goSlide(-1)); next.addEventListener('click',()=>goSlide(1)); }

  // Preserve the existing Formspree integration; validate before any network submission.
  const form = document.getElementById('contact-form');
  if (form) {
    const submit = document.getElementById('submit-btn');
    const buttonText = document.getElementById('btn-text');
    const error = document.getElementById('form-error');
    form.elements.namedItem('_next').value = new URL('pages/contact-finish.html',location.href).href;
    form.addEventListener('submit', event => {
      if (submit.disabled) { event.preventDefault(); return; }
      const name = form.elements.namedItem('name');
      const email = form.elements.namedItem('email');
      const phone = form.elements.namedItem('phone');
      const message = form.elements.namedItem('message');
      const invalid = !name.value.trim() ? [name,'お名前を入力してください。'] :
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? [email,'メールアドレスの形式をご確認ください。'] :
        !/^0\d{9,10}$/.test(phone.value.replace(/[\s\-ー−]/g,'')) ? [phone,'電話番号は正しい形式で入力してください（例: 090-1234-5678）。'] :
        !message.value.trim() ? [message,'お問い合わせ内容を入力してください。'] : null;
      if (invalid) { event.preventDefault(); error.textContent=invalid[1]; invalid[0].focus(); return; }
      // Formspree rejected legitimate submissions when autofill populated the old off-screen field.
      // CAPTCHA and Formshield remain enabled on the server.
      form.elements.namedItem('_gotcha').value = '';
      error.textContent=''; form.elements.namedItem('_replyto').value=email.value.trim();
      submit.disabled=true; buttonText.textContent='送信中...';
    });
    addEventListener('pageshow', () => { submit.disabled=false; buttonText.textContent='送信する'; });
  }

  // Procedural ink/silk field. No reference-site code or bitmap assets are used.
  const canvas = document.getElementById('ink-canvas');
  if (!canvas) return;
  let gl;
  try { gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}); } catch (_) { return; }
  if (!gl) return;
  const vertex = 'attribute vec2 position; varying vec2 uv; void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}';
  const fragment = `precision mediump float;
    varying vec2 uv; uniform float time; uniform vec2 pointer; uniform float aspect;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
    float fbm(vec2 p){float v=0.;float a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(3.1,7.2);a*=.5;}return v;}
    void main(){
      vec2 p=uv; p.x*=aspect; p+=pointer*.03;
      float t=time*.055;
      vec2 q=vec2(fbm(p*1.8+vec2(t,-t*.6)),fbm(p*1.7+vec2(4.2+t*.5,1.3)));
      float f=fbm(p*2.2+q*3.+vec2(-t*.6,t*.3));
      float fold=sin(p.y*7.5+p.x*1.8+f*6.5+t)*.5+.5;
      float ribbon=smoothstep(.22,.85,fold);
      float light=clamp(uv.x*.8+uv.y*.34+f*.5-.15,0.,1.);
      vec3 dark=vec3(.025,.014,.018), red=vec3(.68,.045,.027), hot=vec3(.97,.14,.075);
      vec3 col=mix(dark,red,smoothstep(.08,.88,light));
      col=mix(col,hot,smoothstep(.62,1.1,light)*.8);
      col*=.28+.72*ribbon;
      col+=vec3(.11,.016,.008)*pow(fold,12.)*(.5+uv.x);
      float grain=(hash(gl_FragCoord.xy+fract(time)*100.)-.5)*.075;
      col+=grain;
      col*=1.-.17*length(uv-.5);
      gl_FragColor=vec4(col,1.);
    }`;
  function compile(type,source){const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;}
  const vs=compile(gl.VERTEX_SHADER,vertex), fs=compile(gl.FRAGMENT_SHADER,fragment);
  if (!vs || !fs) return;
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const position=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  const uniforms={time:gl.getUniformLocation(program,'time'),pointer:gl.getUniformLocation(program,'pointer'),aspect:gl.getUniformLocation(program,'aspect')};
  let pointerX=0,pointerY=0,visible=true,frame=0,last=0;
  function resizeCanvas(){const rect=canvas.getBoundingClientRect(),scale=Math.min(devicePixelRatio,1.25);canvas.width=Math.round(rect.width*scale);canvas.height=Math.round(rect.height*scale);gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(uniforms.aspect,rect.width/rect.height);}
  resizeCanvas(); addEventListener('resize',resizeCanvas);
  document.querySelector('.hero').addEventListener('pointermove',event=>{pointerX=event.clientX/innerWidth-.5;pointerY=event.clientY/innerHeight-.5;},{passive:true});
  function render(now){frame=0;if(!visible||document.hidden)return;if(now-last>=32||reduced.matches){gl.uniform1f(uniforms.time,reduced.matches?0:now*.001);gl.uniform2f(uniforms.pointer,pointerX,pointerY);gl.drawArrays(gl.TRIANGLES,0,6);last=now;}if(!reduced.matches)frame=requestAnimationFrame(render);}
  function resume(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render);}
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resume();else{cancelAnimationFrame(frame);frame=0;}},{threshold:0}).observe(canvas);
  document.addEventListener('visibilitychange',resume); reduced.addEventListener('change',resume);resume();
})();
