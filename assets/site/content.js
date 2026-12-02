const catLabel={branding:'Branding',branded:'Branded Video',interview:'Interview',editorial:'Editorial',advertorial:'Advertorial'};

function normalizePostRecord(raw){
  if(!raw||typeof raw!=='object') return raw;
  const img=String(raw.img||raw.coverImage||'').trim();
  return {
    id:raw.id,
    cat:String(raw.cat||'Essay').trim()||'Essay',
    title:String(raw.title||'').trim(),
    author:String(raw.author||'WRITE NOW COMPANY').trim()||'WRITE NOW COMPANY',
    media:String(raw.media||raw.cat||'Essay').trim()||String(raw.cat||'Essay').trim()||'Essay',
    date:String(raw.date||'').trim(),
    excerpt:String(raw.excerpt||'').trim(),
    content:String(raw.content||'').trim(),
    img,
    imageAlt:String(raw.imageAlt||'').trim(),
    hasImg:raw.hasImg===true||raw.hasImg==='true'||raw.hasImg===1||raw.hasImg==='1'||!!img
  };
}
function normalizePostListData(data){
  if(!Array.isArray(data)) return null;
  return data.filter(item=>item&&typeof item==='object').map(normalizePostRecord);
}

function normalizeProjectRecord(raw){
  if(!raw||typeof raw!=='object') return raw;
  const sec=(raw.sectionImages&&typeof raw.sectionImages==='object')?raw.sectionImages:{};
  const summary=String(raw.summary??'').trim();
  const executionImages=Array.isArray(raw.executionImages)
    ? raw.executionImages
    : String(raw.executionImages||'').trim()
      ? [String(raw.executionImages||'').trim()]
    : Array.isArray(sec.execution)
      ? sec.execution
      : [];
  return {
    id:raw.id,
    title:String(raw.title||'').trim(),
    cat:String(raw.cat||'branding').trim()||'branding',
    agencyClient:String(raw.agencyClient||'').trim(),
    year:String(raw.year||'').trim(),
    role:String(raw.role||'').trim(),
    isPrivate:raw.isPrivate===true||raw.isPrivate==='true'||raw.isPrivate===1||raw.isPrivate==='1',
    thumb:String(raw.thumb||raw.prjThumb||'').trim(),
    thumbAlt:String(raw.thumbAlt||'').trim(),
    imageAlts:raw.imageAlts||{},
    ...(summary&&{summary}),
    intro:String(raw.intro||raw.desc||'').trim(),
    desc:String(raw.desc||raw.intro||'').trim(),
    context:String(raw.context||'').trim(),
    insightTitle:String(raw.insightTitle||'').trim(),
    insightBody:String(raw.insightBody||'').trim(),
    concept:String(raw.concept||'').trim(),
    strategyTitle:String(raw.strategyTitle||'').trim(),
    strategyBody:String(raw.strategyBody||'').trim(),
    execution:Array.isArray(raw.execution)
      ? raw.execution.map(v=>String(v||'').trim()).filter(Boolean).join('\n')
      : String(raw.execution||'').trim(),
    result:String(raw.result||'').trim(),
    leadImage:String(raw.leadImage||sec.lead||'').trim(),
    contextImage:String(raw.contextImage||sec.context||'').trim(),
    insightImage:String(raw.insightImage||sec.insight||'').trim(),
    insightStrategyVideo:String(raw.insightStrategyVideo||sec.insightStrategyVideo||'').trim(),
    conceptImage:String(raw.conceptImage||sec.concept||'').trim(),
    conceptPairA:String(raw.conceptPairA||sec.conceptPairA||'').trim(),
    conceptPairB:String(raw.conceptPairB||sec.conceptPairB||'').trim(),
    strategyImage:String(raw.strategyImage||sec.strategy||'').trim(),
    executionImages:executionImages.map(v=>String(v||'').trim()).filter(Boolean)
  };
}
function normalizeProjectListData(data){
  if(!Array.isArray(data)) return null;
  return data.filter(item=>item&&typeof item==='object').map(normalizeProjectRecord);
}

