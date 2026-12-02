const fs = require('node:fs');
const path = require('node:path');
const {
  catLabel, sitePaths, contentPath, projectEsc: esc, normalizeProjectListData, normalizePostListData,
  projectIsPrivate, projectImageAlt, projectResolveMediaSource, getProjectMedia, renderProjectDetail,
  projectCardMarkup, postRowMarkup, postDetailFields, getPostAuthor
} = require('../assets/site/content.js');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const site = new URL('https://' + read('CNAME').trim());
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const name = 'WRITE NOW COMPANY';
const defaultImage = {src:'assets/project/sks-seoul/stills/lead.webp', alt:'SKS Seoul 프로젝트 이미지'};
const brand = new URL('#organization', site).href;
const person = new URL('/about/#eunjae-lee', site).href;
const website = new URL('#website', site).href;
const menus = {
  home: {
    title:'롸잍나우컴퍼니 | 콘텐츠 기획 스튜디오',
    description:'WRITE NOW COMPANY는 브랜드 콘텐츠, 인터뷰, 매거진, 캠페인을 기획하고 제작하는 콘텐츠 스튜디오입니다.',
    type:'WebPage'
  },
  about: {
    title:'About | WRITE NOW COMPANY',
    description:'롸잍나우컴퍼니와 대표 이은재를 소개합니다. 브랜드의 맥락을 살펴 영상, 에디토리얼, 오프라인 콘텐츠를 기획하고 제작합니다.',
    type:'AboutPage'
  },
  project: {
    title:'Project | WRITE NOW COMPANY',
    description:'SKS Seoul, 마리끌레르와 샤넬, JTBC 서울마라톤 등 롸잍나우컴퍼니의 콘텐츠 제작 프로젝트를 살펴보세요.',
    type:'CollectionPage'
  },
  services: {
    title:'Services | WRITE NOW COMPANY',
    description:'브랜드 필름, 인터뷰, 캠페인 영상, 화보, 카피라이팅, 매거진과 공간 기획까지 롸잍나우컴퍼니의 제작 서비스를 소개합니다.',
    type:'WebPage'
  },
  column: {
    title:'Column | WRITE NOW COMPANY',
    description:'롸잍나우컴퍼니의 칼럼을 읽어보세요. 콘텐츠 제작과 웹사이트 구축 경험을 기록합니다.',
    type:'CollectionPage'
  },
  typing: {
    title:'PLAY! | WRITE NOW COMPANY',
    description:'롸잍나우컴퍼니의 타자 게임입니다. 문장을 입력해 점수, 타이핑 속도와 정확도 기록에 도전하세요.',
    type:'WebPage'
  }
};

function parseRecords(file, normalize){
  const input = JSON.parse(read(file));
  if(!Array.isArray(input)) throw new Error(file+' must contain an array.');
  const seen = new Set();
  for(const item of input){
    if(!item || typeof item!=='object' || Array.isArray(item)) throw new Error(file+' contains an invalid record.');
    if(!Object.keys(item).length) continue;
    const id = String(item.id??'');
    if(!contentPath('project', id) || seen.has(id)) throw new Error(file+' has a missing, invalid or duplicate id: '+id);
    seen.add(id);
  }
  return normalize(input);
}

const projects = parseRecords('projects.json', normalizeProjectListData).filter(item => item.id!=null && !projectIsPrivate(item));
const posts = parseRecords('posts.json', normalizePostListData);
const articles = posts.filter(item => item.id!=null && item.title);
const projectRoutes = projects.map(item => contentPath('project',item.id));
const postRoutes = articles.map(item => contentPath('column',item.id));

function description(...fields){
  const text = fields.find(field => String(field??'').trim()) || '';
  const compact = String(text).trim().replace(/\s+/g, ' ');
  const chars = Array.from(compact);
  return chars.length > 155 ? chars.slice(0,154).join('').trimEnd()+'…' : compact;
}

function projectPage(item){
  const category = catLabel[item.cat] || item.cat;
  const fallbackTitle = '프로젝트 '+item.id;
  const image = getProjectMedia(item).find(media => media.type==='image' && /^https?:$/.test(new URL(media.src,site).protocol));
  return {
    section:'project', item, route:contentPath('project',item.id), noindex:!item.title,
    title:(item.title||fallbackTitle)+' | '+name,
    description:description(item.summary,item.intro,item.context,item.execution,item.result,
      (item.title||fallbackTitle)+' · '+[category,item.year,item.role].filter(Boolean).join(' · ')),
    image:image && {src:image.src, alt:projectImageAlt(item,image.src)||item.title},
    type:'WebPage'
  };
}

function articleDate(raw){
  const match = /^(\d{4})[.-]\s*(\d{2})[.-]\s*(\d{2})\.?$/.exec(raw);
  if(!match) return undefined;
  const date = match.slice(1).join('-');
  const stamp = new Date(date);
  return !Number.isNaN(stamp.valueOf()) && stamp.toISOString().slice(0,10)===date ? date : undefined;
}

