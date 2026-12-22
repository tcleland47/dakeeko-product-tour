(function () {
  'use strict';
  const { chapters, version } = window.DakeekoTourCatalog;
  const lessons = chapters.flatMap(chapter => chapter.features.map(feature => ({ ...feature, chapter })));
  const ids = new Map(lessons.map((lesson, index) => [lesson.id, index]));
  const byId = id => document.getElementById(id);
  const player = byId('player');
  const appOrigin = document.querySelector('meta[name="dakeeko-app-origin"]')?.content ||
    (location.protocol === 'file:' ? 'https://compliance.dakeeko.com' : '');
  const search = byId('tour-search');
  const mobile = window.matchMedia('(max-width:820px)');
  let selected = 0, continuous = false;
  let captionObjectUrl;
  const recovery = byId('player-recovery');
  const status = byId('player-status');
  const retryButton = byId('retry-video');
  const nativeStreams = /^https?:$/.test(location.protocol) &&
    Boolean(player.canPlayType('application/vnd.apple.mpegurl') || player.canPlayType('application/x-mpegURL'));
  let sources = [], sourceIndex = 0, wantsPlayback = false, playbackErrors = [];
  const refs = [];
  const locationId = () => location.hash.slice(1);
  const mediaUrl = (id, ext) => 'media/' + id + '.' + ext + '?v=' + (window.DakeekoTourMediaRevisions?.[id] || version);
  function directory() {
    const query = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const nav = byId('chapters');
    const focused = document.activeElement?.closest('summary')?.parentElement?.dataset.chapter;
    const opened = new Set([...nav.querySelectorAll('details[open]')].map(el => el.dataset.chapter));
    nav.replaceChildren(); refs.length = 0;
    let count = 0;
    for (const chapter of chapters) {
      const list = chapter.features.filter(f => {
        const haystack = [chapter.title, f.title, f.path, f.note || '', ...f.steps].join(' ').toLowerCase();
        return query.every(word => haystack.includes(word));
      });
      if (!list.length) continue;
      const details = document.createElement('details'), summary = document.createElement('summary');
      details.dataset.chapter = chapter.id;
      details.open = Boolean(query.length || opened.has(chapter.id) || chapter === lessons[selected].chapter);
      summary.textContent = chapter.title; details.append(summary);
      for (const f of list) {
        const a = document.createElement('a'); a.href = '#' + f.id; a.textContent = f.title;
        if (lessons[selected].id === f.id) a.setAttribute('aria-current','page');
        a.onclick = event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); continuous = false; go(ids.get(f.id), false); if (mobile.matches) toggleDirectory(false);
          byId('lesson-content').focus({preventScroll:true});
        };
        details.append(a); refs.push(a);
      }
      nav.append(details); count += list.length;
      if (focused === chapter.id) summary.focus({preventScroll:true});
    }
    byId('matches').textContent = count ? count + (query.length ? ' matching lessons' : ' lessons in ' + chapters.length + ' chapters') : 'No lessons match. Try a feature name or control ID.';
  }
  function toggleDirectory(show) {
    byId('directory-body').hidden = !show;
    byId('directory-toggle').setAttribute('aria-expanded',String(show));
    byId('directory-toggle').textContent = show ? 'Hide chapters' : 'Browse chapters';
  }
  function show(index, play, retry = false) {
    selected = index; const f = lessons[index];
    byId('chapter-name').textContent = f.chapter.title; byId('version').textContent = version;
    byId('lesson-title').textContent = f.title; byId('lesson-path').textContent = f.path;
    document.title = f.title + ' · Dakeeko Product Tour';
    const openFeature = byId('open-feature');
    openFeature.href = f.id === 'demo' ? appOrigin + '/demo' : appOrigin + '/?tourLesson=' + encodeURIComponent(f.id);
    openFeature.textContent = f.id === 'demo' ? 'Try interactive demo ↗' : 'Open in Dakeeko ↗';
    byId('download').href = mediaUrl(f.id,'mp4');
    byId('open-video').href = byId('download').href;
    recovery.hidden = !mobile.matches;
    retryButton.hidden = true;
    const note = byId('lesson-note');
    if (note) { note.textContent = f.note || ''; note.hidden = !f.note; }
    byId('steps').replaceChildren(...f.steps.map(step => {const li=document.createElement('li');li.textContent=step;return li;}));
    byId('previous').disabled = index === 0; byId('next').disabled = index === lessons.length-1;
    byId('watch-all').textContent = continuous ? 'Stop full tour' : 'Watch the full tour';
    byId('player-status').textContent = ''; byId('link-status').textContent = '';
    const captionsOn = Array.from(player.textTracks).some(track => track.mode === 'showing');
    const rate = player.playbackRate;
    player.pause(); player.replaceChildren(); player.poster = mediaUrl(f.id,'webp');
    if (captionObjectUrl) { URL.revokeObjectURL(captionObjectUrl); captionObjectUrl = null; }
    const track = document.createElement('track'); track.kind='captions';track.srclang='en';track.label='English';track.src=mediaUrl(f.id,'vtt');
    if (location.protocol === 'file:' && window.DakeekoOfflineCaptions?.[f.id]) {
      captionObjectUrl = URL.createObjectURL(new Blob([window.DakeekoOfflineCaptions[f.id]], {type:'text/vtt'}));
      track.src = captionObjectUrl;
    }
    if (captionsOn) track.default = true;
    const revision = window.DakeekoTourMediaRevisions?.[f.id];
    sources = [];
    if (revision && /^https?:$/.test(location.protocol) && (mobile.matches || navigator.maxTouchPoints > 0)) {
      const prefix = 'streams/' + encodeURIComponent(f.id) + '/' + encodeURIComponent(revision) + '/';
      if (nativeStreams) sources.push({ name: 'Stream', url: prefix + 'lesson.m3u8' });
      sources.push({ name: 'Mobile MP4', url: prefix + 'mobile.mp4' });
      byId('open-video').href = prefix + 'mobile.mp4';
    }
    sources.push({ name: 'MP4', url: byId('download').href });
    if (retry && location.protocol !== 'file:') {
      const stamp = String(Date.now());
      for (const source of sources) {
        const fresh = new URL(source.url, document.baseURI);
        fresh.searchParams.set('retry', stamp);
        source.url = fresh.href;
      }
    }
    sourceIndex = 0;
    playbackErrors = [];
    wantsPlayback = play;
    player.append(track); player.src = sources[0].url; player.load();
    player.defaultPlaybackRate = rate;
    player.playbackRate = rate;
    if (captionsOn) track.track.mode = 'showing';
    directory();
    if (play) startPlayback();
  }
  function startPlayback() {
    const source = player.src;
    player.play().catch(error => {
      if (player.src === source && error.name === 'NotAllowedError' && !player.error)
        status.textContent = 'Tap Play on the video to continue.';
    });
  }
  function go(index,play) {
    if (index < 0 || index >= lessons.length) return;
    if (locationId() !== lessons[index].id) history.pushState(null,'','#'+lessons[index].id);
    show(index,play);
  }
  byId('watch-all').onclick=()=>{if(continuous){continuous=false;wantsPlayback=false;player.pause();byId('watch-all').textContent='Watch the full tour';}else{continuous=true;go(0,true);}};
  player.onended=()=>{if(!continuous)return;if(selected+1<lessons.length)go(selected+1,true);else{continuous=false;byId('watch-all').textContent='Watch the full tour';byId('player-status').textContent='Full tour complete.';}};
  player.onerror = () => {
    if (!player.error) return;
    playbackErrors.push(sources[sourceIndex].name + ' error ' + player.error.code);
    if (sourceIndex + 1 < sources.length) {
      const resumeAt = player.currentTime;
      player.src = sources[++sourceIndex].url;
      player.load();
      if (Number.isFinite(resumeAt) && resumeAt > 0) player.currentTime = resumeAt;
      if (wantsPlayback) startPlayback();
      return;
    }
    recovery.hidden = false;
    retryButton.hidden = false;
    status.textContent = 'This lesson could not play. ' + playbackErrors.join('. ') + '.';
  };
  // Keep play() inside the tap gesture so mobile browsers can restart with sound.
  retryButton.onclick = () => show(selected, true, true);
  player.addEventListener('play', () => { wantsPlayback = true; });
  player.addEventListener('pause', () => {
    if (!player.error && !player.ended && player.readyState >= 2) wantsPlayback = false;
  });
  player.addEventListener('playing', () => { status.textContent = ''; recovery.hidden = !mobile.matches; retryButton.hidden = true; });
  byId('previous').onclick = () => go(selected - 1, continuous);
  byId('next').onclick = () => go(selected + 1, true);
  byId('copy-link').onclick=async()=>{const standalone=document.querySelector('meta[name="dakeeko-app-origin"]') && /^https?:$/.test(location.protocol);
    const url=new URL(standalone ? location.href : 'https://compliance.dakeeko.com/product-tour/index.html');url.search='';url.hash=lessons[selected].id;
    try{await navigator.clipboard.writeText(url.href);byId('link-status').textContent='Lesson link copied.';}catch{byId('link-status').textContent=url.href;}};
  byId('directory-toggle').onclick=()=>toggleDirectory(byId('directory-body').hidden);
  search.addEventListener('input',directory);
  window.addEventListener('hashchange',()=>{if(locationId()==='lesson-content')return;continuous=false;show(ids.get(locationId())??0,false);});
  mobile.addEventListener('change',()=>toggleDirectory(!mobile.matches));
  toggleDirectory(!mobile.matches);show(ids.get(locationId())??0,false);
})();
