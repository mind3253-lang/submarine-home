import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const source=fs.readFileSync('worker.js','utf8');
const {default:worker,seoAnalyticsSummary,seoComparison,aiSource}=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {seoAnalyticsSummary,seoComparison,aiSource};').toString('base64'));
const counts={freediving:46,junior:21,scuba:56,mermaid:58};
const posts=Object.entries(counts).flatMap(([cat,n])=>Array.from({length:n},(_,j)=>({id:cat+'-1-'+(j+1),title:'교육자료 '+cat+' '+(j+1),published:true,bodyHtml:'<h2>기초 내용</h2><p>본문 내용</p><h2>추가 내용</h2><p>내용 설명</p><img src="https://example.test/public.jpg" alt="자료 사진"><script>bad()</script>',image:'https://example.test/cover.jpg',createdAt:'2026-09-01',updatedAt:'2026-12-01'})));
posts.push({id:'draft-1',title:'draft',published:false,bodyHtml:'<p>private</p>'},{...posts[0]},{id:'../bad',title:'invalid',bodyHtml:'hidden'});
const records=new Map([['system/education-posts.json',JSON.stringify(posts)]]);
const etag=s=>createHash('sha256').update(s).digest('hex');
const puts=[];
const bucket={async get(key){const v=records.get(key);return v===undefined?null:{etag:etag(v),text:async()=>v}},async put(key,value,opts={}){const v=records.get(key);if(opts.onlyIf instanceof Headers&&opts.onlyIf.get('If-None-Match')==='*'&&v!==undefined)return null;if(opts.onlyIf?.etagMatches&&(!v||opts.onlyIf.etagMatches!==etag(v)))return null;records.set(key,String(value));puts.push(key);return {etag:etag(String(value))}}};
const root=fs.readFileSync('index.html','utf8');
const env={IMAGES:bucket,ASSETS:{fetch:async()=>new Response(root,{headers:{'Content-Type':'text/html'}})}};
const req=(path,options={})=>worker.fetch(new Request('https://submarine.asia'+path,options),env,{});
const sitemap=await req('/sitemap.xml'),xml=await sitemap.text();assert.equal(sitemap.status,200);const urls=[...xml.matchAll(/<url><loc>([^<]+)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,196);assert.equal(new Set(urls).size,196);assert(xml.includes('xmlns:image=')&&xml.includes('<image:loc>https://example.test/cover.jpg</image:loc>'));assert(!xml.includes('draft-1'));
for(const url of urls.filter(u=>u!=='https://submarine.asia/')){const p=new URL(url).pathname,r=await req(p),html=await r.text();assert.equal(r.status,200,p);assert(html.includes('rel="canonical" href="'+url+'"'),p);assert(html.includes('/seo-analytics.js?v=20261218b'),p);assert(html.includes('https://submarine.asia/#business'),p)}
const guide=await (await req('/diving/rates-and-reservations')).text();assert(guide.includes('40,000원')&&guide.includes('55,000원')&&guide.includes('오전 7시 ~ 오전 10시'));assert((await (await req('/diving/visit')).text()).includes('MS타워 2층'));
const article=await (await req('/academy/freediving-1-1')).text();assert(article.includes('href="#topic-1"')&&article.includes('id="topic-2"'));assert(!article.includes('bad()'));assert(article.includes('loading="lazy"'));assert((await (await req('/academy/freediving')).text()).includes('전체 46편'));
assert.equal((await req('/academy/draft-1')).status,404);assert.equal((await req('/academy/freediving-1-1',{method:'HEAD'})).status,200);assert.equal(await (await req('/academy/freediving-1-1',{method:'HEAD'})).text(),'');assert.equal((await req('/?edu=freediving-1-1&utm_source=youtube')).headers.get('Location'),'https://submarine.asia/academy/freediving-1-1?utm_source=youtube');assert.equal((await req('/index.html')).status,301);assert.equal(puts.length,0,'crawler must not write');
const ts='2026-12-18T02:30:00Z',past='2026-12-17T02:30:00Z',views=[{t:ts,visitor:'v1',sid:'s1',page:'/academy/freediving-1-1',route:'구글 검색 · 검색어 확인불가',event:'pageview'},{t:ts,visitor:'v2',sid:'s2',page:'/diving/visit',route:'네이버 검색',event:'pageview'},{t:past,visitor:'v3',sid:'s3',page:'/academy/freediving-1-1',route:'네이버 검색',event:'pageview'},{t:'2026-12-17T07:30:00Z',visitor:'v4',sid:'s4',page:'/',route:'직접접속',event:'pageview'}];
const events=[{t:'2026-12-18T02:31:00Z',sid:'s1',event:'register_complete'},{t:'2026-12-18T02:32:00Z',sid:'s1',event:'reserve_complete'},{t:'2026-12-18T02:33:00Z',sid:'s1',event:'reserve_complete'},{t:'2026-12-18T02:34:00Z',sid:'s2',event:'purchase_request'},{t:'2026-12-18T02:34:00Z',sid:'outsider',event:'purchase_request'}];
const analytics=seoAnalyticsSummary(views,posts.slice(0,181),events);assert.equal(analytics.views,3);assert.equal(analytics.conversion.reserve_complete,1);assert.equal(analytics.conversion.purchase_request,1);assert.equal(analytics.conversionPages.length,2);
const comparison=seoComparison([...views,...events],Date.parse('2026-12-18T03:00:00Z'));assert.equal(comparison.asOf,'12:00');assert.equal(comparison.today.views,2);assert.equal(comparison.yesterday.views,1);assert.equal(comparison.today.purchaseRequests,2);assert.equal(comparison.today.seoSearchSessions,2);
// Concurrent page view and event append: assert both retained with mocked R2 CAS semantics.
const track=(event)=>req('/api/analytics/track',{method:'POST',headers:{'Content-Type':'application/json','User-Agent':'SEO regression test browser','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify({sid:'test-session',page:'/',event})});
const rx=await Promise.all([track('pageview'),track('register_complete')]);assert(rx.every(r=>r.status===200));const key=[...records.keys()].find(k=>k.startsWith('analytics/'));const stored=JSON.parse(records.get(key));assert.equal(stored.length,2);assert(stored.some(x=>x.event==='pageview')&&stored.some(x=>x.event==='register_complete'));
for(const f of ['index.html','admin.html']){for(const m of fs.readFileSync(f,'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/application\/ld\+json/.test(m[1]))JSON.parse(m[2]);else new vm.Script(m[2],{filename:f})}}
console.log('PASS: 196 sitemap paths, image sitemap, 195 public page responses, rate source, legacy redirect, privacy, anonymous conversion cohort, KST comparison, concurrent tracking, inline syntax');

// GEO: every existing service page shows the same human-readable FAQ and JSON-LD, no new URLs.
const servicePaths=['/diving/visit','/freediving','/diving/scuba','/diving/junior-freediving','/diving/mermaid','/diving/15m-pool','/diving/underwater-filming','/diving/rates-and-reservations'];
const rootBusiness=JSON.parse(root.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
const esc=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
for(const path of servicePaths){
  const r=await req(path,{headers:{"User-Agent":"OAI-SearchBot"}});
  assert.equal(r.status,200,path);
  const body=await r.text(),data=JSON.parse(body.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
  const faq=data.find(x=>x["@type"]==="FAQPage"),business=data.find(x=>x["@id"]===rootBusiness["@id"]);
  assert(faq.mainEntity.length>=2);
  for(const item of faq.mainEntity){assert(body.includes('<h3>'+esc(item.name)+'</h3>'));assert(body.includes('<p>'+esc(item.acceptedAnswer.text)+'</p>'));}
  assert.equal(business.description,rootBusiness.description);assert.equal(business.email,rootBusiness.email);
  assert.equal(business.telephone,rootBusiness.telephone);assert.deepEqual(business.address,rootBusiness.address);
}
assert((await (await req('/diving/')).text()).includes('최대 수심 15m 실내 다이빙풀'));
assert(guide.includes('5타임은 대관 시'));
const bots=fs.readFileSync('robots.txt','utf8');
for(const name of ['OAI-SearchBot','PerplexityBot','Googlebot','bingbot','Yeti'])assert(bots.includes('User-agent: '+name));
assert.equal((bots.match(/Disallow: \/api\//g)||[]).length,2);
for(const [ref,utm,expected] of [['https://chatgpt.com/c/a','','ChatGPT'],['https://gemini.google.com/app','','Gemini'],['https://www.perplexity.ai/','','Perplexity'],['https://claude.ai/chat','','Claude'],['https://copilot.microsoft.com/','','Copilot'],['','chatgpt.com','ChatGPT'],['https://www.google.com/search','',''],['https://gemini.google.com.bad.example/','',''],['','__proto__','']])assert.equal(aiSource(ref,utm),expected);
const geo=seoAnalyticsSummary([{sid:'a',page:'/',route:'AI · ChatGPT'},{sid:'a',page:'/diving/visit',route:'AI · ChatGPT'},{sid:'b',page:'/academy/freediving',route:'AI · Gemini'},{sid:'c',page:'/',route:'구글 검색'},{sid:'d',page:'/',route:'직접접속'}]).geo;
assert.equal(geo.views,3);assert.equal(geo.sessions,2);assert.equal(geo.providers.length,2);
const trackAi=await req('/api/analytics/track',{method:'POST',headers:{'Content-Type':'application/json','User-Agent':'Regression human browser','CF-Connecting-IP':'192.0.2.2'},body:JSON.stringify({sid:'geo-test',page:'/',event:'pageview',referrer:'https://gemini.google.com/app'})});
assert.equal(trackAi.status,200);assert(JSON.parse(records.get(key)).some(x=>x.sid==='geo-test'&&x.route==='AI · Gemini'));
const before=puts.length;const botReq=await req('/api/analytics/track',{method:'POST',headers:{'Content-Type':'application/json','User-Agent':'ChatGPT-User'},body:JSON.stringify({sid:'bot',page:'/'})});
assert.equal((await botReq.json()).excluded,true);assert.equal(puts.length,before);
console.log('PASS: 8 service FAQs, matching public schema, crawler groups, genuine AI-referrer classification, AI session deduplication and nonhuman visit exclusion');