function postPage(item){
  const image = item.hasImg && projectResolveMediaSource(item.img)?.type==='image' && /^https?:$/.test(new URL(item.img,site).protocol);
  return {
    section:'column', item, route:contentPath('column',item.id),
    title:item.title+' | '+name,
    description:description(item.excerpt,item.content,item.title),
    image:image ? {src:item.img,alt:item.imageAlt||item.title} : undefined,
    type:'WebPage', article:true
  };
}

function structuredData(page, url, image){
  const organization = {
    '@type':'Organization','@id':brand,name,
    alternateName:'롸잍나우컴퍼니',url:site.href,
    email:'leboratorial@gmail.com',sameAs:['https://instagram.com/write_now_company']
  };
  const siteEntity = {'@type':'WebSite','@id':website,url:site.href,name,inLanguage:'ko-KR',publisher:{'@id':brand}};
  const webPage = {
    '@type':page.type,'@id':url+'#webpage',url,name:page.title,description:page.description,
    inLanguage:'ko-KR',isPartOf:{'@id':website}
  };
  const graph = [organization,siteEntity,webPage];
  const owner = {'@type':'Person','@id':person,name:'이은재',jobTitle:'대표',worksFor:{'@id':brand},url:new URL('/about/',site).href};
  if(page.section==='about'){
    webPage.mainEntity = {'@id':brand};
    webPage.about = [{'@id':brand},{'@id':person}];
    graph.push(owner);
  }
  if(page.section==='project' && page.item?.title){
    webPage.mainEntity = {'@id':url+'#project'};
    graph.push({
      '@type':'CreativeWork','@id':url+'#project',name:page.item.title,url,
      description:page.description,genre:catLabel[page.item.cat]||page.item.cat,
      creator:{'@id':brand},...(page.image&&{image})
    });
  }
  if(page.article){
    const author = getPostAuthor(page.item);
    const authorEntity = author===name ? {'@id':brand} : author===owner.name ? {'@id':person} : {'@type':'Person',name:author};
    if(author===owner.name) graph.push(owner);
    graph.push({
      '@type':'Article','@id':url+'#article',headline:page.item.title,description:page.description,
      mainEntityOfPage:{'@id':webPage['@id']},inLanguage:'ko-KR',author:authorEntity,publisher:{'@id':brand},
      datePublished:articleDate(page.item.date),...(page.image&&{image})
    });
    webPage.mainEntity = {'@id':url+'#article'};
  }
  return {'@context':'https://schema.org','@graph':graph};
}

function metadata(page){
  const url = new URL(page.route,site).href;
  const preview = page.image || defaultImage;
  const image = new URL(preview.src,site).href;
  const meta = (attribute, key, value) => `<meta ${attribute}="${key}" content="${esc(value)}">`;
  return [
    `<title>${esc(page.title)}</title>`,
    meta('name','description',page.description),
    `<link rel="canonical" href="${esc(url)}">`,
    ...(page.noindex ? [meta('name','robots','noindex, follow')] : []),
    meta('property','og:type',page.article?'article':'website'),
    meta('property','og:site_name',name),
    meta('property','og:locale','ko_KR'),
    meta('property','og:title',page.title),
    meta('property','og:description',page.description),
    meta('property','og:url',url),
    meta('property','og:image',image),
    meta('property','og:image:alt',preview.alt),
    meta('name','twitter:card','summary_large_image'),
    meta('name','twitter:title',page.title),
    meta('name','twitter:description',page.description),
    meta('name','twitter:image',image),
    meta('name','twitter:image:alt',preview.alt),
    `<script type="application/ld+json">${json(structuredData(page,url,image))}</script>`
  ].join('\n');
}

const template = read('_site-src/page.html');
const sections = Object.fromEntries(
  template.split(/^<!-- (HERO|HOME|ABOUT|SERVICES|PROJECT|PROJECT DETAIL|COLUMN|TYPING|FOOTER|COLUMN DETAIL|EDITORS AND MODALS|RUNTIME) -->\n/gm)
    .flatMap((part,index,parts) => index%2 ? [[part,parts[index+1]]] : index===0 ? [['head',part]] : [])
);

function dormant(markup){
  return `<template data-inactive>\n${markup.trim()}\n</template>\n`;
}

function main(markup, label = ''){
  return markup.replace(/^(\s*)<div( [^>]+)>/, `$1<main$2${label ? ' aria-labelledby="'+label+'"' : ''}>`)
    .replace(/<\/div>(\s*)$/, '</main>$1');
}

function projectCards(){
  if(!projects.length) return '<div class="empty-state" style="grid-column:1/-1"><p>프로젝트가 아직 없습니다</p></div>';
  return projects.map((item,index) => `<article class="project-card" data-project-id="${esc(item.id)}" style="--card-i:${index}">${projectCardMarkup(item,projectRoutes[index])}</article>`).join('\n');
}

function postRows(){
  if(!posts.length) return '<div class="empty-state"><p>아직 작성된 글이 없습니다</p></div>';
  return posts.map((post,index) => {
    const href=post.title && contentPath('column',post.id);
    const tag=href?'a':'div';
    return `<${tag} class="col-row"${href?` href="${esc(href)}"`:''}>${postRowMarkup(post,index)}</${tag}>`;
  }).join('\n');
}