function toEmbedUrl(url){
  const u=(url||'').trim();
  if(!u) return '';
  // Already embed-like
  if(/\/embed\//i.test(u) || /player\.vimeo\.com\/video\//i.test(u)) return u;
  try{
    const x=new URL(u, 'https://writenowcompany.com/');
    const host=x.hostname.replace(/^www\./,'');

    // YouTube
    if(host==='youtu.be'){
      const id=x.pathname.split('/').filter(Boolean)[0];
      return id?`https://www.youtube.com/embed/${id}`:u;
    }
    if(host==='youtube.com' || host==='m.youtube.com' || host==='music.youtube.com'){
      if(x.pathname==='/watch'){
        const id=x.searchParams.get('v');
        return id?`https://www.youtube.com/embed/${id}`:u;
      }
      const m=x.pathname.match(/\/shorts\/([^/?#]+)/i);
      if(m&&m[1]) return `https://www.youtube.com/embed/${m[1]}`;
      const e=x.pathname.match(/\/embed\/([^/?#]+)/i);
      if(e&&e[1]) return `https://www.youtube.com/embed/${e[1]}`;
    }

    // Vimeo
    if(host==='vimeo.com'){
      const id=x.pathname.split('/').filter(Boolean)[0];
      return id?`https://player.vimeo.com/video/${id}`:u;
    }
  }catch(e){}
  return u;
}
function projectResolveMediaSource(src){
  const u=String(src||'').trim();
  if(!u||u==='.') return null;
  if(/^(?!https?:|data:image\/)[a-z][a-z\d+.-]*:/i.test(u)) return null;
  const isVideoFile=/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(u);
  const isImageFile=/\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(u);
  const embed=toEmbedUrl(u);
  const isEmbedLike=(embed && embed!==u) || /\/embed\//i.test(u) || /player\.vimeo\.com\/video\//i.test(u);
  if(isVideoFile) return {type:'video',src:u};
  if(isImageFile) return {type:'image',src:u};
  if(isEmbedLike) return {type:'iframe',src:embed||u};
  if(/^https?:\/\//i.test(u)) return {type:'image',src:u};
  if(!/^\w+:\/\//.test(u)) return {type:'image',src:u};
  return {type:'image',src:u};
}
function projectBuildEmbedPlaybackUrl(url, opts={}){
  const src=String(url||'').trim();
  if(!src) return '';
  const {autoplay=false}=opts;
  try{
    const x=new URL(src, 'https://writenowcompany.com/');
    const host=x.hostname.replace(/^www\./,'');
    if(/youtube\.com|youtu\.be|youtube-nocookie\.com/i.test(host)){
      const match=x.pathname.match(/\/embed\/([^/?#]+)/i);
      const id=match&&match[1]?match[1]:'';
      x.searchParams.set('controls','0');
      x.searchParams.set('rel','0');
      x.searchParams.set('modestbranding','1');
      x.searchParams.set('playsinline','1');
      x.searchParams.set('mute','1');
      x.searchParams.set('loop','1');
      if(id) x.searchParams.set('playlist',id);
      if(autoplay) x.searchParams.set('autoplay','1');
      else x.searchParams.delete('autoplay');
      return x.toString();
    }
    if(/vimeo\.com/i.test(host)){
      x.searchParams.set('controls','0');
      x.searchParams.set('muted','1');
      x.searchParams.set('loop','1');
      x.searchParams.set('playsinline','1');
      if(autoplay){
        x.searchParams.set('autoplay','1');
        x.searchParams.set('background','1');
      }else{
        x.searchParams.delete('autoplay');
        x.searchParams.delete('background');
      }
      return x.toString();
    }
    if(autoplay){
      x.searchParams.set('autoplay','1');
      x.searchParams.set('muted','1');
      x.searchParams.set('loop','1');
    }
    return x.toString();
  }catch(e){
    return src;
  }
}

function projectEsc(s){
  return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function projectNl(s){
  return projectEsc(s).replace(/\n/g,'<br>');
}
function projectPdFigure(src,alt){
  if(!src||typeof src!=='string'||!src.trim()) return '';
  return `<figure class="pd-figure"><img src="${projectEsc(src.trim())}" alt="${projectEsc(alt)}" loading="lazy" decoding="async"></figure>`;
}
function projectPdPairFigure(srcA,srcB,renderMedia){
  const a=srcA&&String(srcA).trim(), b=srcB&&String(srcB).trim();
  if(!a && !b) return '';
  if(a && b) return `<div class="pd-figure--pair">${renderMedia(a)}${renderMedia(b)}</div>`;
  return renderMedia(a||b);
}
function projectPdVideo(src,kicker,renderMedia){
  const label=(kicker||'').trim();
  const fig=renderMedia(src);
  if(!fig) return '';
  return `<section class="pd-block">${label?`<h2 class="pd-kicker">${projectEsc(label)}</h2>`:''}${fig}</section>`;
}
function projectPdMedia(src,alt){
  const media=projectResolveMediaSource(src);
  if(!media||!media.src) return '';
  if(media.type==='video'){
    // inline video (autoplay on viewport via observer)
    return `<figure class="pd-figure"><video src="${projectEsc(media.src)}" muted playsinline loop preload="metadata" data-pd-autoplay="video"></video></figure>`;
  }
  if(media.type==='iframe'){
    const autoplaySrc=projectBuildEmbedPlaybackUrl(media.src,{autoplay:true});
    return `<figure class="pd-figure"><iframe src="about:blank" title="${projectEsc(alt)}" data-pd-autoplay="iframe" data-autoplay-src="${projectEsc(autoplaySrc)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></figure>`;
  }
  return projectPdFigure(media.src,alt);
}
function projectPdSection(kicker,text){
  const raw=Array.isArray(text)?text.map(x=>String(x==null?'':x)).join('\n'):String(text==null?'':text);
  const t=raw.trim();
  if(!t) return '';
  return `<section class="pd-block"><h2 class="pd-kicker">${projectEsc(kicker)}</h2><p class="pd-prose">${projectNl(t)}</p></section>`;
}
function projectPdSplitSection(kicker,title,body){
  const a=(title||'').trim(), b=(body||'').trim();
  if(!a && !b) return '';
  return `<section class="pd-block pd-block--columns"><h2 class="pd-kicker">${projectEsc(kicker)}</h2><div class="pd-columns"><div class="pd-col pd-col--title"><h3 class="pd-col-head">${a?projectNl(a):'—'}</h3></div><div class="pd-col pd-col--body"><div class="pd-prose">${b?projectNl(b):''}</div></div></div></section>`;
}
function projectBuildSectionImages(data){
  const norm=normalizeProjectRecord(data||{});
  const sec={
    lead:String(norm.leadImage||'').trim(),
    context:String(norm.contextImage||'').trim(),
    insight:String(norm.insightImage||'').trim(),
    insightStrategyVideo:String(norm.insightStrategyVideo||'').trim(),
    concept:String(norm.conceptImage||'').trim(),
    conceptPairA:String(norm.conceptPairA||'').trim(),
    conceptPairB:String(norm.conceptPairB||'').trim(),
    strategy:String(norm.strategyImage||'').trim(),
    execution:Array.isArray(norm.executionImages)?norm.executionImages.map(v=>String(v||'').trim()).filter(Boolean):[]
  };
  return sec;
}
function projectAppendHeroSource(media, seen, urlRaw){
  const resolved=projectResolveMediaSource(urlRaw);
  if(!resolved||!resolved.src||seen.has(resolved.src)) return;
  seen.add(resolved.src);
  if(!media.some(m=>m.type===resolved.type&&m.src===resolved.src)){
    media.push(resolved);
  }
}
function projectFirstSectionImageThumb(item){
  const sec=projectBuildSectionImages(item);
  const order=[sec.lead,sec.context,sec.insight,sec.concept,sec.strategy];
  for(let i=0;i<order.length;i++){
    const u=String(order[i]||'').trim();
    if(u) return u;
  }
  const ex=Array.isArray(sec.execution)?sec.execution:[];
  for(let j=0;j<ex.length;j++){
    const u=String(ex[j]||'').trim();
    if(u) return u;
  }
  return '';
}

function projectIsPrivate(p){
  if(!p) return false;
  const v=p.isPrivate;
  return v===true||v==='true'||v===1||v==='1';
}

function getPostYear(post){
  const m=String(post?.date||'').match(/(\d{4})/);
  return m?m[1]:'—';
}
function getPostYearLabel(post){
  const m=String(post?.date||'').match(/(\d{4})\.\s*(\d{2})/);
  if(m) return `${m[1]}. ${m[2]}`;
  return getPostYear(post);
}
function getPostAuthor(post){
  return String(post?.author||'WRITE NOW COMPANY').trim() || 'WRITE NOW COMPANY';
}
function getPostMedia(post){
  return String(post?.media||post?.cat||'Essay').trim() || 'Essay';
}

function splitColumnText(text){
  return String(text||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
}

function renderProjectDetail(item){
  const data=item;
  const pdMedia = src => projectPdMedia(src, projectImageAlt(item, src));
  const agencyClient=String(
    (data.agencyClient!=null && String(data.agencyClient).trim())
      ? data.agencyClient
      : [data.agency||'WRITE NOW COMPANY', data.client||''].map(x=>String(x||'').trim()).filter(Boolean).join(' + ')
  ).trim();
  const introRaw=((data.intro||data.desc||'').trim());
  const sec=projectBuildSectionImages(data);
  const contextText=String(data.context||'').trim();
  const insightTitle=String(data.insightTitle||'').trim();
  const insightBody=String(data.insightBody||'').trim();
  const conceptText=String(data.concept||'').trim();
  const strategyTitle=String(data.strategyTitle||'').trim();
  const strategyBody=String(data.strategyBody||'').trim();
  const executionText=String(data.execution||'').trim();
  const resultText=String(data.result||'').trim();
  const hasContext=contextText.length>0;
  const hasInsight=insightTitle.length>0||insightBody.length>0;
  const hasConcept=conceptText.length>0;
  const hasStrategy=strategyTitle.length>0||strategyBody.length>0;
  const hasExecution=executionText.length>0||sec.execution.length>0;
  const hasResult=resultText.length>0;
  let html='';
  html+=renderProjectHero(item);
  html+=`<header class="pd-header"><h1 class="project-detail-title" id="projectTitle">${data.title ? projectEsc(data.title) : `<span aria-hidden="true">—</span><span class="visually-hidden">프로젝트 ${projectEsc(data.id)}</span>`}</h1>`;
  if(data.summary) html+=`<p class="pd-intro">${projectNl(data.summary)}</p>`;
  if(introRaw) html+=`<p class="pd-intro">${projectNl(introRaw)}</p>`;
  html+='<dl class="pd-meta-strip">';
  html+=`<div><dt>AGENCY + CLIENT</dt><dd>${projectEsc(agencyClient||'—')}</dd></div>`;
  html+=`<div><dt>Role</dt><dd>${projectEsc(data.role||'—')}</dd></div>`;
  html+=`<div><dt>Date</dt><dd>${projectEsc(data.year||'—')}</dd></div>`;
  html+=`<div><dt>Category</dt><dd>${projectEsc(catLabel[data.cat]||data.cat||'—')}</dd></div>`;
  html+='</dl></header>';
  html+=pdMedia(sec.lead);
  if(hasContext){
    html+=projectPdSection('Context',contextText);
    html+=pdMedia(sec.context);
  }
  if(hasInsight){
    html+=projectPdSplitSection('Insight',insightTitle,insightBody);
    html+=pdMedia(sec.insight);
    html+=projectPdVideo(sec.insightStrategyVideo,'Bridge Media',pdMedia);
  }
  if(hasConcept){
    html+=projectPdSection('Concept',conceptText);
    html+=pdMedia(sec.concept);
    html+=projectPdPairFigure(sec.conceptPairA,sec.conceptPairB,pdMedia);
  }
  if(hasStrategy){
    html+=projectPdSplitSection('Strategy',strategyTitle,strategyBody);
    html+=pdMedia(sec.strategy);
  }
  if(hasExecution){
    html+=projectPdSection('Execution',executionText);
    sec.execution.forEach(src=>{html+=pdMedia(src);});
  }
  if(hasResult){
    html+=projectPdSection('Result',resultText);
  }
  return html;
}

function getProjectMedia(data){
  const sec=projectBuildSectionImages(data);
  const media=[];
  const seen=new Set();
  const heroQueue=[
    data.thumb,
    sec.lead,
    sec.context,
    sec.insight,
    sec.concept,
    sec.conceptPairA,
    sec.conceptPairB,
    sec.strategy,
    ...(Array.isArray(sec.execution)?sec.execution:[]),
    sec.insightStrategyVideo
  ];
  heroQueue.forEach(u=>projectAppendHeroSource(media,seen,u));
  return media;
}

const sitePaths = {home:'/', about:'/about/', project:'/project/', services:'/services/', column:'/column/', typing:'/play/'};

function contentPath(section, id){
  const value=String(id??'');
  if(!/^[a-z0-9][a-z0-9-]*$/.test(value)) return '';
  return sitePaths[section]+value+'/';
}

function projectImageAlt(item, src){
  return String(item.imageAlts?.[src] ?? (src===item.thumb && item.thumbAlt ? item.thumbAlt : item.title) ?? '');
}

function projectHeroMedia(item, media){
  if(!media) return '<div class="w2-ph"><span>No media</span></div>';
  const alt=projectEsc(projectImageAlt(item, media.src)||item.title||'프로젝트 미디어');
  const src=projectEsc(media.src);
  if(media.type==='video') return `<video src="${src}" aria-label="${alt}" autoplay muted playsinline loop preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;"></video>`;
  if(media.type==='iframe'){
    const playback=projectEsc(projectBuildEmbedPlaybackUrl(media.src,{autoplay:true}));
    return `<iframe src="${playback}" title="${alt}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
  }
  return `<img src="${src}" alt="${alt}">`;
}

function renderProjectHero(item){
  return `<div class="pd-hero"><div class="project-reel" id="projectReel">${projectHeroMedia(item,getProjectMedia(item)[0])}</div><div class="project-dots" id="projectDots"></div></div>`;
}

function projectCardMarkup(item, href){
  const source=item.thumb||projectFirstSectionImageThumb(item)||item.images?.[0];
  const media=projectResolveMediaSource(source);
  const title=projectEsc(item.title||'프로젝트 '+item.id);
  let preview=`<div class="w2-card-ph">${projectEsc(catLabel[item.cat]||item.cat||'Project')}</div>`;
  if(media){
    if(media.type==='image'){
      preview=`<img src="${projectEsc(media.src)}" alt="${projectEsc(projectImageAlt(item,media.src))}" loading="lazy" draggable="false">`;
    }else{
      preview=projectHeroMedia(item,media);
    }
  }
  const wrapper=href?'a':'div';
  const link=href?` href="${projectEsc(href)}" aria-label="${title}"`:'';
  return `<${wrapper} class="project-card__float"${link}>
    <div class="project-card-wrapper card-wrapper">
      <div class="project-card-inner card-inner">
        <div class="project-card__face project-card__face--front card-front">${preview}</div>
        <div class="project-card__face project-card__face--back card-back"><span aria-hidden="true"></span></div>
      </div>
    </div>
  </${wrapper}>`;
}

function postRowMarkup(post, index){
  return `<span class="col-cell-box col-num">${String(index+1).padStart(2,'0')}</span>
    <span class="col-cell-box col-title-cell"><span class="col-title-main">${projectEsc(post.title)}</span></span>
    <span class="col-cell-box col-media-cell"><span class="col-meta-label">매체</span><span class="col-meta-value">${projectEsc(getPostMedia(post))}</span></span>
    <span class="col-cell-box col-year-cell"><span class="col-meta-label">연도</span><span class="col-meta-value">${projectEsc(getPostYearLabel(post))}</span></span>`;
}

function postDetailFields(post){
  const summary=splitColumnText(post.excerpt||post.content);
  const paragraphs=splitColumnText(post.content||post.excerpt);
  const author=projectEsc(getPostAuthor(post));
  const media=projectEsc(getPostMedia(post));
  const title=projectEsc(post.title);
  const cover=post.hasImg&&projectResolveMediaSource(post.img)?.type==='image'
    ? `<img src="${projectEsc(post.img)}" alt="${projectEsc(post.imageAlt||post.title)}">`
    : `<div class="col-detail-cover-placeholder">${media}</div>`;
  return {
    kicker:media, title, cover, author, media,
    date:projectEsc(post.date||getPostYearLabel(post)),
    summary:(summary.length?summary.map(projectEsc):[`${author}의 글입니다.`]).map(text=>`<p>${text}</p>`).join(''),
    article:(paragraphs.length?paragraphs.map(projectEsc):[title]).map(text=>`<div class="col-detail-section"><p class="col-detail-copy">${text}</p></div>`).join('')
  };
}

if(typeof module==='object'&&module.exports){
  module.exports={
    catLabel, sitePaths, contentPath, projectEsc, normalizeProjectListData, normalizePostListData,
    projectIsPrivate, projectImageAlt, projectResolveMediaSource, getProjectMedia, renderProjectDetail,
    projectCardMarkup, postRowMarkup, postDetailFields, getPostAuthor
  };
}
