import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
const source=fs.readFileSync('worker.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const cases=[
  [
    "legacy scuba",
    "스쿠버",
    "스쿠버다이빙",
    "1레벨",
    "https://example.test/cert",
    200
  ],
  [
    "new scuba",
    "스쿠버다이빙",
    "스쿠버다이빙",
    "2레벨",
    "https://example.test/cert",
    200
  ],
  [
    "freediving",
    "프리다이빙",
    "프리다이빙",
    "1레벨",
    "https://example.test/cert",
    200
  ],
  [
    "mermaid",
    "머메이드",
    "머메이드",
    "강사",
    "https://example.test/cert",
    200
  ],
  [
    "wrong discipline",
    "프리다이빙",
    "스쿠버다이빙",
    "1레벨",
    "https://example.test/cert",
    403
  ],
  [
    "no level",
    "스쿠버",
    "스쿠버다이빙",
    "없음",
    "https://example.test/cert",
    403
  ],
  [
    "no image",
    "스쿠버",
    "스쿠버다이빙",
    "1레벨",
    "",
    403
  ],
  [
    "blank level",
    "스쿠버",
    "스쿠버다이빙",
    "",
    "https://example.test/cert",
    403
  ],
  [
    "substring not a discipline",
    "가짜스쿠버다이빙",
    "스쿠버다이빙",
    "1레벨",
    "https://example.test/cert",
    403
  ],
  [
    "insecure image",
    "스쿠버",
    "스쿠버다이빙",
    "1레벨",
    "http://example.test/cert",
    403
  ],
  [
    "no certificate",
    null,
    "스쿠버다이빙",
    "",
    "",
    403
  ]
];
const member={id:'test-id',provider:'local',memberNo:'TEST1',name:'Test'};
const secret='waiver-regression-test-only';
const payload=Buffer.from(JSON.stringify(member)).toString('base64url');
const sig=createHmac('sha256',secret).update(payload).digest('base64url');
for(const [name,type,discipline,level,imageUrl,status] of cases){
  const licenses=type===null?[]:[{type,level,imageUrl}];
  const store=new Map([['system/members.json',JSON.stringify([{...member,licenses}])]]);
  const env={NAVER_CLIENT_SECRET:secret,IMAGES:{async get(k){return store.has(k)?{async text(){return store.get(k)}}:null},async put(k,v){store.set(k,v)}}};
  const request=new Request('https://example.test/api/waivers',{method:'POST',headers:{'Content-Type':'application/json',Cookie:'submarine_session='+payload+'.'+sig},body:JSON.stringify({waiverCode:'D-1',useType:'펀다이빙',lessonDate:'2099-01-01',lessonTime:'1',discipline,signatureData:'test'})});
  const response=await worker.fetch(request,env,{}),body=await response.json();
  assert.equal(response.status,status,name+': '+JSON.stringify(body));
  const saved=JSON.parse(store.get('system/waivers.json')||'[]');
  assert.equal(saved.length,status===200?1:0,name+' persisted count');
  if(status===200){assert.equal(saved[0].licenseImages.length,1,name);assert.equal(saved[0].licenseImages[0].imageUrl,imageUrl,name)}
}
console.log('PASS: 11 waiver license route regression cases');