function chrome(section){
  switch(section){
    case 'home': return 'home-clean-chrome';
    case 'about': return 'nav-immersive-chrome about-with-work';
    case 'services': return 'nav-immersive-chrome services-page-lock services-mobile-nav-solid';
    case 'project': return 'nav-immersive-chrome project-page-chrome';
    default: return 'nav-immersive-chrome column-play-chrome';
  }
}

function render(page){
  const {section, item, article} = page;
  const project = section==='project' && item;
  const detail = project ? 'project' : article ? 'column' : '';
  const head = sections.head
    .replace('<!-- PAGE_METADATA -->',() => metadata(page))
    .replace('{{bodyClasses}}',chrome(section)+(project?' project-detail-open':''))
    .replace('{{page}}',section)
    .replace('{{detailData}}', detail ? ` data-detail="${detail}"` : '')
    .replace(`data-page="${section}" class=""`,`data-page="${section}" class="active"${detail?'':' aria-current="page"'}`);
  const hero = section==='home' ? sections.HERO :
    dormant(sections.HERO.replace('class="hero-splash" aria-hidden="false"','class="hero-splash hero-splash--hidden" aria-hidden="true"'));
  let html = head + hero;
  for(const view of Object.keys(sitePaths)){
    let markup = sections[view.toUpperCase()].replace('class="page active"','class="page"');
    if(view==='project') markup = markup.replace('<!-- PROJECT_CARDS -->',view===section&&!detail ? projectCards : '');
    if(view==='column') markup = markup
      .replace('<!-- POST_ROWS -->',view===section&&!detail ? postRows : '')
      .replace('<!-- POST_COUNT -->',String(posts.length).padStart(2,'0')+' WRITINGS');
    if(view===section){
      markup = markup.replace('class="page"',`class="page active${project?' project-detail-open':''}"`+(detail?' inert aria-hidden="true"':''));
      html += detail ? markup : main(markup);
    }else{
      html += dormant(markup);
    }
  }
  html += sections.FOOTER;
  let projectDetail = sections['PROJECT DETAIL'];
  let columnDetail = sections['COLUMN DETAIL'];
  if(project){
    projectDetail = projectDetail.replace('inert aria-hidden="true" class=""','class="on"').replace('<!-- PROJECT_CONTENT -->',() => renderProjectDetail(item));
    html += main(projectDetail,'projectTitle') + dormant(columnDetail);
  }else if(article){
    const fields = postDetailFields(item);
    columnDetail = columnDetail.replace('class="col-detail-bd" id="colDetailBd" inert', 'class="col-detail-bd open" id="colDetailBd"')
      .replace(/<!-- POST_([A-Z]+) -->/g, (_,key) => fields[key.toLowerCase()]);
    html += dormant(projectDetail) + main(columnDetail,'colDetailTitle');
  }else{
    html += dormant(projectDetail) + dormant(columnDetail);
  }
  html += dormant(sections['EDITORS AND MODALS']);
  html += sections.RUNTIME.replace('<!-- ROUTE_DATA -->',() => `<script type="application/json" id="siteData">${json({
    projectRoutes,postRoutes,...(project&&{project:item})
  })}</script>`);
  return '<!-- Generated by node _site-src/build.cjs -->\n'+html;
}

const pages = [
  ...Object.entries(menus).map(([section,page]) => ({...page,section,route:sitePaths[section]})),
  ...projects.map(projectPage), ...articles.map(postPage)
];
const files = new Map(pages.map(page => [page.route.slice(1)+'index.html',render(page)]));
files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.filter(page => !page.noindex).map(page => `  <url><loc>${esc(new URL(page.route,site).href)}</loc></url>\n`).join('') +
  '</urlset>\n');

function stalePages(){
  const stale = [];
  for(const section of ['project','column']){
    const folder = path.join(root, section);
    if(!fs.existsSync(folder)) continue;
    for(const entry of fs.readdirSync(folder,{withFileTypes:true})){
      if(!entry.isDirectory()) continue;
      const file = `${section}/${entry.name}/index.html`;
      if(files.has(file) || !fs.existsSync(path.join(root,file))) continue;
      if(read(file).startsWith('<!-- Generated by node _site-src/build.cjs -->')) stale.push(file);
    }
  }
  return stale;
}

const check = process.argv.includes('--check');
let needsBuild = false;
for(const [file, html] of files){
  const output = path.join(root,file);
  const exists = fs.existsSync(output);
  if(exists && read(file)===html) continue;
  if(check){
    console.error('Missing or outdated: '+file);
    needsBuild = true;
  }else{
    fs.mkdirSync(path.dirname(output),{recursive:true});
    fs.writeFileSync(output,html);
  }
}
for(const file of stalePages()){
  if(check){
    console.error('Old generated page: '+file);
    needsBuild = true;
  }else{
    fs.unlinkSync(path.join(root,file));
  }
}
if(needsBuild) process.exitCode = 1;
else console.log(`${pages.length} HTML pages, ${pages.filter(page=>!page.noindex).length} URLs in sitemap.xml`);
