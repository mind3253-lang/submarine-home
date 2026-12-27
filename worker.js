const {servePublicSeo,seoReferrer,seoAnalyticsSummary,seoComparison,trackingEvent,publicPosts,aiSource}=(()=>{
// Public SEO pages and aggregate analytics. No member, reservation or payment mutations.
const ORIGIN="https://submarine.asia";
const BRAND="서브마린 다이빙풀";
const BUSINESS_ID=ORIGIN+"/#business";
const BUSINESS={"@context":"https://schema.org","@type":["LocalBusiness","SportsActivityLocation"],"@id":BUSINESS_ID,name:BRAND,alternateName:["SUBMARINE DIVING POOL","서브마린"],description:"서브마린 다이빙풀은 경기도 부천시 소사구 역곡역 인근의 최대 수심 15m 실내 다이빙 전문시설입니다. 프리다이빙·스쿠버다이빙·주니어·머메이드 교육, 체험, 자격과정, 연습과 수중촬영을 제공합니다.",url:ORIGIN+"/",email:"hbanana74@naver.com",telephone:"+82-32-710-5746",image:ORIGIN+"/SM-logo-social.png",address:{"@type":"PostalAddress",streetAddress:"경인로 459",addressLocality:"부천시 소사구",addressRegion:"경기도",addressCountry:"KR"}};
// Source: published facility, education and rate guides; no fabricated ratings or third-party endorsements.
const GEO_FAQ={"/diving/visit":[["서울이나 인천에서 지하철로 방문할 수 있나요?","수도권 전철 1호선 역곡역에서 도보 약 7분 거리입니다. 서울, 인천 및 경기도에서 대중교통으로 방문할 수 있습니다."],["처음 방문하면 어디로 가야 하나요?","경기도 부천시 소사구 경인로 459 MS타워 2층으로 오시면 됩니다. 서브마린은 경인로 459·461 두 건물을 사용하며 3층 구름다리로 연결됩니다."],["주차할 수 있나요?","건물 내 주차 10대, 승현교회 주차 10대와 인근 시 공영주차장을 안내하고 있습니다. 교회 주차장 이용 가능 요일과 주차 여유는 방문 전에 확인해 주세요."]],"/diving/15m-pool":[["서울 근교나 인천에서 갈 수 있는 실내 잠수풀이 있나요?","서브마린은 부천 역곡역 도보 약 7분 거리에 있는 최대 수심 15m 실내 다이빙풀입니다. 프리다이빙, 스쿠버다이빙, 머메이드 교육·연습 및 수중촬영을 위한 시설입니다."],["겨울에도 다이빙을 연습할 수 있나요?","서브마린은 실내 다이빙 전문시설입니다. 겨울철에도 실제 운영 일정과 예약 가능 시간을 확인해 교육이나 연습을 계획할 수 있습니다."],["일반 수영장과 어떤 점이 다른가요?","서브마린은 최대 수심 15m의 다이빙 전문시설로, 다이빙 교육과 자격에 맞춘 수중기술 연습을 위한 공간입니다. 이용 전에 해당 종목의 자격 조건과 안전수칙을 확인하세요."]],"/freediving":[["프리다이빙을 처음 배우는데 체험부터 가능한가요?","서브마린은 입문·체험부터 단계별 프리다이빙 교육까지 운영합니다. 교육 일정과 참여 조건을 확인한 뒤 신청할 수 있습니다."],["어떤 프리다이빙 자격과정을 취급하나요?","AIDA와 PADI의 자격과정을 취급합니다. 입문, 레벨 교육과 강사과정의 세부 일정 및 신청 조건은 교육 안내에서 확인하세요."],["자격증을 취득한 뒤 개인 연습이나 스킬업도 가능한가요?","교육 후에도 같은 15m 실내 다이빙풀에서 자격 및 숙련도에 맞는 연습과 스킬업을 계획할 수 있습니다. 무호흡 잠수는 반드시 적절한 버디 감독 아래 진행하세요."]],"/diving/scuba":[["스쿠버다이빙 체험과 자격증 교육을 받을 수 있나요?","서브마린은 스쿠버 체험다이빙과 오픈워터·어드밴스·마스터 과정, 수중기술 연습 안내를 제공합니다. 실제 강습 일정과 참여 조건은 신청 전에 확인하세요."],["스쿠버 자격증 보유자가 중성부력을 연습할 수 있나요?","최대 수심 15m 실내 다이빙풀에서 자격과 숙련도에 맞춰 중성부력 및 수중기술 연습, 스킬업을 계획할 수 있습니다."]],"/diving/junior-freediving":[["어린이와 청소년을 위한 프리다이빙 과정도 있나요?","주니어 다이빙은 성장기 어린이와 청소년의 물 적응, 기본 호흡, 수중 움직임과 안전을 고려한 교육입니다. 참여 연령, 보호자 동의 및 수업 조건은 신청 전에 확인하세요."],["주니어 교육은 성인 교육과 어떻게 다른가요?","성인의 기록이나 수심을 그대로 적용하지 않고 물 적응, 기본기 및 안전한 수중 활동을 먼저 익히며 아이의 경험과 적응 정도에 맞춰 교육 범위를 조절합니다."]],"/diving/mermaid":[["머메이드 다이빙을 처음 배울 수 있나요?","머메이드 입문, 모노핀과 바디웨이브, 수중 자세 등 기본 교육부터 스킬업과 수중촬영·퍼포먼스까지 안내합니다. 현재 교육 일정을 확인해 신청하세요."],["머메이드 촬영이나 연습을 할 수 있나요?","서브마린의 실내 다이빙풀에서 수중 움직임 연습 및 촬영에 활용할 수 있습니다. 촬영 목적과 안전 조건, 시설 이용 가능 시간을 사전에 확인하세요."]],"/diving/underwater-filming":[["부천이나 서울 근교에서 수중사진과 영상 촬영이 가능한가요?","서브마린은 부천 역곡역 인근 최대 수심 15m 실내 다이빙풀을 운영하며 프리다이빙, 머메이드 수중 움직임 및 자세 촬영에 활용할 수 있습니다."],["개인 콘텐츠 촬영이나 교육용 자세 분석도 가능한가요?","촬영 목적, 장비, 인원과 이용 시간을 사전에 확인해 계획할 수 있습니다. 시설 운영 일정과 안전수칙에 맞춰 이용해야 합니다."]],"/diving/rates-and-reservations":[["입장료와 운영시간은 어디에서 확인하나요?","이 페이지의 공식 입장료·이용 비용 및 다이빙 시간표에서 확인할 수 있으며, 최종 이용 가능 시간과 조건은 예약 화면에서 확인하세요."],["강습과 개인 연습은 같은 방식으로 예약하나요?","강습과 펀다이빙은 이용 목적과 조건이 다를 수 있으므로 교육 상품 및 현재 예약 현황에서 원하는 종목, 인원, 자격과 이용 타임을 확인하세요."]]};
function faqMarkup(items){
 if(!items.length)return "";
 return '<section><h2>자주 묻는 질문</h2>'+items.map(([q,a])=>'<h3>'+e(q)+'</h3><p>'+e(a)+'</p>').join("")+'</section>';
}
function faqSchema(items){return {"@context":"https://schema.org","@type":"FAQPage",mainEntity:items.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};}
function facilityFacts(){return '<h2>서브마린 다이빙풀 시설 정보</h2><table class="service-facts"><tbody>'+[
 ["시설","최대 수심 15m 실내 다이빙풀"],
 ["교육 종목","프리다이빙 · 스쿠버다이빙 · 주니어 · 머메이드"],
 ["이용 목적","입문·체험 · 자격과정 · 자격 취득 후 연습 · 스킬업 · 수중촬영"],
 ["주소","경기도 부천시 소사구 경인로 459·461 (첫 방문 MS타워 2층)"],
 ["대중교통","수도권 전철 1호선 역곡역 도보 약 7분"],
 ["문의","032-710-5746"]
 ].map(([k,v])=>'<tr><th scope="row">'+e(k)+'</th><td>'+e(v)+'</td></tr>').join("")+'</tbody></table><p><a href="/diving/rates-and-reservations">입장료·운영시간·예약 안내</a> · <a href="/diving/visit">위치·주차 안내</a></p>';}
const EVENT_TYPES=new Set(["reserve_open","products_open","register_complete","reserve_complete","purchase_request"]);

const CATEGORIES=[{"slug":"freediving","name":"프리다이빙","title":"프리다이빙 이론과 실전 교육자료","desc":"호흡과 이완, 이퀄라이징, 수중기술, 안전과 훈련을 체계적으로 살펴보는 교육자료입니다.","service":"/freediving","chapters":["프리다이빙의 이해","프리다이빙과 인체","프리다이빙과 건강","호흡과 숨참기","이퀄라이징","수직하강과 수중기술","프리다이빙 안전과 사고","프리다이빙 훈련과 실력 향상"]},{"slug":"junior","name":"주니어 프리다이빙","title":"어린이·청소년 프리다이빙 교육자료","desc":"성장기 어린이와 청소년의 수중 적응, 호흡과 압력평형, 안전 및 부모가 알아야 할 내용을 다룹니다.","service":"/diving/junior-freediving","chapters":["성장기의 아이와 프리다이빙","주니어 프리다이빙과 성장·건강","아이의 호흡과 이퀄라이징","주니어 수중기술과 수심","주니어 프리다이빙 안전","부모가 알아야 할 주니어 프리다이빙"]},{"slug":"scuba","name":"스쿠버다이빙","title":"스쿠버다이빙 이론과 교육자료","desc":"수압과 인체, 수중 호흡, 부력, 기체와 감압, 안전 및 다이빙 기술에 관한 교육자료입니다.","service":"/diving/scuba","chapters":["스쿠버다이빙의 이해","수압과 인체","물속에서의 호흡","부력과 수중 움직임","기체와 다이빙 생리학","스쿠버다이빙과 건강","감압과 안전한 상승","스쿠버다이빙 안전과 사고","다이빙과 건강상태","스쿠버다이빙 실력 향상"]},{"slug":"mermaid","name":"머메이드 다이빙","title":"머메이드 다이빙 이론과 교육자료","desc":"모노핀, 바디웨이브, 수중 움직임과 표현, 안전, 수중촬영 및 훈련을 다룹니다.","service":"/diving/mermaid","chapters":["머메이드 다이빙의 이해","머메이드와 인체","머메이드 다이빙과 건강","호흡과 무호흡","바디웨이브와 모노핀","수중 움직임과 표현","부력과 수심","머메이드 안전","수중촬영과 퍼포먼스","머메이드 훈련과 실력 향상"]}];
const SERVICES=[{"path":"/diving/visit","title":"서브마린 다이빙풀 위치·주차·역곡역에서 오는 길","desc":"서울·인천·경기에서 지하철 1호선으로 찾아오는 부천 15m 다이빙풀. 역곡역 도보 약 7분, MS타워 2층 방문 및 주차 안내.","photo":"b8e2f7ed-e1ba-4e51-9fd9-8b3b37ff2861.jpg","sections":[["지하철로 오는 방법","수도권 전철 1호선 역곡역에서 도보 약 7분 거리입니다. 서울 서남권, 인천 및 경기에서 방문하시는 분은 역곡역을 목적지로 찾아오시면 됩니다."],["처음 방문하는 고객 안내","경기도 부천시 소사구 경인로 459, 461(건물 2개동)입니다. 첫 방문은 경인로 459 MS타워 2층으로 오시면 됩니다. 두 건물은 3층 구름다리로 이어집니다."],["자동차와 주차","건물 내 주차장 10대, 승현교회 주차장 10대 및 인근 시 공영주차장을 안내하고 있습니다. 교회 주차장의 이용 가능 요일은 사전에 확인해 주세요. 주차공간이 혼잡할 수 있습니다."],["방문 전 확인","이용료, 시간표와 교육·시설 이용 조건을 확인하고 현재 예약 가능한 시간을 확인하세요. 시설 문의는 032-710-5746입니다."]]},{"path":"/freediving","cat":"freediving","title":"부천 프리다이빙 교육·체험·자격증·연습","desc":"서울·인천에서 접근 가능한 부천 서브마린 15m 실내 다이빙풀. 프리다이빙 입문 체험, 자격 과정과 자격 취득 후 연습을 위한 시설입니다.","photo":"a3aecc85-f469-425a-9697-62ac42211f63.png","sections":[["프리다이빙을 처음 배우는 분","프리다이빙은 수중 호흡 장비 없이 한 번의 호흡으로 물속을 움직이는 활동입니다. 초보자는 기록보다 물 적응, 긴장 조절, 압력평형, 수중 자세와 안전 절차를 먼저 배우는 것이 중요합니다. 입문 체험과 단계별 교육 프로그램은 현재 운영 일정을 확인한 후 신청할 수 있습니다."],["자격증 과정과 반복 연습","자격 취득 후에는 배운 기술을 자신의 숙련도에 맞는 수심에서 안정적으로 반복할 수 있어야 합니다. 서브마린은 최대 15m의 실내 교육·연습 환경을 운영합니다. 혼자 무호흡 잠수를 하지 말고 적절한 교육과 버디 감독을 받으세요."],["교육 전에 살펴볼 내용","교육자료실에는 프리다이빙 생리학, 이퀄라이징, 수중 자세, 안전, 훈련 등의 주제를 정리해 두었습니다. 아래 목차에서 관심 있는 내용을 읽고 교육 일정과 상품을 확인하세요."]]},{"path":"/diving/scuba","cat":"scuba","title":"부천 스쿠버다이빙 교육·체험·수중기술 연습","desc":"부천 15m 서브마린 다이빙풀에서 스쿠버다이빙 입문 체험, 단계별 교육과 중성부력·수중기술 연습을 알아보세요.","photo":"81afa6aa-5eae-4e15-9168-66bc871db758.png","sections":[["스쿠버다이빙 입문","스쿠버다이빙은 수중 호흡 장비를 사용하여 물속에서 활동하는 종목입니다. 체험과 자격 과정은 교육 담당 강사와 현재 교육 프로그램을 확인해 선택할 수 있습니다."],["배운 기술을 반복할 수 있는 실내 다이빙풀","마스크와 호흡장비의 기본 사용, 부력 조절, 안전한 수중 움직임 등은 적절한 지도와 반복 연습이 필요합니다. 실내 다이빙풀에서는 자격과 숙련도에 적합한 교육·연습을 계획할 수 있습니다."],["교육자료와 실제 교육 연결","수압, 호흡, 부력, 기체, 감압, 안전 등 스쿠버다이빙에 필요한 이론 자료를 공개하고 있습니다. 실제 수중 실습은 전문 교육을 통해 진행하세요."]]},{"path":"/diving/junior-freediving","cat":"junior","title":"부천 어린이·청소년 주니어 프리다이빙 교육","desc":"성장기 어린이와 청소년의 물 적응, 수중기술 및 안전을 고려하는 주니어 프리다이빙 교육 안내입니다. 부천 서브마린 다이빙풀.","photo":"a3aecc85-f469-425a-9697-62ac42211f63.png","sections":[["주니어 프리다이빙의 시작","성장기에는 성인과 같은 기록을 목표로 삼기보다 물에 대한 친숙함과 안전한 수중 활동, 기본기와 자기 상태를 표현하는 능력이 중요합니다."],["부모가 확인할 사항","교육 대상 연령 및 참여 조건, 담당 강사의 지도 방식, 보호자 동의와 안전관리 절차는 신청 전에 확인해야 합니다. 자격 및 경험에 맞는 교육을 선택하고 아이가 불편함을 말할 수 있는 환경을 만들어 주세요."],["주니어 전용 교육자료","교육자료실에는 성장기와 프리다이빙, 호흡과 이퀄라이징, 수중기술, 안전 및 부모를 위한 자료가 정리되어 있습니다. 실제 교육 프로그램과 가능 일정은 공식 교육 화면에서 확인하세요."]]},{"path":"/diving/mermaid","cat":"mermaid","title":"부천 머메이드 다이빙 교육·수중 퍼포먼스","desc":"머메이드 다이빙의 모노핀, 바디웨이브, 수중 움직임 및 표현을 알아보고 부천 서브마린 실내 다이빙풀의 교육·연습을 확인하세요.","photo":"578ae2cf-90ff-47b9-be5b-3f8c8b585402.png","sections":[["머메이드 다이빙이란","머메이드 다이빙은 모노핀 등 종목에 맞는 장비를 활용해 수중에서 움직임과 표현을 익히는 활동입니다. 보기 좋은 동작뿐 아니라 수중 적응과 안전한 움직임, 장비 사용이 중요합니다."],["교육부터 수중촬영까지","입문 과정에서 기본 움직임과 안전을 익히고 숙련도에 맞춰 표현과 촬영을 계획할 수 있습니다. 서브마린은 교육, 연습과 수중촬영을 위한 실내 다이빙 환경을 제공합니다."],["머메이드 이론자료","모노핀, 바디웨이브, 부력, 수중표현, 안전, 퍼포먼스와 훈련에 관한 자료를 분야별로 읽을 수 있습니다. 실제 활동은 적절한 교육과 감독 아래 진행하세요."]]},{"path":"/diving/15m-pool","title":"서울 근교·경기 부천 15m 실내 다이빙풀","desc":"경기도 부천 역곡역 인근 최대 수심 15m 실내 다이빙풀. 프리다이빙·스쿠버다이빙·머메이드 교육, 연습 및 수중촬영 시설 안내.","photo":"b8e2f7ed-e1ba-4e51-9fd9-8b3b37ff2861.jpg","sections":[["도심에서 이용하는 15m 다이빙풀","서브마린은 경기도 부천시 소사구 경인로 459에 위치한 실내 다이빙 전문시설입니다. 최대 수심 15m의 환경을 이용해 종목과 숙련도에 적합한 교육 및 연습을 이어갈 수 있습니다."],["서울·인천에서 찾아오는 방법","수도권 전철 1호선 역곡역 인근에 위치해 있습니다. 방문 전 시설 안내에서 상세 위치와 주차 안내를 확인하세요."],["시설 이용 전 확인할 사항","다이빙 종목, 이용 목적과 자격 조건에 맞춰 예약하세요. 시설 이용 약정과 안전수칙, 당일 이용 가능 시간은 공식 홈페이지에서 확인할 수 있습니다."]]},{"path":"/diving/underwater-filming","title":"부천 수중촬영·수중영상 제작 다이빙풀","desc":"프리다이빙·머메이드 수중 퍼포먼스와 자세 분석, 개인 콘텐츠 촬영을 위한 부천 서브마린 실내 수중촬영 환경 안내.","photo":"578ae2cf-90ff-47b9-be5b-3f8c8b585402.png","sections":[["수중촬영 공간","서브마린은 15m 실내 다이빙풀을 운영하며 다이빙 연습과 수중촬영에 활용할 수 있습니다. 프리다이빙과 머메이드 등의 수중 움직임 및 자세를 촬영할 수 있는 공간입니다."],["촬영 목적에 맞는 이용계획","개인 기록, 교육 중 수중 자세 확인, 콘텐츠 촬영 등 목적에 따라 필요한 이용 시간, 장비 및 인원을 사전에 확인하세요. 촬영과 안전을 분리하지 말고 적절한 감독과 안전수칙을 지켜주세요."],["시설 및 이용 안내","촬영 가능 일정과 이용 조건은 시설 운영 상황에 따라 달라질 수 있으므로 예약 전에 최신 시설 정보 및 고객센터를 확인하세요."]]},{"path":"/diving/rates-and-reservations","title":"서브마린 다이빙풀 이용료·운영시간·예약 안내","desc":"부천 15m 서브마린 다이빙풀의 이용 요금 및 시간표, 강습과 펀다이빙 예약 방법을 공식 홈페이지에서 확인하세요.","photo":"6913fc03-db3f-474c-a8f7-668564021465.png","sections":[["입장 및 운영 안내","이용료, 타임별 운영시간, 시설 이용 규정은 공식 이용 안내에 게시됩니다. 변경된 가격이나 이용 조건을 확인하기 위해 최신 안내로 연결합니다."],["예약 전 확인할 사항","강습과 펀다이빙 중 이용 목적을 정하고 종목과 인원, 가능한 이용 타임을 확인하세요. 예약 화면에서 현재 예약 가능 여부를 확인할 수 있습니다."],["교육 상품과 일반 이용의 차이","교육 프로그램 신청과 일반 시설 이용은 운영 방식이 다를 수 있습니다. 교육 상품, 강사 일정, 이용권 등을 각각 확인한 뒤 본인에게 맞는 서비스를 선택하세요."]]}];

const e=v=>String(v??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const htmlText=v=>String(v??"").replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi," ").replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi," ").replace(/<[^>]*>/g," ").replace(/&(?:nbsp|#160);/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/\s+/g," ").trim();
const catPath=c=>"/academy/"+c.slug;
const articlePath=p=>"/academy/"+encodeURIComponent(String(p.id));
const idSafe=id=>/^[a-zA-Z0-9_-]{1,120}$/.test(String(id??""));
const servicePaths=new Set(SERVICES.map(s=>s.path));
const categorySlugs=new Set(CATEGORIES.map(c=>c.slug));
const catOf=p=>CATEGORIES.find(c=>String(p.id||"").startsWith(c.slug+"-")||String(p.category||"")===(c.slug==="junior"?"주니어 프다":c.slug==="mermaid"?"머메이드":c.name));
const catId=p=>catOf(p)?.slug||"other";
function order(p){const m=/-(\d+)-(\d+)$/.exec(String(p.id));return m?[Number(m[1]),Number(m[2])]:[9999,9999]}
const sortPosts=(a,b)=>{const x=order(a),y=order(b);return x[0]-y[0]||x[1]-y[1]||String(a.title).localeCompare(String(b.title),"ko")};
async function publicPosts(env){
 const obj=await env.IMAGES.get("system/education-posts.json");if(!obj)throw Error("EDUCATION_DATA_UNAVAILABLE");
 const rows=JSON.parse(await obj.text());if(!Array.isArray(rows))throw Error("EDUCATION_DATA_INVALID");
 const used=new Set();return rows.filter(p=>{if(!p||p.published===false||!idSafe(p.id)||categorySlugs.has(String(p.id))||used.has(String(p.id))||!String(p.title||"").trim()||String(p.title).trim()==="한 줄, 상위 카테고리"||!htmlText(p.bodyHtml))return false;used.add(String(p.id));return true;});
}
const cleanTitle=p=>String(p.title||"").trim().replace(/^\d+(?:-\d+|\.\d+)[.)]\s*/,"");
function description(p){const c=catOf(p),title=cleanTitle(p),body=htmlText(p.bodyHtml);let t=body.replace(/^\s*\d+(?:[-.]\d+)?[.)]?\s*/,"");if(t.startsWith(title))t=t.slice(title.length).trim();return ((c?c.name+" · ":"")+title+(t?" — "+t:"")).slice(0,155).trim();}
function dateValue(v){const s=String(v||"");return /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(s)&&Number.isFinite(Date.parse(s))?s.slice(0,10):"";}
const modified=p=>dateValue(p.updatedAt)||dateValue(p.createdAt);
function publicImage(url){try{const u=new URL(String(url));return u.protocol==="https:"?u.href:"";}catch{return "";}}
const articleImage=p=>publicImage(p.image);
function articleImages(p){const out=new Set();const cover=articleImage(p);if(cover)out.add(cover);for(const m of String(p.bodyHtml||"").matchAll(/<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi)){const u=publicImage(m[1]);if(u)out.add(u)}return [...out].slice(0,100);}
const serviceAlt=s=>({"/diving/visit":"부천 서브마린 15m 실내 다이빙풀","/freediving":"서브마린 프리다이빙 교육 및 연습 사진","/diving/scuba":"서브마린 스쿠버다이빙 이용 사진","/diving/junior-freediving":"서브마린 다이빙풀 활동 사진","/diving/mermaid":"서브마린 머메이드 수중활동 사진","/diving/underwater-filming":"서브마린 수중촬영 시설 사진","/diving/15m-pool":"부천 서브마린 실내 15m 다이빙풀","/diving/rates-and-reservations":"서브마린 다이빙풀 이용 안내 사진"}[s.path]||BRAND);
function withArticleToc(raw){let n=0,items=[];let body=raw.replace(/<h([2-4])\b([^>]*)>([\s\S]*?)<\/h\1\s*>/gi,(all,level,attrs,label)=>{const title=htmlText(label);if(!title)return all;let id="topic-"+(++n);const existing=attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);if(existing)return all;items.push({id,title});return "<h"+level+attrs+' id="'+id+'">'+label+"</h"+level+">"});body=body.replace(/<img\b([^>]*?)>/gi,(all,attrs)=>"<img"+attrs+(/\bloading\s*=/i.test(attrs)?"":' loading="lazy"')+(/\bdecoding\s*=/i.test(attrs)?"":' decoding="async"')+">");return {body,toc:items.length>1?'<nav class="article-toc" aria-label="본문 목차"><b>본문 목차</b><ul>'+items.map(x=>'<li><a href="#'+x.id+'">'+e(x.title)+'</a></li>').join("")+'</ul></nav>':""}}

function serviceImage(s){const date=s.photo==="a3aecc85-f469-425a-9697-62ac42211f63.png"?"2026-09-28":"2026-09-27";return "https://pub-8216b63561af42ecb148b7864ed54e6b.r2.dev/uploads/"+date+"/"+s.photo}
const css="*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f4f7fa;color:#183043;font:16px/1.8 system-ui,-apple-system,'Noto Sans KR',sans-serif}a{color:#17669d;text-underline-offset:3px}a:hover{color:#103d62}a:focus-visible{outline:3px solid #207ec1;outline-offset:3px}.wrap{max-width:1050px;margin:auto;padding:0 24px}header{background:#102c40;color:#fff}header a{color:white;text-decoration:none}header .wrap{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding-block:16px}.brand{font-weight:800;letter-spacing:.04em;margin-right:auto}nav{display:flex;gap:16px;flex-wrap:wrap}.breadcrumbs{font-size:14px;color:#597083;margin:20px 0;display:flex;gap:8px;flex-wrap:wrap}.panel{background:#fff;border:1px solid #dce5ed;border-radius:14px;padding:28px;margin:18px 0 30px}.lead{font-size:18px;color:#465d71;max-width:72ch}h1{font-size:clamp(27px,4.6vw,42px);line-height:1.35;margin:0 0 14px;word-break:keep-all}h2{font-size:24px;line-height:1.4;color:#174766;margin:28px 0 12px}h3{font-size:19px;color:#235777;margin:20px 0 10px}img{max-width:100%;height:auto}.hero-img{display:block;width:100%;max-height:460px;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin:18px 0}.article-img{display:block;max-width:100%;height:auto;margin:20px 0;border-radius:8px}.grid{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}.card{border:1px solid #dce5ed;border-radius:12px;padding:18px;background:white;text-decoration:none;display:flex;flex-direction:column;gap:5px}.card strong{font-size:18px}.card span{font-size:14px;color:#4d6374}.actions{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.button{display:inline-block;padding:11px 17px;background:#17669d;border-radius:8px;color:#fff;text-decoration:none;font-weight:700}.button.secondary{background:#ecf4fa;color:#174766}.button:hover{color:white;background:#114e79}.button.secondary:hover{background:#dbeaf4;color:#174766}.toc-list{padding-left:24px}.toc-list li{padding:7px 0;border-bottom:1px solid #e8eef3}.toc-list a{font-weight:600}.toc-list span{display:block;color:#536a7b;font-size:14px;font-weight:400}.note{color:#566e80;font-size:14px}article{overflow-wrap:anywhere}.article-toc{display:block;background:#edf5fb;border-radius:9px;padding:16px;margin:18px 0}.article-toc ul{margin:8px 0;padding-left:22px}.service-facts{border-collapse:collapse;width:100%;margin:14px 0}.service-facts th,.service-facts td{border-bottom:1px solid #dce5ed;text-align:left;padding:10px}.service-facts th{width:43%}article img{max-width:100%!important;height:auto!important}article table{display:block;max-width:100%;overflow:auto}footer{background:#102c40;color:#c7d5e0;padding:25px 0}footer a{color:#eaf4fa}footer nav{margin-top:12px}@media(max-width:680px){.wrap{padding:0 15px}.panel{padding:19px}.grid{grid-template-columns:1fr}.lead{font-size:16px}header .wrap{gap:9px}header nav{font-size:14px;gap:10px}}";
const trackingScript="(()=>{try{let visitor=localStorage.getItem('submarine_visitor');if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('submarine_visitor',visitor)}let sid=sessionStorage.getItem('submarine_sid');if(!sid){sid=crypto.randomUUID();sessionStorage.setItem('submarine_sid',sid)}const q=new URLSearchParams(location.search);fetch('/api/analytics/track',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({visitor,sid,page:location.pathname,referrer:document.referrer,utm_source:q.get('utm_source')||''})}).catch(()=>{})}catch(e){}})();";
const link=(href,label,secondary=false)=>'<a class="button'+(secondary?' secondary':'')+'" href="'+e(href)+'">'+e(label)+'</a>';
const actions=(service,cat)=>'<div class="actions">'+link(service||"/?view=education","교육 프로그램 안내")+link("/?view=reserve","예약하기",true)+link("/?view=schedule","예약 현황 확인",true)+(cat?link(catPath(cat),"전체 교육자료",true):"")+'</div>';
const homeActions='<div class="actions">'+link("/?view=education","다이빙 교육 안내")+link("/?view=reserve","예약하기",true)+link("/?view=products","교육 상품 보기",true)+'</div>';
const card=(href,title,desc)=>'<a class="card" href="'+e(href)+'"><strong>'+e(title)+'</strong><span>'+e(desc)+'</span></a>';
const categoryCards=(posts,except="")=>'<div class="grid">'+CATEGORIES.filter(c=>c.slug!==except).map(c=>card(catPath(c),c.name+" 교육자료 "+posts.filter(p=>catId(p)===c.slug).length+"편",c.desc)).join("")+'</div>';
const serviceCards=except=>'<div class="grid">'+SERVICES.filter(s=>s.path!==except).map(s=>card(s.path,s.title,s.desc)).join("")+'</div>';
function crumbsHtml(crumbs){return '<nav class="breadcrumbs" aria-label="현재 위치">'+crumbs.map((x,n)=>n===crumbs.length-1?'<span aria-current="page">'+e(x[1])+'</span>':'<a href="'+e(x[0])+'">'+e(x[1])+'</a><span aria-hidden="true">›</span>').join("")+'</nav>'}
function ldJson(data){return JSON.stringify(data).replace(/</g,"\\u003c");}
function page({path,title,desc,crumbs,content,kind="website",schema=[],image="",modified=""}){
 const canonical=ORIGIN+path,fullTitle=title+" | "+BRAND,photo=image||ORIGIN+"/SM-logo-social.png";
 const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map((x,n)=>({"@type":"ListItem",position:n+1,name:x[1],item:ORIGIN+x[0]}))};
 const schemas=[BUSINESS,{"@context":"https://schema.org","@type":"WebSite","@id":ORIGIN+"/#website",name:BRAND,url:ORIGIN+"/",inLanguage:"ko",publisher:{"@id":BUSINESS_ID}},breadcrumb,...schema];
 return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(fullTitle)+'</title><meta name="description" content="'+e(desc)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+e(canonical)+'"><link rel="icon" href="/SM-logo-social.png"><meta name="twitter:title" content="'+e(fullTitle)+'"><meta name="twitter:description" content="'+e(desc)+'"><meta name="twitter:image" content="'+e(photo)+'"><meta property="og:locale" content="ko_KR"><meta property="og:type" content="'+kind+'"><meta property="og:site_name" content="'+BRAND+'"><meta property="og:title" content="'+e(fullTitle)+'"><meta property="og:description" content="'+e(desc)+'"><meta property="og:url" content="'+e(canonical)+'"><meta property="og:image" content="'+e(photo)+'"><meta name="twitter:card" content="summary_large_image">'+(modified?'<meta property="article:modified_time" content="'+e(modified)+'">':'')+'<script type="application/ld+json">'+ldJson(schemas)+'</script><style>'+css+'</style><script src="/seo-analytics.js?v=20261218b" defer></script></head><body><header><div class="wrap"><a class="brand" href="/">SUBMARINE DIVING POOL</a><nav aria-label="주 메뉴"><a href="/academy/">교육자료실</a><a href="/diving/">교육·시설 안내</a><a href="/?view=schedule">예약</a></nav></div></header><main class="wrap">'+crumbsHtml(crumbs)+'<div class="panel">'+content+'</div></main><footer><div class="wrap"><strong>'+BRAND+'</strong><p>경기도 부천시 소사구 경인로 459 · <a href="tel:0327105746">032-710-5746</a></p><nav><a href="/">홈페이지</a><a href="/academy/">교육자료실</a><a href="/diving/">이용 안내</a><a href="/privacy.html">개인정보 처리방침</a></nav></div></footer></body></html>';
}
const homeCrumb=["/","홈"];
function hubPage(posts){
 const title="다이빙 교육자료실",desc="프리다이빙, 주니어 프리다이빙, 스쿠버다이빙, 머메이드 다이빙 "+posts.length+"편의 교육자료. 다이빙 이론, 수중기술, 생리학 및 안전을 분야별로 읽어보세요.";
 let body='<h1>'+title+'</h1><p class="lead">'+e(desc)+'</p>'+categoryCards(posts);
 const other=posts.filter(p=>catId(p)==="other");if(other.length)body+='<h2>기타 교육자료</h2>'+postList(other);
 body+='<h2>다이빙 교육과 시설</h2><p>서브마린에서 교육, 연습 및 시설 이용 안내를 확인할 수 있습니다.</p>'+serviceCards("")+homeActions;
 return page({path:"/academy/",title,desc,crumbs:[homeCrumb,["/academy/",title]],content:body,schema:[{"@context":"https://schema.org","@type":"CollectionPage",name:title,url:ORIGIN+"/academy/",description:desc}]});
}
function postList(posts){return '<ul class="toc-list">'+posts.map(p=>'<li><a href="'+articlePath(p)+'">'+e(cleanTitle(p))+'</a><span>'+e(htmlText(p.bodyHtml).slice(0,105))+'</span></li>').join("")+'</ul>';}
function categoryPage(c,posts){
 const list=posts.filter(p=>catId(p)===c.slug).sort(sortPosts),groups=new Map();for(const p of list){const n=order(p)[0];if(!groups.has(n))groups.set(n,[]);groups.get(n).push(p)}
 const content='<h1>'+e(c.title)+'</h1><p class="lead">'+e(c.desc)+'</p><p>전체 '+list.length+'편</p>'+actions(c.service,null)+Array.from(groups,([n,rows])=>'<section><h2>'+e(c.chapters[n-1]||"기타 교육자료")+'</h2>'+postList(rows)+'</section>').join("")+'<h2>다른 다이빙 교육자료</h2>'+categoryCards(posts,c.slug);
 return page({path:catPath(c),title:c.title,desc:c.desc+" 전체 "+list.length+"편.",crumbs:[homeCrumb,["/academy/","교육자료실"],[catPath(c),c.name]],content,schema:[{"@context":"https://schema.org","@type":"CollectionPage",name:c.title,url:ORIGIN+catPath(c),description:c.desc}]});
}
function articlePage(p,posts){
 const c=catOf(p),title=cleanTitle(p),seoTitle=c&&!title.includes(c.name)?title+" · "+c.name:title,desc=description(p),path=articlePath(p),image=articleImage(p),date=modified(p);
 const list=posts.filter(q=>catId(q)===catId(p)).sort(sortPosts),pos=list.findIndex(q=>String(q.id)===String(p.id));
 const prev=list[pos-1],next=list[pos+1],chapter=order(p)[0];
 const nearby=list.filter(q=>q!==p&&q!==prev&&q!==next).sort((a,b)=>(order(a)[0]===chapter?0:1)-(order(b)[0]===chapter?0:1)||Math.abs(list.indexOf(a)-pos)-Math.abs(list.indexOf(b)-pos)).slice(0,5);
 // Preserve authored rich text. Strip executable markup; the response CSP restricts script and frame sources.
 const rawBody=String(p.bodyHtml||"").replace(/<(script|iframe|object|embed|form)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"").replace(/<(script|iframe|object|embed|form|base|meta)\b[^>]*\/?>/gi,"").replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"");
 const {body,toc}=withArticleToc(rawBody);
 const crumbs=[homeCrumb,["/academy/","교육자료실"],...(c?[[catPath(c),c.name]]:[]),[path,title]];
 const content='<p class="note">'+e(c?.name||p.category||"다이빙 교육자료")+(c?.chapters[chapter-1]?' · '+e(c.chapters[chapter-1]):"")+'</p><h1>'+e(title)+'</h1>'+(date?'<p class="note">공개 자료 수정일 <time datetime="'+date+'">'+date+'</time></p>':'')+(image?'<img class="article-img" src="'+e(image)+'" alt="'+e(title)+'">':'')+'<p class="note">제공: 서브마린 다이빙풀 교육자료실</p>'+toc+'<article>'+body+'</article><section><h2>실제 교육과 연습</h2>'+actions(c?.service,c)+'</section><section><h2>이전 글 · 다음 글</h2><div class="grid">'+(prev?card(articlePath(prev),"이전 글: "+cleanTitle(prev),""):"")+(next?card(articlePath(next),"다음 글: "+cleanTitle(next),""):"")+'</div><p><a href="'+(c?catPath(c):"/academy/")+'">분야별 교육자료 목차로 이동</a></p></section>'+(nearby.length?'<section><h2>관련 교육자료</h2>'+postList(nearby)+'</section>':"")+'<h2>다른 교육 분야</h2>'+categoryCards(posts,c?.slug);
 const schema={"@context":"https://schema.org","@type":"Article",headline:title,description:desc,inLanguage:"ko",mainEntityOfPage:ORIGIN+path,publisher:{"@id":BUSINESS_ID},...(articleImages(p).length?{image:articleImages(p)}:{}),...(date?{dateModified:date}:{}),...(dateValue(p.createdAt)?{datePublished:dateValue(p.createdAt)}:{})};
 return page({path,title:seoTitle,desc,crumbs,content,kind:"article",schema:[schema],image,modified:date});
}
async function publishedRateFacts(env){try{const r=await env.ASSETS.fetch(new Request(ORIGIN+"/index.html"));if(!r.ok)return "";const h=await r.text();const prices=[...h.matchAll(/<div class="b1-price"><b>([^<]+)<\/b><strong>([^<]+)<\/strong><\/div>/g)],times=[...h.matchAll(/<div class="b1-time"><b>([^<]+)<\/b><span>([^<]+)<\/span><\/div>/g)];const table=rows=>'<table class="service-facts"><tbody>'+rows.map(m=>'<tr><th scope="row">'+e(htmlText(m[1]))+'</th><td>'+e(htmlText(m[2]))+'</td></tr>').join("")+'</tbody></table>';return (prices.length?'<h2>공식 입장료·이용 비용</h2>'+table(prices):"")+(times.length?'<h2>다이빙 시간표</h2>'+table(times):"")+(prices.length||times.length?'<p class="note">공식 시설 안내에 표시된 요금·시간표입니다. 5타임은 대관 시 야간 다이빙으로 전환될 수 있습니다. 현재 이용 가능 여부 및 변경 사항은 예약 화면에서 확인하세요.</p>':"");}catch{return ""}}
async function servicePage(s,posts,env){
 const c=CATEGORIES.find(x=>x.slug===s.cat),image=serviceImage(s),desc=s.desc;
 let content='<h1>'+e(s.title)+'</h1><p class="lead">'+e(desc)+'</p><img class="hero-img" src="'+e(image)+'" alt="'+e(serviceAlt(s))+'" fetchpriority="high" decoding="async">'+(s.path==="/diving/rates-and-reservations"?'<div class="actions">'+link("/?view=rates","최신 이용료·시간표")+link("/?view=schedule","예약 현황 확인",true)+'</div>':s.path==="/diving/15m-pool"||s.path==="/diving/underwater-filming"||s.path==="/diving/visit"?'<div class="actions">'+link("/?view=facilities","실제 시설 안내")+link("/?view=schedule","예약 현황 확인",true)+'</div>':homeActions);
 if(s.path==="/diving/rates-and-reservations")content+=await publishedRateFacts(env);
 if(s.path==="/diving/15m-pool")content+=facilityFacts();
 if(s.path==="/diving/15m-pool"||s.path==="/diving/visit")content+='<p><a href="/diving/visit">역곡역 도보·주차·첫 방문 안내</a> · <a href="/diving/rates-and-reservations">입장료 및 시간표</a></p>';
 content+=s.sections.map(([h,b])=>'<section><h2>'+e(h)+'</h2><p>'+e(b)+'</p></section>').join("");
 const faq=GEO_FAQ[s.path]||[];content+=faqMarkup(faq);
 if(c){const list=posts.filter(p=>catId(p)===c.slug).sort(sortPosts);content+='<h2>'+e(c.name)+' 교육자료</h2>'+postList(list.slice(0,5))+'<p><a href="'+catPath(c)+'">'+e(c.name)+' 전체 교육자료 '+list.length+'편 보기</a></p>';}
 else content+='<h2>다이빙 교육자료</h2>'+categoryCards(posts);
 content+='<h2>다른 교육·이용 안내</h2>'+serviceCards(s.path)+homeActions+'<p>경기도 부천시 소사구 경인로 459 · 문의 <a href="tel:0327105746">032-710-5746</a></p>';
 const schema={"@context":"https://schema.org","@type":"Service","@id":ORIGIN+s.path+"#service",name:s.title,description:desc,url:ORIGIN+s.path,provider:{"@id":BUSINESS_ID},image};
 return page({path:s.path,title:s.title,desc,crumbs:[homeCrumb,["/diving/","교육·시설 안내"],[s.path,s.title]],content,schema:[schema,...(faq.length?[faqSchema(faq)]:[])],image});
}
function servicesHub(posts){const title="부천 15m 다이빙풀 교육·체험·시설 이용 안내",desc="프리다이빙, 스쿠버다이빙, 머메이드, 주니어 교육과 수중촬영 및 다이빙풀 이용 안내. 서브마린 부천 15m 실내 다이빙풀.";return page({path:"/diving/",title,desc,crumbs:[homeCrumb,["/diving/","교육·시설 안내"]],content:'<h1>'+e(title)+'</h1><p class="lead">'+e(desc)+'</p>'+facilityFacts()+serviceCards("")+'<h2>다이빙 교육자료실</h2>'+categoryCards(posts)+homeActions});}
function respond(request,body,type="text/html; charset=utf-8",status=200,cache="public, max-age=300"){return new Response(request.method==="HEAD"?null:body,{status,headers:{"Content-Type":type,"Cache-Control":cache,"X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src https: data:; connect-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});}
async function servePublicSeo(request,env,url){
 if(!["GET","HEAD"].includes(request.method))return null;
 let p=url.pathname;
 if(p==="/index.html")return new Response(null,{status:301,headers:{Location:ORIGIN+"/"+url.search}});
 if(p==="/"&&(url.searchParams.has("edu")||url.searchParams.has("library"))&&[...url.searchParams.keys()].every(k=>["edu","library","utm_source","utm_medium","utm_campaign"].includes(k))){
  let to="";const id=url.searchParams.get("edu");const cat=url.searchParams.get("library");if(id&&idSafe(id)){try{const posts=await publicPosts(env);const post=posts.find(q=>String(q.id)===id);if(post)to=articlePath(post)}catch{}}
  else if(categorySlugs.has(cat))to="/academy/"+cat;
  if(to){const q=new URLSearchParams();for(const k of ["utm_source","utm_medium","utm_campaign"])if(url.searchParams.has(k))q.set(k,url.searchParams.get(k).slice(0,160));return new Response(null,{status:301,headers:{Location:ORIGIN+to+(q.size?"?"+q:"")}});}
 }
 if(p==="/seo-analytics.js")return respond(request,trackingScript,"text/javascript; charset=utf-8",200,"public, max-age=3600");
 if(p==="/freediving.html")return new Response(null,{status:301,headers:{Location:ORIGIN+"/freediving"+url.search}});
 if(p==="/academy"||p==="/diving")return new Response(null,{status:301,headers:{Location:ORIGIN+p+"/"+url.search}});
 if(p.endsWith("/")&&p!=="/academy/"&&p!=="/diving/"&&(p.startsWith("/academy/")||p.startsWith("/diving/")||p==="/freediving/"))return new Response(null,{status:301,headers:{Location:ORIGIN+p.slice(0,-1)+url.search}});
 if(p!=="/sitemap.xml"&&p!=="/freediving"&&p!=="/diving/"&&!p.startsWith("/academy/")&&!p.startsWith("/diving/"))return null;
 let posts;try{posts=await publicPosts(env)}catch{return respond(request,"교육자료를 일시적으로 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.","text/plain; charset=utf-8",503,"no-store");}
 if(p==="/sitemap.xml"){const paths=[["/","",[ORIGIN+"/SM-logo-social.png"]],["/academy/","",[]],...CATEGORIES.map(c=>[catPath(c),"",[]]),["/diving/","",[]],...SERVICES.map(s=>[s.path,"",[serviceImage(s)]]),...posts.map(q=>[articlePath(q),modified(q),articleImages(q)])];const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+paths.map(([path,date,images])=>'<url><loc>'+e(ORIGIN+path)+'</loc>'+(date?'<lastmod>'+e(date)+'</lastmod>':"")+images.map(img=>'<image:image><image:loc>'+e(img)+'</image:loc></image:image>').join("")+'</url>').join("\n")+'</urlset>';return respond(request,xml,"application/xml; charset=utf-8",200,"public, max-age=300");}
 if(p==="/academy/")return respond(request,hubPage(posts));
 if(p==="/diving/")return respond(request,servicesHub(posts));
 const cat=CATEGORIES.find(c=>catPath(c)===p);if(cat)return respond(request,categoryPage(cat,posts));
 const service=SERVICES.find(s=>s.path===p);if(service)return respond(request,await servicePage(service,posts,env));
 const post=posts.find(q=>articlePath(q)===p);if(post)return respond(request,articlePage(post,posts));
 return respond(request,"페이지를 찾을 수 없습니다.","text/plain; charset=utf-8",404,"no-store");
}
// Collect only the path of an internal SEO source, not arbitrary URL parameters or identities.
function seoReferrer(ref){try{const u=new URL(ref);return u.origin===ORIGIN&&seoType(u.pathname)?u.pathname:""}catch{return ""}}
function seoType(path){if(path==="/academy/"||CATEGORIES.some(c=>catPath(c)===path))return "hub";if(path==="/diving/"||servicePaths.has(path)||path==="/freediving.html")return "service";if(/^\/academy\/[a-zA-Z0-9_-]{1,120}$/.test(path))return "article";return "";}
const trackingEvent=v=>EVENT_TYPES.has(String(v||""))?String(v):"pageview";
const kstDay=t=>new Date(Number(t)+9*3600000).toISOString().slice(0,10);
function isSearchRow(x){return /^(구글(?: 검색)?|google(?:\b|\.)|www\.google\.|네이버 검색|네이버$|search\.naver\.|naver$|다음 검색|다음$|search\.daum\.|bing(?:\b|\.)|www\.bing\.)/i.test(String(x.route||x.source||""));}
function seoComparison(rows,now=Date.now()){
 const start=Date.parse(kstDay(now)+"T00:00:00+09:00"),elapsed=now-start,prev=start-86400000;
 function summarize(a,b){const views=rows.filter(x=>new Date(x.t).getTime()>=a&&new Date(x.t).getTime()<b&&(!x.event||x.event==="pageview")),events=rows.filter(x=>new Date(x.t).getTime()>=a&&new Date(x.t).getTime()<b&&EVENT_TYPES.has(x.event)),vis=new Set(views.map(x=>x.visitor).filter(Boolean)),search=views.filter(isSearchRow),seo=views.filter(x=>seoType(String(x.page||"").split("?")[0])),seoSearch=seo.filter(isSearchRow);return {date:kstDay(a),visitors:vis.size,views:views.length,searchVisitors:new Set(search.map(x=>x.visitor).filter(Boolean)).size,seoViews:seo.length,seoSearchViews:seoSearch.length,seoSearchSessions:new Set(seoSearch.map(x=>x.sid||x.visitor).filter(Boolean)).size,registrations:new Set(events.filter(x=>x.event==="register_complete").map(x=>x.sid).filter(Boolean)).size,reservations:new Set(events.filter(x=>x.event==="reserve_complete").map(x=>x.sid).filter(Boolean)).size,purchaseRequests:new Set(events.filter(x=>x.event==="purchase_request").map(x=>x.sid).filter(Boolean)).size}}
 return {today:summarize(start,now+1),yesterday:summarize(prev,prev+elapsed+1),asOf:new Date(now+9*3600000).toISOString().slice(11,16)};
}
function aiSource(ref,utm=""){
 const labels={"chatgpt":"ChatGPT","chatgpt.com":"ChatGPT","chat.openai.com":"ChatGPT","perplexity":"Perplexity","perplexity.ai":"Perplexity","gemini":"Gemini","gemini.google.com":"Gemini","claude":"Claude","claude.ai":"Claude","copilot":"Copilot","copilot.microsoft.com":"Copilot"};
 let h="";try{h=new URL(ref).hostname.toLowerCase().replace(/^www\./,"")}catch{}
 const key=String(utm||"").toLowerCase();return Object.hasOwn(labels,h)?labels[h]:Object.hasOwn(labels,key)?labels[key]:"";
}
function geoAnalytics(rows){
 const by=new Map(),sessions=new Set();let views=0;
 for(const row of rows){const tag=String(row.route||row.source||"");let name=tag.startsWith("AI · ")?tag.slice(5):aiSource("",tag);if(!["ChatGPT","Perplexity","Gemini","Claude","Copilot"].includes(name))continue;
  views++;const sid=String(row.sid||row.visitor||"");if(!by.has(name))by.set(name,{views:0,sessions:new Set()});const x=by.get(name);x.views++;if(sid){sessions.add(sid);x.sessions.add(sid);}}
 return {views,sessions:sessions.size,providers:[...by].map(([name,x])=>({name,views:x.views,sessions:x.sessions.size})).sort((a,b)=>b.views-a.views)};
}
function seoAnalyticsSummary(rows,posts=[],events=[]){
 const pages=new Map(),groups=new Map(),sessions=new Set(),moves=new Set(),searchSessions=new Set(),google=new Set(),naver=new Set();let totalViews=0,searchViews=0;
 const titles=new Map(posts.map(p=>[articlePath(p),cleanTitle(p)]));
 for(const c of CATEGORIES)titles.set(catPath(c),c.title);
 for(const s of SERVICES)titles.set(s.path,s.title);
 titles.set("/academy/","교육자료실 전체");titles.set("/diving/","교육·시설 안내 전체");
 const labels={freediving:"프리다이빙",junior:"주니어 프리다이빙",scuba:"스쿠버다이빙",mermaid:"머메이드",service:"교육·시설 안내",hub:"교육자료실 전체",other:"기타 교육자료"};
 function bucket(p){if(!pages.has(p))pages.set(p,{path:p,title:titles.get(p)||p,visits:0,search:0,sessions:new Set(),moves:new Set(),google:0,naver:0});return pages.get(p);}
 for(const path of titles.keys())bucket(path);
 for(const x of rows){const path=String(x.page||"").split("?")[0],type=seoType(path),sid=String(x.sid||x.visitor||"");if(type){const b=bucket(path);b.visits++;totalViews++;if(sid){sessions.add(sid);b.sessions.add(sid)}const route=String(x.route||x.source||""),isGoogle=/^(구글(?: 검색)?|google(?:\b|\.)|www\.google\.)/i.test(route),isNaver=/^(네이버 검색|네이버$|search\.naver\.|naver$)/i.test(route),isSearch=isGoogle||isNaver||/^(다음 검색|다음$|search\.daum\.|bing(?:\b|\.)|www\.bing\.)/i.test(route);if(isSearch){b.search++;searchViews++;if(sid)searchSessions.add(sid)}if(isGoogle){b.google++;if(sid)google.add(sid)}if(isNaver){b.naver++;if(sid)naver.add(sid)}}
 const from=String(x.fromSeoPage||"");if(path==="/"&&seoType(from)&&sid){moves.add(sid);bucket(from).moves.add(sid)}}
 const fmt=b=>({path:b.path,title:b.title,views:b.visits,search:b.search,google:b.google,naver:b.naver,sessions:b.sessions.size,mainMoves:[...b.moves].filter(s=>b.sessions.has(s)).length,moveRate:b.sessions.size?Math.round([...b.moves].filter(s=>b.sessions.has(s)).length/b.sessions.size*1000)/10:0});
 for(const b of pages.values()){const p=b.path,cat=CATEGORIES.find(c=>p===catPath(c)||p.startsWith(catPath(c)+"-")),key=cat?.slug||(seoType(p)==="service"?"service":seoType(p)==="hub"?"hub":"other");if(!groups.has(key))groups.set(key,{name:labels[key],views:0,search:0,sessions:new Set(),moves:new Set()});const g=groups.get(key);g.views+=b.visits;g.search+=b.search;for(const s of b.sessions)g.sessions.add(s);for(const s of b.moves)g.moves.add(s)}
 const leads=new Map();for(const x of [...rows].sort((a,b)=>String(a.t||"").localeCompare(String(b.t||"")))){const path=String(x.page||"").split("?")[0],sid=String(x.sid||"");if(!sid||!seoType(path)||leads.has(sid))continue;leads.set(sid,{path,t:String(x.t||""),search:isSearchRow(x)});}
 const converted=new Map(),counts={};for(const ev of events){const sid=String(ev.sid||""),lead=leads.get(sid);if(!lead||String(ev.t||"")<lead.t||!EVENT_TYPES.has(ev.event))continue;if(!converted.has(lead.path))converted.set(lead.path,{});const byPath=converted.get(lead.path);(byPath[ev.event]??=new Set()).add(sid);(counts[ev.event]??=new Set()).add(sid);}
 const conversion={};for(const k of EVENT_TYPES)conversion[k]=counts[k]?.size||0;
 const conversionPages=[...converted.entries()].map(([path,v])=>({path,title:titles.get(path)||path,...Object.fromEntries([...EVENT_TYPES].map(k=>[k,v[k]?.size||0]))})).sort((a,b)=>b.reserve_complete+b.purchase_request+b.register_complete-a.reserve_complete-a.purchase_request-a.register_complete);
 return {geo:geoAnalytics(rows),conversion,conversionPages,publicPages:titles.size,visitedPages:[...pages.values()].filter(p=>p.visits>0).length,views:totalViews,searchViews,searchSessions:searchSessions.size,googleSessions:google.size,naverSessions:naver.size,sessions:sessions.size,mainMoves:[...moves].filter(s=>sessions.has(s)).length,moveRate:sessions.size?Math.round([...moves].filter(s=>sessions.has(s)).length/sessions.size*1000)/10:0,categories:[...groups.values()].map(g=>({name:g.name,views:g.views,search:g.search,sessions:g.sessions.size,mainMoves:[...g.moves].filter(s=>g.sessions.has(s)).length})).sort((a,b)=>b.views-a.views),pages:[...pages.values()].map(fmt).sort((a,b)=>b.views-a.views||a.path.localeCompare(b.path))};
}

return {servePublicSeo,seoReferrer,seoAnalyticsSummary,seoComparison,trackingEvent,publicPosts,aiSource};
})();
export class BookingCoordinator {
  constructor(state,env){this.state=state;this.env=env;this.queue=Promise.resolve();}
  async fetch(request){const job=this.queue.then(()=>this.process(request));this.queue=job.catch(()=>{});return job;}
  async process(request){
    const env=this.env;
    const payload=await request.json();
    if(payload.action==="cancelRequest"){
      const rk="system/reservations.json",qk="system/service-requests.json",ro=await env.IMAGES.get(rk),reservations=ro?JSON.parse(await ro.text()):[];
      const booking=reservations.find(x=>x.id===payload.reservationId&&String(x.memberNo||"")===String(payload.memberNo||""));
      if(!booking)return Response.json({ok:false,error:"예약을 찾을 수 없습니다."},{status:404});
      if(booking.status==="cancelled")return Response.json({ok:false,error:"이미 취소된 예약입니다."},{status:409});
      const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
      if(String(booking.date||"")<today)return Response.json({ok:false,error:"지난 이용일의 예약은 취소 접수할 수 없습니다."},{status:409});
      const qo=await env.IMAGES.get(qk),requests=qo?JSON.parse(await qo.text()):[];
      if(requests.some(x=>x.kind==="reservation_cancel"&&x.reservationId===booking.id&&x.status==="requested"))return Response.json({ok:false,error:"이미 취소 접수된 예약입니다."},{status:409});
      requests.unshift({id:crypto.randomUUID(),kind:"reservation_cancel",status:"requested",reservationId:booking.id,memberNo:booking.memberNo,name:booking.name||payload.memberName||"회원",date:booking.date,time:booking.time,type:booking.type,people:booking.people,cost:booking.cost||0,submittedAt:new Date().toISOString()});
      await env.IMAGES.put(qk,JSON.stringify(requests),{httpMetadata:{contentType:"application/json"}});
      return Response.json({ok:true,requested:true});
    }
    if(payload.action==="adminDelete"){const d=payload.booking||{},key="system/reservations.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[],row=rows.find(x=>String(x.id)===String(d.id));if(!row)return Response.json({ok:false,error:"예약을 찾을 수 없습니다."},{status:404});row.status="cancelled";row.cancelledAt=new Date().toISOString();row.adminDeleted=true;await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,deleted:true})}
    if(payload.action==="adminEdit"){
      const d=payload.booking||{},key="system/reservations.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[],i=rows.findIndex(x=>x.id===d.id);
      if(i<0)return Response.json({ok:false,error:"예약을 찾을 수 없습니다."},{status:404});
      const row=rows[i];if(row.status==="cancelled")return Response.json({ok:false,error:"취소된 예약은 수정할 수 없습니다."},{status:409});
      if(row.ticketDeducted!==false&&row.bookingSource!=="admin"&&(d.people!=null&&Number(d.people)!==Number(row.people)||d.date&&d.date!==row.date||d.time&&d.time!==row.time||d.type&&d.type!==row.type))return Response.json({ok:false,error:"입장권이 차감된 예약의 인원·일정 변경은 취소 및 재예약으로 처리해 주세요."},{status:409});
      if(d.date){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(d.date)))return Response.json({ok:false,error:"날짜를 확인해 주세요."},{status:400});row.date=String(d.date)}
      if(d.time){if(!/^[1-5](?:타임)?$/.test(String(d.time)))return Response.json({ok:false,error:"타임을 확인해 주세요."},{status:400});row.time=String(d.time)}
      if(d.type&&["강습","스킬업","펀다","독립군"].includes(d.type))row.type=d.type;
      if(d.people!=null){const people=Number(d.people);if(!Number.isInteger(people)||people<0||people>200)return Response.json({ok:false,error:"인원을 확인해 주세요."},{status:400});if(people===0){if(row.bookingSource!=="admin")return Response.json({ok:false,error:"차감된 예약은 취소 및 환불 절차를 이용해 주세요."},{status:409});row.status="cancelled";row.cancelledAt=new Date().toISOString();await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,deleted:true,reservation:row})}row.people=people}
      row.adminEditedAt=new Date().toISOString();await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,reservation:row});
    }
    if(payload.action==="setOpenSlot"){
      const d=payload.slot||{},date=String(d.date||""),n=Number(String(d.time||"").match(/^[1-5]/)?.[0]);
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isInteger(n)||n<1||n>5)return Response.json({ok:false,error:"날짜와 타임을 확인해 주세요."},{status:400});
      const k="system/open-visit-slots.json",o=await env.IMAGES.get(k),slots=o?JSON.parse(await o.text()):{};
      const set=new Set(Array.isArray(slots[date])?slots[date].map(Number):[]);
      if(d.open===true)set.add(n);else set.delete(n);
      if(set.size)slots[date]=[...set].sort((a,b)=>a-b);else delete slots[date];
      await env.IMAGES.put(k,JSON.stringify(slots),{httpMetadata:{contentType:"application/json"}});
      const ck="system/closed-visit-slots.json",co=await env.IMAGES.get(ck),closed=co?JSON.parse(await co.text()):{},blocked=new Set((closed[date]||[]).map(Number));if(d.open===true)blocked.delete(n);else blocked.add(n);if(blocked.size)closed[date]=[...blocked].sort((a,b)=>a-b);else delete closed[date];await env.IMAGES.put(ck,JSON.stringify(closed),{httpMetadata:{contentType:"application/json"}});
      return Response.json({ok:true,slots});
    }
    if(payload.action==="adminAdd"){
      const d=payload.booking||{},people=Number(d.people);
      if(!Number.isInteger(people)||people<1||people>200||!/^\d{4}-\d{2}-\d{2}$/.test(String(d.date||""))||!/^[1-5](?:타임)?$/.test(String(d.time||""))||!["강습","펀다"].includes(d.type))return Response.json({ok:false,error:"예약 정보를 확인해 주세요."},{status:400});
      if(d.type==="강습"){const io=await env.IMAGES.get("system/instructors.json"),registered=io?JSON.parse(await io.text()):[];if(!registered.some(x=>String(x.name||"").trim()===String(d.instructorName||"").trim()))return Response.json({ok:false,error:"등록 강사를 선택해 주세요."},{status:400});}
      const key="system/reservations.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[];
      const row={id:crypto.randomUUID(),memberNo:"ADMIN",name:String(d.name||"관리자입력"),date:String(d.date),time:String(d.time),type:d.type,people,instructorName:d.type==="강습"?String(d.instructorName||"").trim().slice(0,100):"",status:"confirmed",adminManual:true,bookingSource:"admin",ticketDeducted:false,createdAt:new Date().toISOString()};
      rows.push(row);await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,reservation:row});
    }
    if(payload.action==="complete"){
      const qk="system/service-requests.json",rk="system/reservations.json",mk="system/members.json";
      const qo=await env.IMAGES.get(qk),requests=qo?JSON.parse(await qo.text()):[];
      const ri=requests.findIndex(x=>x.id===payload.requestId);if(ri<0)return Response.json({ok:false,error:"접수내역을 찾을 수 없습니다."},{status:404});
      if(requests[ri].status==="completed")return Response.json({ok:true,alreadyCompleted:true});
      // Administrative acknowledgment only. No automatic refund or cancellation.
      requests[ri].status="completed";requests[ri].completedAt=new Date().toISOString();await env.IMAGES.put(qk,JSON.stringify(requests),{httpMetadata:{contentType:"application/json"}});
      return Response.json({ok:true});
    }
    const member=payload.member||{};
    const d=payload.booking||{};
    const people=Number(d.people);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(String(d.date||""))||!/^[1-5](?:타임)?$/.test(String(d.time||""))||!Number.isInteger(Number(d.people))||Number(d.people)<1||Number(d.people)>200||!["강습","펀다"].includes(d.type)||!["프리다이빙","스쿠버다이빙","머메이드"].includes(d.discipline))return Response.json({ok:false,error:"예약 정보를 확인해 주세요."},{status:400});
    const mk="system/members.json",rk="system/reservations.json";
    const mo=await env.IMAGES.get(mk),members=mo?JSON.parse(await mo.text()):[];
    const mi=members.findIndex(x=>String(x.memberNo||"")===String(member.memberNo||"")&&member.memberNo);
    if(mi<0)return Response.json({ok:false,error:"회원 정보를 찾을 수 없습니다."},{status:404});
    const ro=await env.IMAGES.get(rk),rows=ro?JSON.parse(await ro.text()):[];
    const key=String(payload.idempotencyKey||"");if(!/^[a-zA-Z0-9_-]{16,100}$/.test(key))return Response.json({ok:false,error:"예약 요청 식별값이 없습니다. 화면을 새로고침해 주세요."},{status:400});
    if(key){const existing=rows.find(x=>x.memberNo===members[mi].memberNo&&x.idempotencyKey===key);if(existing){if(existing.date!==d.date||existing.time!==d.time||existing.type!==d.type||String(existing.discipline||"")!==String(d.discipline||"")||Number(existing.people)!==people||String(existing.instructorName||"")!==(d.type==="강습"?String(d.instructorName||"").trim().slice(0,100):""))return Response.json({ok:false,error:"이미 다른 예약에 사용된 요청 식별값입니다."},{status:409});return Response.json({ok:true,reservation:existing,alreadySubmitted:true,balance:Number(members[mi].point||0)+Number(members[mi].cash||0)});}}
    const slot=/^([1-5])(?:타임)?$/.exec(String(d.time||""));
    if(!slot)return Response.json({ok:false,error:"예약 타임을 확인해 주세요."},{status:400});
        const io=await env.IMAGES.get("system/instructors.json"),instructors=io?JSON.parse(await io.text()):[];
    const self=instructors.find(x=>String(x.memberNo||"")===String(members[mi].memberNo||""));
    if(d.type==="강습"&&!instructors.some(x=>String(x.name||"").trim()===String(d.instructorName||"").trim()))return Response.json({ok:false,error:"등록된 강사 이름을 선택해 주세요."},{status:403});
    const useDate=new Date(String(d.date)+"T00:00:00+09:00");if(!Number.isFinite(useDate.getTime())||new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(useDate)!==String(d.date))return Response.json({ok:false,error:"올바른 예약 날짜를 입력해 주세요."},{status:400});    const oo=await env.IMAGES.get("system/open-visit-slots.json"),opened=oo?JSON.parse(await oo.text()):{};
    const openedByAdmin=rows.some(x=>x.adminManual===true&&x.status!=="cancelled"&&x.date===d.date&&Number(String(x.time||"").match(/^[1-5]/)?.[0])===Number(slot[1])&&Number(x.people)>0);
    const closedObj=await env.IMAGES.get("system/closed-visit-slots.json"),closedSlots=closedObj?JSON.parse(await closedObj.text()):{};
    const timeBookings=rows.filter(x=>x.status!=="cancelled"&&x.date===d.date&&Number(String(x.time||"").match(/^[1-5]/)?.[0])===Number(slot[1])&&Number(x.people)>0);
    const existingClass=timeBookings.some(x=>x.type==="강습"&&String(x.instructorName||"").trim()===String(d.instructorName||"").trim());
    const adminOpened=(opened[d.date]||[]).map(Number).includes(Number(slot[1]))||openedByAdmin;
    if((closedSlots[d.date]||[]).map(Number).includes(Number(slot[1])))return Response.json({ok:false,error:"해당 타임은 마감되었습니다. 관리자에게 문의해 주세요."},{status:409});
    if(d.type==="강습"&&!self&&!existingClass&&!adminOpened)return Response.json({ok:false,error:"아직 오픈되지 않은 강습입니다. 담당 강사에게 예약 여부를 확인해 주세요."},{status:409});
    if(d.type==="펀다"&&!self&&!adminOpened&&timeBookings.length===0&&people===1)return Response.json({ok:false,error:"빈 타임의 펀다이빙 1인 예약은 사전 예약문의가 필요합니다. 관리자에게 문의해 주세요."},{status:409});
const weekend=[0,6].includes(new Date(String(d.date)+"T12:00:00+09:00").getUTCDay()),holiday=["2026-01-01","2026-02-16","2026-02-17","2026-02-18","2026-03-01","2026-03-02","2026-05-05","2026-05-24","2026-05-25","2026-06-03","2026-06-06","2026-08-15","2026-08-17","2026-09-24","2026-09-25","2026-09-26","2026-10-03","2026-10-05","2026-10-09","2026-12-25"].includes(String(d.date));
    const cost=(weekend||holiday?55000:40000)*people,point=Number(members[mi].point||0),cash=Number(members[mi].cash||0);
    if(point+cash<cost)return Response.json({ok:false,error:"마일리지가 부족합니다.",balance:point+cash,required:cost},{status:400});
    const usePoint=Math.min(point,cost),useCash=cost-usePoint;
    const row={id:crypto.randomUUID(),memberNo:members[mi].memberNo,name:members[mi].name||member.name||"회원",date:d.date,time:d.time,type:d.type,discipline:d.discipline,people,instructorName:d.type==="강습"?String(d.instructorName||"").trim().slice(0,100):"",cost,usePoint,useCash,balanceBefore:point+cash,balanceAfter:point+cash-cost,status:"confirmed",bookingSource:self?"instructor":"member",ticketDeducted:true,idempotencyKey:key,createdAt:new Date().toISOString()};
    members[mi].point=point-usePoint;members[mi].cash=cash-useCash;members[mi].balanceUpdatedAt=new Date().toISOString();rows.push(row);
    await env.IMAGES.put(rk,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});
    try{await env.IMAGES.put(mk,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}})}catch(e){await env.IMAGES.put(rk,JSON.stringify(rows.filter(x=>x.id!==row.id)),{httpMetadata:{contentType:"application/json"}});throw e}
    return Response.json({ok:true,reservation:row,balance:members[mi].point+members[mi].cash});
  }
}

// Accept legacy scuba registrations without weakening the discipline/image requirement.
function normalizeLicenseDiscipline(value) {
  const type=String(value||"").trim();
  return type==="스쿠버"?"스쿠버다이빙":type;
}
function matchingWaiverLicenses(certs,discipline) {
  const target=normalizeLicenseDiscipline(discipline);
  if(!["프리다이빙","스쿠버다이빙","머메이드"].includes(target))return [];
  return certs.filter(x=>x&&normalizeLicenseDiscipline(x.type)===target&&String(x.level||"").trim()!==""&&String(x.level||"").trim()!=="없음"&&String(x.imageUrl||"").startsWith("https://"));
}
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    async function bonusPhoneKey(phone){const normalized=String(phone||"").replace(/[^0-9]/g,"");if(!normalized)return "";const secret=String(env.NAVER_CLIENT_SECRET||env.KAKAO_REST_API_KEY||"submarine");const data=new TextEncoder().encode(secret+"|signup-bonus|"+normalized);const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",data));return Array.from(digest,b=>b.toString(16).padStart(2,"0")).join("")}
    async function signupBonusEligible(phone){const h=await bonusPhoneKey(phone);if(!h)return false;const o=await env.IMAGES.get("system/signup-bonus-history.json");const rows=o?JSON.parse(await o.text()):[];return !rows.some(x=>x.phoneHash===h)}
    async function markSignupBonus(phone){const h=await bonusPhoneKey(phone);if(!h)return;const key="system/signup-bonus-history.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[];if(!rows.some(x=>x.phoneHash===h)){rows.push({phoneHash:h,grantedAt:new Date().toISOString()});await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}}
    async function saveMember(member) {
      const key = "system/members.json";
      let members = [];
      try { const o = await env.IMAGES.get(key); if (o) members = JSON.parse(await o.text()); } catch {}
      const now = new Date().toISOString(),phone=String(member.phone||"").replace(/[^0-9]/g,"");
      const sameIdentity=x=>(x.provider===member.provider&&x.id===member.id)||(x.identities||[]).some(v=>v.provider===member.provider&&v.id===member.id);
      const i=members.findIndex(sameIdentity),duplicate=members.find((x,index)=>index!==i&&phone&&String(x.phone||"").replace(/[^0-9]/g,"")===phone);
      if((i>=0&&members[i].status==="expelled")||duplicate?.status==="expelled")throw new Error("강퇴된 회원입니다.");
      if(i<0&&duplicate){const error=new Error("이미 가입되어 있는 회원입니다. 기존 가입 방식으로 로그인해 주세요.");error.status=409;throw error;}
      if (i >= 0) {
        const old = members[i], providers = Array.from(new Set([...(old.providers||[old.provider]).filter(Boolean),member.provider]));
        members[i] = {...old,...member,provider:old.provider||member.provider,providers,lastLoginAt:now};
        await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});
        return members[i];
      }
      const bonus=await signupBonusEligible(phone)?5000:0,saved={...member,providers:[member.provider],memberNo:"U"+String(Math.max(0,...members.map(x=>Number(String(x.memberNo||"").replace(/^U/,""))||0))+1).padStart(5,"0"),joinedAt:now,lastLoginAt:now,cash:0,point:bonus};
      members.push(saved);
      await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});
      if(bonus)await markSignupBonus(phone);
      return saved;
    }
    async function makeSession(member) {
      const payload=btoa(unescape(encodeURIComponent(JSON.stringify(member)))).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
      const sessionKey=String(env.NAVER_CLIENT_SECRET||env.KAKAO_REST_API_KEY);
      const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(sessionKey),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
      const sigBytes=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(payload)));
      const sig=btoa(String.fromCharCode(...sigBytes)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
      return "submarine_session="+payload+"."+sig+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000";
    }
    async function hashPassword(password,salt){
      const data=new TextEncoder().encode(salt+"|"+password);
      const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",data));
      return Array.from(digest,b=>b.toString(16).padStart(2,"0")).join("");
    }
    async function adminConfig(){
      try{const o=await env.IMAGES.get("system/admin-auth.json");if(o){const cfg=JSON.parse(await o.text());if(cfg?.salt&&cfg?.passwordHash)return cfg}}catch{}
      return null;
    }
    // SKYNET13's existing Gabia host identity authorizes only integrated operations.
    // Signature is OpenSSH SSHSIG, scoped by method, path, timestamp, nonce and body.
    async function skynet13OwnerValid(){
      try{
        const method=request.method,path=url.pathname;
        if(!(method==="GET"&&["/api/admin/members","/api/admin/payments","/api/admin/reservations"].includes(path)||method==="POST"&&["/api/admin/payments/complete","/api/admin/payments/delete"].includes(path))||url.search)return false;
        const stamp=request.headers.get("X-SKYNET13-TIMESTAMP")||"",nonce=request.headers.get("X-SKYNET13-NONCE")||"",signature=request.headers.get("X-SKYNET13-SIGNATURE")||"";
        if(!/^\d{10}$/.test(stamp)||Math.abs(Date.now()/1000-Number(stamp))>90||! /^[a-f0-9]{32}$/.test(nonce)||!signature||signature.length>1024)return false;
        const enc=new TextEncoder(),dec=new TextDecoder(),bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
        const pin=bytes("AAAAC3NzaC1lZDI1NTE5AAAAILHUlwby89uSWPRAIZ8w5v/OvCpGRczjtMcNHNzNKfCo");
        const cat=(...parts)=>{const out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let i=0;for(const p of parts){out.set(p,i);i+=p.length}return out};
        const str=b=>{const h=new Uint8Array(4);new DataView(h.buffer).setUint32(0,b.length);return cat(h,b)};
        const reader=(b,i=0)=>({u32(){if(i+4>b.length)throw Error("short");const n=new DataView(b.buffer,b.byteOffset+i,4).getUint32(0);i+=4;return n},string(){const n=this.u32();if(n>b.length-i)throw Error("short");const v=b.slice(i,i+n);i+=n;return v},done(){return i===b.length}});
        const raw=bytes(signature);if(!eq(raw.slice(0,6),enc.encode("SSHSIG")))return false;
        const r=reader(raw,6);if(r.u32()!==1||!eq(r.string(),pin))return false;
        const namespace=r.string(),reserved=r.string(),algo=r.string(),sig=r.string();
        if(!r.done()||dec.decode(namespace)!=="skynet13-submarine-v1"||reserved.length||dec.decode(algo)!=="sha512")return false;
        const k=reader(pin),v=reader(sig);if(dec.decode(k.string())!=="ssh-ed25519"||dec.decode(v.string())!=="ssh-ed25519")return false;
        const pub=k.string(),signed=v.string();if(pub.length!==32||signed.length!==64||!k.done()||!v.done())return false;
        const payload=new Uint8Array(await request.clone().arrayBuffer());if(payload.length>4096)return false;
        const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",payload)),x=>x.toString(16).padStart(2,"0")).join("");
        const msg=enc.encode(JSON.stringify([method,path,stamp,nonce,hash]));
        const digest=new Uint8Array(await crypto.subtle.digest("SHA-512",msg));
        const data=cat(enc.encode("SSHSIG"),str(namespace),str(reserved),str(algo),str(digest));
        const key=await crypto.subtle.importKey("raw",pub,{name:"Ed25519"},false,["verify"]);
        return await crypto.subtle.verify({name:"Ed25519"},key,signed,data);
      }catch{return false}
    }
    const skynet13OwnerPromise=request.headers.has("X-SKYNET13-SIGNATURE")?skynet13OwnerValid():Promise.resolve(false);
    async function adminSessionValid(){
      if(await skynet13OwnerPromise)return true;
      try{const cookie=request.headers.get("Cookie")||"",token=(cookie.match(/(?:^|;\s*)submarine_admin=([^;]+)/)||[])[1];if(!token)return false;const o=await env.IMAGES.get("system/admin-sessions/"+token+".json");if(!o)return false;const s=JSON.parse(await o.text());if(s.expiresAt&&Date.now()>s.expiresAt){await env.IMAGES.delete("system/admin-sessions/"+token+".json");return false}const cfg=await adminConfig();return !!cfg&&(s.authVersion||"legacy")===(cfg.authVersion||"legacy")}catch{return false}
    }
    async function requireAdmin(){return await adminSessionValid()?null:Response.json({ok:false,error:"관리자 로그인이 필요합니다."},{status:401})}
    if (url.pathname === "/api/auth/local/register" && request.method === "POST") {
      try {
        const d=await request.json(),name=String(d.name||"").trim(),phone=String(d.phone||"").replace(/[^0-9]/g,""),password=String(d.password||""),licenses=Array.isArray(d.licenses)?d.licenses:[];
        if(!name||phone.length<10||password.length<6)return Response.json({ok:false,error:"이름, 휴대폰번호, 비밀번호 6자 이상을 입력해 주세요."},{status:400});
        if(!d.licenseConfirmed)return Response.json({ok:false,error:"자격증 정보를 확인해 주세요."},{status:400});
        const key="system/members.json";let members=[];try{const o=await env.IMAGES.get(key);if(o)members=JSON.parse(await o.text())}catch{}
        let m=members.find(x=>String(x.phone||"").replace(/[^0-9]/g,"")===phone);
        if(m)return Response.json({ok:false,error:"이미 가입되어 있는 회원입니다. 기존 가입 방식으로 로그인해 주세요."},{status:409});
        const salt=crypto.randomUUID(),passwordHash=await hashPassword(password,salt),now=new Date().toISOString();
        const bonus=await signupBonusEligible(phone)?5000:0;m={provider:"local",id:phone,identities:[{provider:"local",id:phone}],providers:["local"],memberNo:"U"+String(Math.max(0,...members.map(x=>Number(String(x.memberNo||"").replace(/^U/,""))||0))+1).padStart(5,"0"),name,phone,email:"",joinedAt:now,lastLoginAt:now,cash:0,point:bonus,licenses,profileCompleted:true,localSalt:salt,localPasswordHash:passwordHash};members.push(m);
        await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});if(bonus)await markSignupBonus(phone);
        const safe={provider:"local",id:phone,memberNo:m.memberNo,name:m.name,phone:m.phone,profileCompleted:!!m.profileCompleted};
        return Response.json({ok:true},{headers:{"Set-Cookie":await makeSession(safe)}});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/auth/local/login" && request.method === "POST") {
      try {
        const d=await request.json(),phone=String(d.phone||"").replace(/[^0-9]/g,""),password=String(d.password||"");
        const o=await env.IMAGES.get("system/members.json"),members=o?JSON.parse(await o.text()):[],m=members.find(x=>String(x.phone||"").replace(/[^0-9]/g,"")===phone&&(x.identities||[]).some(v=>v.provider==="local"));
        if(!m||!m.localSalt||await hashPassword(password,m.localSalt)!==m.localPasswordHash)return Response.json({ok:false,error:"휴대폰번호 또는 비밀번호를 확인해 주세요."},{status:401});
        m.lastLoginAt=new Date().toISOString();await env.IMAGES.put("system/members.json",JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});
        const safe={provider:"local",id:phone,memberNo:m.memberNo,name:m.name,phone:m.phone,profileCompleted:!!m.profileCompleted};
        return Response.json({ok:true},{headers:{"Set-Cookie":await makeSession(safe)}});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    if(url.pathname==="/api/auth/naver/signup"&&["GET","POST","DELETE"].includes(request.method)){
      const token=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)submarine_naver_signup=([a-f0-9-]+)/)?.[1];
      const key=token?"system/naver-signups/"+token+".json":"";
      const clear="submarine_naver_signup=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";
      if(request.method!=="GET"&&request.headers.get("Origin")!==url.origin)return Response.json({ok:false,error:"잘못된 요청입니다."},{status:403});
      if(request.method==="DELETE"){if(key)await env.IMAGES.delete(key);return Response.json({ok:true},{headers:{"Set-Cookie":clear}})}
      const o=key?await env.IMAGES.get(key):null,pending=o?JSON.parse(await o.text()):null;
      if(!pending||pending.expiresAt<Date.now()){if(key&&o)await env.IMAGES.delete(key);return Response.json({ok:false,error:"가입 확인 시간이 만료되었습니다. 네이버로 다시 로그인해 주세요."},{status:401,headers:{"Cache-Control":"no-store"}})}
      if(request.method==="GET"){const m=pending.member;return Response.json({ok:true,member:{name:m.name,gender:m.gender,birthday:m.birthday,birthyear:m.birthyear,phone:m.phone}},{headers:{"Cache-Control":"no-store"}})}
      try{const d=await request.json();if(d.confirmed!==true)return Response.json({ok:false,error:"회원가입에 동의해 주세요."},{status:400});
        const member=await saveMember(pending.member);await env.IMAGES.delete(key);
        const headers=new Headers({"Content-Type":"application/json","Cache-Control":"no-store"});headers.append("Set-Cookie",await makeSession(member));headers.append("Set-Cookie",clear);
        return new Response(JSON.stringify({ok:true}),{headers});
      }catch(e){return Response.json({ok:false,error:e?.message||"회원가입에 실패했습니다."},{status:e?.status||500})}
    }
    if(url.pathname==="/api/auth/kakao/signup"&&["GET","POST","DELETE"].includes(request.method)){
      const token=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)submarine_kakao_signup=([a-f0-9-]+)/)?.[1];
      const key=token?"system/kakao-signups/"+token+".json":"";
      const clear="submarine_kakao_signup=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";
      if(request.method!=="GET"&&request.headers.get("Origin")!==url.origin)return Response.json({ok:false,error:"잘못된 요청입니다."},{status:403});
      if(request.method==="DELETE"){if(key)await env.IMAGES.delete(key);return Response.json({ok:true},{headers:{"Set-Cookie":clear}})}
      const o=key?await env.IMAGES.get(key):null,pending=o?JSON.parse(await o.text()):null;
      if(!pending||pending.expiresAt<Date.now()){if(key&&o)await env.IMAGES.delete(key);return Response.json({ok:false,error:"가입 확인 시간이 만료되었습니다. 카카오로 다시 로그인해 주세요."},{status:401,headers:{"Cache-Control":"no-store"}})}
      if(request.method==="GET"){const m=pending.member;return Response.json({ok:true,member:{name:m.name,gender:m.gender,birthday:m.birthday,birthyear:m.birthyear,phone:m.phone}},{headers:{"Cache-Control":"no-store"}})}
      try{const d=await request.json();if(d.confirmed!==true)return Response.json({ok:false,error:"회원가입에 동의해 주세요."},{status:400});
        if(!pending.member.name||!pending.member.phone||!pending.member.birthyear||!pending.member.gender)return Response.json({ok:false,error:"카카오 회원정보 제공 권한이 아직 준비되지 않았습니다. 일반 회원가입을 이용해 주세요."},{status:400});
        const member=await saveMember(pending.member);await env.IMAGES.delete(key);
        const headers=new Headers({"Content-Type":"application/json","Cache-Control":"no-store"});headers.append("Set-Cookie",await makeSession(member));headers.append("Set-Cookie",clear);
        return new Response(JSON.stringify({ok:true}),{headers});
      }catch(e){return Response.json({ok:false,error:e?.message||"회원가입에 실패했습니다."},{status:e?.status||500})}
    }
    if (url.pathname === "/api/auth/naver" && request.method === "GET") {
      if (!env.NAVER_CLIENT_ID || !env.NAVER_CLIENT_SECRET) return new Response("NAVER OAuth 환경변수가 없습니다.", { status: 503 });
      const state = crypto.randomUUID().replaceAll("-", "");
      const redirectUri = "https://submarine.asia/api/auth/naver/callback";
      const signupMode=url.searchParams.get("mode")==="signup";
      const q = new URLSearchParams({ response_type: "code", client_id: env.NAVER_CLIENT_ID, redirect_uri: redirectUri, state, auth_type:"reauthenticate" });
      return new Response(null, { status: 302, headers: {
        Location: "https://nid.naver.com/oauth2.0/authorize?" + q.toString(),
        "Set-Cookie": "naver_oauth_state=" + state + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600"
      }});
    }

    if (url.pathname === "/api/auth/naver/callback" && request.method === "GET") {
      try {
        const code = url.searchParams.get("code"), state = url.searchParams.get("state");
        const cookie = request.headers.get("Cookie") || "";
        const savedState = (cookie.match(/(?:^|;\s*)naver_oauth_state=([^;]+)/) || [])[1];
        if (!code || !state || !savedState || state !== savedState) return new Response("네이버 로그인 상태값이 일치하지 않습니다.", { status: 400 });
        const tq = new URLSearchParams({ grant_type:"authorization_code", client_id:env.NAVER_CLIENT_ID, client_secret:env.NAVER_CLIENT_SECRET, code, state });
        const tr = await fetch("https://nid.naver.com/oauth2.0/token?" + tq.toString());
        const token = await tr.json();
        if (!tr.ok || !token.access_token) throw new Error(token.error_description || token.error || "토큰 발급 실패");
        const pr = await fetch("https://openapi.naver.com/v1/nid/me", { headers:{ Authorization:"Bearer " + token.access_token }});
        const profile = await pr.json();
        if (!pr.ok || profile.resultcode !== "00" || !profile.response?.id) throw new Error(profile.message || "프로필 조회 실패");
        let member = { provider:"naver", id:profile.response.id, name:profile.response.name || profile.response.nickname || "네이버 회원", email:profile.response.email || "", phone:profile.response.mobile || "", gender:profile.response.gender || "", birthday:profile.response.birthday || "", birthyear:profile.response.birthyear || "" };
        let members=[];const existingObject=await env.IMAGES.get("system/members.json");if(existingObject)members=JSON.parse(await existingObject.text());
        const normalizedPhone=String(member.phone||"").replace(/[^0-9]/g,"");
        let existing=members.find(x=>(x.provider==="naver"&&x.id===member.id)||(x.identities||[]).some(v=>v.provider==="naver"&&v.id===member.id));
        if(!existing&&normalizedPhone)existing=members.find(x=>String(x.phone||"").replace(/[^0-9]/g,"")===normalizedPhone);
        if(existing){
          const identities=Array.isArray(existing.identities)?existing.identities:[];
          if(!identities.some(v=>v.provider==="naver"&&v.id===member.id))identities.push({provider:"naver",id:member.id});
          existing.identities=identities;
          existing.providers=Array.from(new Set([...(existing.providers||[existing.provider]).filter(Boolean),"naver"]));
          existing.email=existing.email||member.email;existing.gender=existing.gender||member.gender;existing.birthday=existing.birthday||member.birthday;existing.birthyear=existing.birthyear||member.birthyear;existing.lastLoginAt=new Date().toISOString();
          await env.IMAGES.put("system/members.json",JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});
          const sessionMember={...existing,provider:existing.provider||"naver"};
          const headers=new Headers({Location:"https://submarine.asia/"});headers.append("Set-Cookie",await makeSession(sessionMember));headers.append("Set-Cookie","submarine_naver_signup=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
          return new Response(null,{status:302,headers});
        }
        if(!existing){
          const token=crypto.randomUUID();await env.IMAGES.put("system/naver-signups/"+token+".json",JSON.stringify({member,expiresAt:Date.now()+600000}),{httpMetadata:{contentType:"application/json"}});
          return new Response(null,{status:302,headers:{Location:"https://submarine.asia/?naverSignup=1","Set-Cookie":"submarine_naver_signup="+token+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600"}});
        }
        member=await saveMember(member);
        const payload = btoa(unescape(encodeURIComponent(JSON.stringify(member)))).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
        const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.NAVER_CLIENT_SECRET), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
        const sigBytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
        const sig = btoa(String.fromCharCode(...sigBytes)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
        return new Response(null, { status:302, headers:{
          Location:"https://submarine.asia/",
          "Set-Cookie":"submarine_session=" + payload + "." + sig + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000"
        }});
      } catch(e) {
        return new Response("네이버 로그인 처리 실패: " + (e?.message || String(e)), { status:500 });
      }
    }

    if (url.pathname === "/api/auth/kakao" && request.method === "GET") {
      if (!env.KAKAO_REST_API_KEY) return new Response("KAKAO OAuth 환경변수가 없습니다.", { status: 503 });
      const state = crypto.randomUUID().replaceAll("-", "");
      const redirectUri = "https://submarine.asia/api/auth/kakao/callback";
      const q = new URLSearchParams({ response_type:"code", client_id:env.KAKAO_REST_API_KEY, redirect_uri:redirectUri, state });
      return new Response(null, { status:302, headers:{
        Location:"https://kauth.kakao.com/oauth/authorize?" + q.toString(),
        "Set-Cookie":"kakao_oauth_state=" + state + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600"
      }});
    }

    if (url.pathname === "/api/auth/kakao/callback" && request.method === "GET") {
      try {
        const code=url.searchParams.get("code"), state=url.searchParams.get("state");
        const savedState=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)kakao_oauth_state=([^;]+)/)?.[1];
        if(!code||!state||state!==savedState) return new Response("카카오 로그인 상태값이 일치하지 않습니다.",{status:400});
        const body=new URLSearchParams({grant_type:"authorization_code",client_id:env.KAKAO_REST_API_KEY,redirect_uri:"https://submarine.asia/api/auth/kakao/callback",code});
        if(env.KAKAO_CLIENT_SECRET)body.set("client_secret",env.KAKAO_CLIENT_SECRET);
        const tr=await fetch("https://kauth.kakao.com/oauth/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=utf-8"},body});
        const token=await tr.json();
        if(!tr.ok||!token.access_token) throw new Error(token.error_description||token.error||"토큰 발급 실패");
        const pr=await fetch("https://kapi.kakao.com/v2/user/me",{headers:{Authorization:"Bearer "+token.access_token}});
        const profile=await pr.json();
        if(!pr.ok||!profile.id) throw new Error(profile.msg||"프로필 조회 실패");
        const account=profile.kakao_account||{}, p=account.profile||{};
        let member={provider:"kakao",id:String(profile.id),name:account.name||"",phone:String(account.phone_number||"").replace(/^\+82\s*/,"0").replace(/[^0-9]/g,""),gender:account.gender==="male"?"M":account.gender==="female"?"F":"",birthyear:account.birthyear||""};
        const existingObject=await env.IMAGES.get("system/members.json"),members=existingObject?JSON.parse(await existingObject.text()):[];
        const existing=members.find(x=>(x.provider==="kakao"&&x.id===member.id)||(x.identities||[]).some(v=>v.provider==="kakao"&&v.id===member.id));
        if(!existing){
          const token=crypto.randomUUID();await env.IMAGES.put("system/kakao-signups/"+token+".json",JSON.stringify({member,expiresAt:Date.now()+600000}),{httpMetadata:{contentType:"application/json"}});
          return new Response(null,{status:302,headers:{Location:"https://submarine.asia/?kakaoSignup=1","Set-Cookie":"submarine_kakao_signup="+token+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600"}});
        }
        member=await saveMember(member);
        const payload=btoa(unescape(encodeURIComponent(JSON.stringify(member)))).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
        const sessionKey=String(env.NAVER_CLIENT_SECRET||env.KAKAO_REST_API_KEY);
        const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(sessionKey),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
        const sigBytes=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(payload)));
        const sig=btoa(String.fromCharCode(...sigBytes)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
        return new Response(null,{status:302,headers:{Location:"https://submarine.asia/","Set-Cookie":"submarine_session="+payload+"."+sig+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000"}});
      } catch(e) {
        return new Response("카카오 로그인 처리 실패: "+(e?.message||String(e)),{status:500});
      }
    }

    if(url.pathname==="/api/admin/instructor-accounting/recover"&&request.method==="POST"){
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const existing=await env.IMAGES.get("system/instructors.json");
        const current=existing?JSON.parse(await existing.text()):[];
        if(current.length)return Response.json({ok:false,error:"서버에 이미 강사 명단이 있어 덮어쓰기를 중단했습니다."},{status:409});
        const d=await request.json(),rows=d.instructors;
        if(!Array.isArray(rows)||!rows.length||rows.some(x=>!x.name||!x.memberNo))return Response.json({ok:false,error:"유효한 강사 명단이 필요합니다."},{status:400});
        await env.IMAGES.put("system/instructors.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,count:rows.length});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/instructor-accounting" && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const keys=["system/instructors.json","system/instructor-settlements.json","system/instructor-closings.json"];
        const objects=await Promise.all(keys.map(k=>env.IMAGES.get(k)));
        const [instructors,settlements,closings]=await Promise.all(objects.map(async o=>o?JSON.parse(await o.text()):[]));
        return Response.json({ok:true,instructors,settlements,closings},{headers:{"Cache-Control":"no-store"}});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/instructor-accounting" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const d=await request.json();
        const keys={instructors:"system/instructors.json",settlements:"system/instructor-settlements.json",closings:"system/instructor-closings.json"};
        const parts=Object.keys(keys).filter(k=>Object.prototype.hasOwnProperty.call(d,k));
        if(!parts.length||parts.some(k=>!Array.isArray(d[k])))return Response.json({ok:false,error:"저장할 자료 형식 오류"},{status:400});
        for(const part of parts){
          const key=keys[part],old=await env.IMAGES.get(key),previous=old?await old.text():"[]";
          await env.IMAGES.put("system/instructor-backups/"+part+"-"+Date.now()+"-"+crypto.randomUUID()+".json",previous,{httpMetadata:{contentType:"application/json"}});
          await env.IMAGES.put(key,JSON.stringify(d[part]),{httpMetadata:{contentType:"application/json"}});
        }
        return Response.json({ok:true});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
        if(url.pathname==="/api/public/instructors"&&request.method==="GET"){try{const o=await env.IMAGES.get("system/instructors.json"),rows=o?JSON.parse(await o.text()):[];return Response.json({ok:true,instructors:rows.filter(x=>x.name).map(x=>({name:String(x.name).trim()})).filter(x=>x.name).sort((a,b)=>a.name.localeCompare(b.name,'ko'))},{headers:{"Cache-Control":"no-store"}})}catch{return Response.json({ok:false,instructors:[]},{status:500})}}
    if(url.pathname==="/api/my-instructor"&&request.method==="GET"){const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});const o=await env.IMAGES.get("system/instructors.json"),rows=o?JSON.parse(await o.text()):[],self=rows.find(x=>String(x.memberNo||"")===String(member.memberNo||""));return Response.json({ok:true,isInstructor:!!self,name:self?String(self.name||"").trim():""},{headers:{"Cache-Control":"no-store"}})}
    if (url.pathname === "/api/instructor-membership" && request.method === "GET") {
      const member=await sessionMember();if(!member)return Response.json({ok:true,loggedIn:false,grade:"일반회원",isInstructor:false});
      const o=await env.IMAGES.get("system/instructors.json"),rows=o?JSON.parse(await o.text()):[];
      const no=String(member.memberNo||"").trim();
      const matched=!!no&&rows.some(x=>String(x.memberNo||"").trim()===no);
      return Response.json({ok:true,loggedIn:true,grade:matched?"강사회원":"일반회원",isInstructor:matched});
    }
    if (url.pathname === "/api/instructor-accounting" && request.method === "GET") {const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});try{const [io,so,co]=await Promise.all([env.IMAGES.get("system/instructors.json"),env.IMAGES.get("system/instructor-settlements.json"),env.IMAGES.get("system/instructor-closings.json")]),instructors=io?JSON.parse(await io.text()):[],settlements=so?JSON.parse(await so.text()):[],closings=co?JSON.parse(await co.text()):[],no=String(member.memberNo||""),inst=instructors.find(x=>String(x.memberNo||"")===no),iid=inst?String(inst.id):"";return Response.json({ok:true,isInstructor:!!inst,settlements:settlements.filter(x=>String(x.memberNo||"")===no||(iid&&String(x.instructorId)===iid)),closings:closings.filter(x=>String(x.memberNo||"")===no||(iid&&String(x.instructorId)===iid))})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    async function analyticsHash(value){return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value)))).map(b=>b.toString(16).padStart(2,"0")).join("")}
    async function appendAnalyticsRow(key,row){for(let attempt=0;attempt<5;attempt++){const o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[];if(!Array.isArray(rows))throw Error("ANALYTICS_DATA_INVALID");rows.push(row);const onlyIf=o?{etagMatches:o.etag}:new Headers({"If-None-Match":"*"});const saved=await env.IMAGES.put(key,JSON.stringify(rows.slice(-20000)),{onlyIf,httpMetadata:{contentType:"application/json"}});if(saved!==null)return;}throw Error("ANALYTICS_CONCURRENT_WRITE");}
    async function analyticsExclusions(){const o=await env.IMAGES.get("system/analytics-exclusions.json");return o?JSON.parse(await o.text()):{ipHashes:[],visitorHashes:[],sids:[]}}
    if(url.pathname==="/api/admin/analytics/exclude-self"&&request.method==="POST"){const denied=await requireAdmin();if(denied)return denied;try{const ip=request.headers.get("CF-Connecting-IP");if(!ip)return Response.json({ok:false,error:"현재 접속 IP를 확인할 수 없습니다."},{status:400});const d=await request.json(),cfg=await analyticsExclusions(),ua=request.headers.get("User-Agent")||"",ipHash=await analyticsHash(ip),visitors=new Set(cfg.visitorHashes||[]);for(let n=0;n<366;n++){const day=new Date(Date.now()-n*86400000).toISOString().slice(0,10);visitors.add((await analyticsHash(ip+"|"+ua+"|"+day)).slice(0,24))}const sid=String(d.sid||"");await env.IMAGES.put("system/analytics-exclusions.json",JSON.stringify({ipHashes:[...new Set([...(cfg.ipHashes||[]),ipHash])],visitorHashes:[...visitors],sids:[...new Set([...(cfg.sids||[]),...(sid?[sid]:[])])]}),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true})}catch{return Response.json({ok:false,error:"접속 제외 설정을 저장하지 못했습니다."},{status:500})}}
    if(url.pathname==="/api/analytics/track"&&request.method==="POST"){try{if(/bot\b|crawler|spider|headlesschrome|lighthouse|google-inspectiontool|chatgpt-user|perplexity-user|claude-user/i.test(request.headers.get("User-Agent")||""))return Response.json({ok:true,excluded:true});if(await adminSessionValid())return Response.json({ok:true,excluded:true});const ip=request.headers.get("CF-Connecting-IP")||"",ipHash=ip?await analyticsHash(ip):"",exclusions=await analyticsExclusions();if(ipHash&&(exclusions.ipHashes||[]).includes(ipHash))return Response.json({ok:true,excluded:true});const d=await request.json();if((exclusions.sids||[]).includes(String(d.sid||"")))return Response.json({ok:true,excluded:true});const now=new Date(),day=now.toISOString().slice(0,10),cf=request.cf||{},ref=String(d.referrer||""),utm=String(d.utm_source||"").toLowerCase();let source=utm||"직접접속";if(!utm&&ref){try{const h=new URL(ref).hostname.toLowerCase();source=h.includes("smartstore.naver")?"네이버":h.includes("naver")?"네이버":h.includes("daum.net")||h.includes("kakao.com")&&h.startsWith("search.")?"다음":h.includes("google")?"구글":h.includes("instagram")?"인스타그램":(h==="youtube.com"||h.endsWith(".youtube.com")||h==="youtu.be"||h.endsWith(".youtu.be"))?"유튜브":h.includes("kakao")?"카카오":h.includes("submarine.asia")?"내부이동":h}catch{}}const raw=(request.headers.get("CF-Connecting-IP")||"")+"|"+(request.headers.get("User-Agent")||"")+"|"+day,visitor=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(raw)))).map(b=>b.toString(16).padStart(2,"0")).join("").slice(0,24),key="analytics/"+day+".json";let route=source;if(ref){try{const u=new URL(ref),h=u.hostname.toLowerCase(),kw=u.searchParams.get("query")||u.searchParams.get("q")||"";if(h.includes("smartstore.naver")||h.includes("shopping.naver"))route="네이버 스마트스토어";else if(h.includes("search.daum")||h.includes("daum.net"))route="다음 검색";else if(h.includes("place.naver")||h.includes("map.naver"))route="네이버 플레이스"+(kw?" · "+kw:"");else if(h.includes("blog.naver"))route="네이버 블로그";else if(h.includes("cafe.naver"))route="네이버 카페";else if(h.includes("naver"))route="네이버 검색"+(kw?" · "+kw:" · 검색어 확인불가");else if(h.includes("google"))route="구글 검색"+(kw?" · "+kw:" · 검색어 확인불가");else if(h.includes("instagram"))route="인스타그램";else if(h==="youtube.com"||h.endsWith(".youtube.com")||h==="youtu.be"||h.endsWith(".youtu.be"))route="유튜브";else if(h.includes("kakao"))route="카카오톡"}catch{}}if(utm)route=utm;if(/^(youtube|youtu\.be|유튜브)$/i.test(utm)){source="유튜브";route="유튜브"}const ai=aiSource(ref,utm);if(ai){source="AI · "+ai;route=source}await appendAnalyticsRow(key,{t:now.toISOString(),visitor,ipHash,sid:String(d.sid||"").slice(0,100),page:String(d.page||"/").slice(0,512),fromSeoPage:seoReferrer(ref),source,route,region:String(cf.region||""),city:String(cf.city||""),country:String(cf.country||""),latitude:String(cf.latitude||""),longitude:String(cf.longitude||""),postalCode:String(cf.postalCode||""),regionCode:String(cf.regionCode||""),event:trackingEvent(d.event)});return Response.json({ok:true})}catch{return Response.json({ok:false},{status:400})}}
    if(url.pathname==="/api/admin/analytics"&&request.method==="GET"){const denied=await requireAdmin();if(denied)return denied;try{
      const days=Math.min(365,Math.max(7,Number(url.searchParams.get("days"))||7)),now=new Date(),analyticsStart=new Date("2026-09-30T00:00:00+09:00"),requestedSince=new Date(now.getTime()-(days-1)*86400000),since=requestedSince<analyticsStart?analyticsStart:requestedSince;
      const kstDate=t=>new Date(Number(t)+9*3600000).toISOString().slice(0,10),todayStart=Date.parse(kstDate(now.getTime())+"T00:00:00+09:00"),periodStart=Math.max(analyticsStart.getTime(),todayStart-(days-1)*86400000);
      const dates=[];for(let day=periodStart;day<=now.getTime();day+=86400000)dates.push(kstDate(day));
      const storageDates=[];for(let day=Date.parse(new Date(periodStart).toISOString().slice(0,10)+"T00:00:00Z");day<=now.getTime();day+=86400000)storageDates.push(new Date(day).toISOString().slice(0,10));
      const local=[];await Promise.all(storageDates.map(async day=>{try{const o=await env.IMAGES.get("analytics/"+day+".json");if(o)local.push(...JSON.parse(await o.text()))}catch{}}));
      const exclusions=await analyticsExclusions(),excludedIps=new Set(exclusions.ipHashes||[]),excludedVisitors=new Set(exclusions.visitorHashes||[]),excludedSids=new Set(exclusions.sids||[]);const periodRows=local.filter(x=>{const t=new Date(x.t||0).getTime();return t>=periodStart&&t<=now.getTime()&&!excludedIps.has(x.ipHash)&&!excludedVisitors.has(x.visitor)&&!excludedSids.has(x.sid)}),filtered=periodRows.filter(x=>!x.event||x.event==="pageview"),conversionEvents=periodRows.filter(x=>trackingEvent(x.event)!=="pageview");
      const visitorSet=new Set(),sidSet=new Set(),dailySets={},rv={},detailedRoutes={},gm={},unknownGeo={},geoUnclassified=new Set(),geoCountryUnknown=new Set(),geoForeign=new Set();
      for(const x of filtered){const v=String(x.visitor||"");if(v)visitorSet.add(v);const sid=String(x.sid||"");if(sid)sidSet.add(sid);const day=kstDate(new Date(x.t).getTime());if(day){if(!dailySets[day])dailySets[day]=new Set();if(v)dailySets[day].add(v)}
        const rawRoute=String(x.route||x.source||"직접접속");const route=/google|구글/i.test(rawRoute)?"구글":/naver|네이버/i.test(rawRoute)?"네이버":rawRoute;if(!rv[route])rv[route]=new Set();if(v)rv[route].add(v);
        const detailed=String(x.route||x.source||"직접접속");const detail=/^(youtube|youtu\.be|유튜브)$/i.test(detailed)?"유튜브":/스마트스토어|smartstore\.naver|shopping\.naver/i.test(detailed)?"네이버 · 스마트스토어":/다음|daum\.net/i.test(detailed)?"다음 · 검색":/인스타그램|instagram/i.test(detailed)?"인스타그램":/카카오톡|kakao|카카오/i.test(detailed)?"카카오톡":/네이버 플레이스|place\.naver|map\.naver/i.test(detailed)?"네이버 · 플레이스":/네이버 블로그|blog\.naver/i.test(detailed)?"네이버 · 블로그":/네이버 카페|cafe\.naver/i.test(detailed)?"네이버 · 카페":/네이버 검색|search\.naver/i.test(detailed)?"네이버 · 검색":/naver|네이버/i.test(detailed)?"네이버 · 기타/확인불가":/google|구글/i.test(detailed)?"구글 · 검색":detailed;if(!detailedRoutes[detail])detailedRoutes[detail]=new Set();if(v)detailedRoutes[detail].add(v);
        if(String(x.country||"").toUpperCase()==="KR"){
          const city=String(x.city||"").toLowerCase().replace(/[^a-z가-힣]/g,""),region=String(x.region||"").toLowerCase().replace(/[^a-z가-힣]/g,""),code=String(x.regionCode||"").toLowerCase();
          const has=(...words)=>words.some(w=>city.includes(w));
          const inIncheon=region.includes("incheon")||region.includes("인천")||code==="28";
          const inGyeonggi=region.includes("gyeonggi")||region.includes("경기")||code==="41";
          const inSeoul=region.includes("seoul")||region.includes("서울")||code==="11";
          let k="";
          if(has("bucheon","부천"))k="부천시";
          else if(has("incheon","인천")||inIncheon)k="인천시";
          else if(has("gwangmyeong","광명"))k="광명시";
          else if(has("anyang","안양"))k="안양시";
          else if(has("gimpo","김포"))k="김포시";
          else if(has("goyang","ilsandong","ilsanseo","ilsan","deogyang","고양","일산","덕양"))k="고양시";
          else if(has("siheung","시흥"))k="시흥시";
          else if(has("suwon","수원"))k="수원시";
          else if(has("seongnam","성남"))k="성남시";
          else if(has("ansan","안산"))k="안산시";
          else if(has("hwaseong","화성"))k="화성시";
          else if(has("gwangju","광주")&&inGyeonggi)k="광주시";
          else if(has("guri","구리"))k="구리시";
          else if(has("hanam","하남"))k="하남시";
          else if(has("pyeongtaek","평택"))k="평택시";
          else if(has("osan","오산"))k="오산시";
          else if(has("yongin","용인"))k="용인시";
          else if(inSeoul||has("seoul","서울")){
            if(has("jongno","junggu","yongsan","종로","중구","용산"))k="서울 도심권";
            else if(has("seongdong","gwangjin","dongdaemun","jungnang","seongbuk","gangbuk","dobong","nowon","성동","광진","동대문","중랑","성북","강북","도봉","노원"))k="서울 동북권";
            else if(has("eunpyeong","seodaemun","mapo","은평","서대문","마포"))k="서울 서북권";
            else if(has("yangcheon","gangseo","guro","geumcheon","yeongdeungpo","dongjak","gwanak","양천","강서","구로","금천","영등포","동작","관악"))k="서울 서남권";
            else if(has("seocho","gangnam","songpa","gangdong","서초","강남","송파","강동"))k="서울 동남권";
          }
          if(!k){
            // IP geolocation coordinates often point to an ISP gateway, not a visitor's district.
            // Never force unknown Seoul/Gyeonggi visitors into a named marketing zone.
            k=inSeoul?"서울 지역 미상":inIncheon?"인천시":inGyeonggi?"경기 지역 미상":(!city&&!region&&!code)?"위치 확인 불가":"그 외 지역";
          }
          if(!gm[k])gm[k]=new Set();if(v)gm[k].add(v);
          if(k==="그 외 지역"||k==="위치 확인 불가"){const raw=[String(x.region||"")||"(region 없음)",String(x.city||"")||"(city 없음)",String(x.regionCode||"")||"(code 없음)"].join(" / ");if(!unknownGeo[raw])unknownGeo[raw]=new Set();if(v)unknownGeo[raw].add(v)}
        }else{if(v){geoUnclassified.add(v);if(!String(x.country||"").trim())geoCountryUnknown.add(v);else geoForeign.add(v)}}}
      
      const daily=dates.map(date=>({date,count:dailySets[date]?.size||0})),rankSets=o=>Object.entries(o).map(([name,set])=>({name,count:set.size})).sort((a,b)=>b.count-a.count);
      let registrations=0,reservations=0;const start=analyticsStart.getTime(),finish=now.getTime();try{const o=await env.IMAGES.get("system/members.json"),x=o?JSON.parse(await o.text()):[];registrations=x.filter(v=>{const t=new Date(v.joinedAt||v.createdAt||0).getTime();return t>=start&&t<=finish}).length}catch{}try{const o=await env.IMAGES.get("system/reservations.json"),x=o?JSON.parse(await o.text()):[];reservations=x.filter(v=>{const t=new Date(v.createdAt||0).getTime();return t>=start&&t<=finish&&v.status!=="cancelled"}).length}catch{}
      // Privacy-preserving aggregate diagnostics: no IP, visitor IDs or individual coordinates returned.
      const geoBuckets={};
      for(const x of filtered){
        if(String(x.country||"").toUpperCase()!=="KR")continue;
        const city=String(x.city||"").trim(),region=String(x.region||"").trim(),code=String(x.regionCode||"").trim();
        const seoul=/seoul|서울/i.test(region)||code==="11";
        const gyeonggi=/gyeonggi|경기/i.test(region)||code==="41";
        if(!seoul&&!gyeonggi)continue;
        const key=(seoul?"서울":"경기")+" / "+(city||"(도시 없음)")+" / "+(region||"(지역 없음)")+" / "+(code||"(코드 없음)");
        if(!geoBuckets[key])geoBuckets[key]=new Set();
        if(x.visitor)geoBuckets[key].add(String(x.visitor));
      }
      // Aggregate Seoul-only coordinate patterns without exposing individual visitor or IP data.
      const seoulCoordinateBuckets={};
      for(const x of filtered){
        if(String(x.country||"").toUpperCase()!=="KR")continue;
        const city=String(x.city||"").trim(),region=String(x.region||"").trim(),code=String(x.regionCode||"").trim();
        if(!(/seoul|서울/i.test(region)||code==="11"))continue;
        const lat=String(x.latitude||"").trim(),lon=String(x.longitude||"").trim();
        const valid=lat!==""&&lon!==""&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lon));
        const coord=valid?Number(lat).toFixed(3)+", "+Number(lon).toFixed(3):"(좌표 없음)";
        const label=(city||"(도시 없음)")+" / "+coord;
        if(!seoulCoordinateBuckets[label])seoulCoordinateBuckets[label]=new Set();
        if(x.visitor)seoulCoordinateBuckets[label].add(String(x.visitor));
      }
      const seoulCoordinateSummary=Object.entries(seoulCoordinateBuckets).map(([name,visitors])=>({name,count:visitors.size})).sort((a,b)=>b.count-a.count).slice(0,30);
      const geoRawSummary=Object.entries(geoBuckets).map(([name,visitors])=>({name,count:visitors.size})).sort((a,b)=>b.count-a.count).slice(0,35);
      let seoPosts=[];try{seoPosts=await publicPosts(env)}catch{}const educationAnalytics=seoAnalyticsSummary(filtered,seoPosts,conversionEvents);educationAnalytics.comparison=seoComparison(periodRows,now.getTime());
      return Response.json({ok:true,source:"site",educationAnalytics,summary:{visitors:visitorSet.size,requests:filtered.length,pageviews:filtered.length,registrations,reservations},daily,sources:rankSets(detailedRoutes).slice(0,10),sourceDiagnostics:{google:(rv["구글"]?.size||0),naver:(rv["네이버"]?.size||0),direct:(rv["직접접속"]?.size||0),internal:(rv["내부이동"]?.size||0)},selfExclusion:{registeredCurrentIp:excludedIps.has(await analyticsHash(request.headers.get("CF-Connecting-IP")||"")),excludedRecords:local.length-filtered.length},regions:rankSets(gm),cities:rankSets(gm),geoDiagnostics:{nonKoreanOrUnknown:geoUnclassified.size,countryMissing:geoCountryUnknown.size,foreignCountry:geoForeign.size,unmappedKorean:(gm["그 외 지역"]?.size||0),locationMissing:(gm["위치 확인 불가"]?.size||0),seoulUnknown:(gm["서울 지역 미상"]?.size||0),gyeonggiUnknown:(gm["경기 지역 미상"]?.size||0)},unknownGeo:rankSets(unknownGeo).slice(0,30),geoRawSummary,seoulCoordinateSummary,countries:[]});
    }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    if (url.pathname === "/api/admin/naver-keywords" && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const secret=String(env.NAVER_AD_SECRET_KEY||"").trim();
        if(!secret) return Response.json({ok:false,error:"NAVER_AD_SECRET_KEY 환경변수가 없습니다."},{status:503});
        const hint=String(url.searchParams.get("q")||"프리다이빙").trim().slice(0,100);
        if(!hint) return Response.json({ok:false,error:"검색어를 입력해 주세요."},{status:400});
        const uri="/keywordstool",method="GET",timestamp=Date.now().toString();
        const msg=timestamp+"."+method+"."+uri;
        const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
        const sigBytes=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(msg)));
        const signature=btoa(String.fromCharCode(...sigBytes));
        const apiUrl="https://api.searchad.naver.com"+uri+"?hintKeywords="+encodeURIComponent(hint)+"&showDetail=1";
        const nr=await fetch(apiUrl,{headers:{"Content-Type":"application/json; charset=UTF-8","X-Timestamp":timestamp,"X-API-KEY":"0100000000d845c1eb8416c6305eaec3188fb8d0b2105ee185fb05862b9af7f683d7dcb853","X-Customer":"4435245","X-Signature":signature}});
        const raw=await nr.text();let data;try{data=JSON.parse(raw)}catch{data={message:raw}}
        if(!nr.ok) return Response.json({ok:false,error:data.detail||data.message||("네이버 API 오류 "+nr.status),status:nr.status},{status:502});
        const rows=Array.isArray(data.keywordList)?data.keywordList:[];
        return Response.json({ok:true,query:hint,keywords:rows.map(x=>({keyword:x.relKeyword||"",pc:x.monthlyPcQcCnt??0,mobile:x.monthlyMobileQcCnt??0,pcClick:x.monthlyAvePcClkCnt??0,mobileClick:x.monthlyAveMobileClkCnt??0,pcCtr:x.monthlyAvePcCtr??0,mobileCtr:x.monthlyAveMobileCtr??0,competition:x.compIdx||"",adDepth:x.plAvgDepth??0}))});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    if (url.pathname === "/api/logbook" && request.method === "GET") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{const key="system/logbooks/"+encodeURIComponent(String(member.memberNo||member.provider+"-"+member.id))+".json",o=await env.IMAGES.get(key);return Response.json({ok:true,logs:o?JSON.parse(await o.text()):[]},{headers:{"Cache-Control":"no-store"}})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/logbook" && request.method === "POST") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      if(request.headers.get("Origin")!==url.origin)return Response.json({ok:false,error:"잘못된 요청입니다."},{status:403});
      try{const d=await request.json(),key="system/logbooks/"+encodeURIComponent(String(member.memberNo||member.provider+"-"+member.id))+".json",o=await env.IMAGES.get(key),logs=o?JSON.parse(await o.text()):[],allowed=["logDate","logPlace","logBottomTime","logScubaSurface","logGas","logO2","logStartPressure","logEndPressure","logTank","logTankSize","logNDL","logSafetyStop","logEntryType","logDiveStyle","logWaterType","logTemp","logAirTemp","logVisibility","logWaves","logCurrent","logWeather","logCondition","logWeight","logSuit","logFins","logMask","logComputer","logGear","logFD_STA","logFD_DYN","logFD_DNF","logFD_CWT","logFD_CNF"],row={id:crypto.randomUUID(),createdAt:new Date().toISOString()};allowed.forEach(k=>row[k]=String(d[k]??"").slice(0,300));logs.unshift(row);await env.IMAGES.put(key,JSON.stringify(logs),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,log:row})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/logbook" && request.method === "DELETE") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      if(request.headers.get("Origin")!==url.origin)return Response.json({ok:false,error:"잘못된 요청입니다."},{status:403});
      try{const id=String(url.searchParams.get("id")||""),key="system/logbooks/"+encodeURIComponent(String(member.memberNo||member.provider+"-"+member.id))+".json",o=await env.IMAGES.get(key),logs=o?JSON.parse(await o.text()):[];await env.IMAGES.put(key,JSON.stringify(logs.filter(x=>String(x.id)!==id)),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    // C-3 standalone lesson-board; intentionally isolated from payments, tickets and reservations.
    if (url.pathname === "/api/lesson-board" && ["GET","POST"].includes(request.method)) {
      try {
        const member=await sessionMember(), admin=await adminSessionValid();
        const instructorsObj=await env.IMAGES.get("system/instructors.json");
        const instructors=instructorsObj?JSON.parse(await instructorsObj.text()):[];
        const norm=v=>String(v||"").replace(/[^0-9]/g,"");
        const me=instructors.find(x=>member&&(
          (x.memberNo&&member.memberNo&&String(x.memberNo)===String(member.memberNo))||
          (x.phone&&member.phone&&norm(x.phone)===norm(member.phone)&&norm(x.phone).length>=10)
        ));
        const canCreate=!!(admin||me);
        const instructorNames=instructors.map(x=>String(x.name||"").trim()).filter(Boolean);
        const key="system/lesson-board.json";
        const stored=await env.IMAGES.get(key),rows=stored?JSON.parse(await stored.text()):[];
        const now=Date.now();
        let changed=false;
        for(const row of rows){
          if(row.status!=="open")continue;
          const cutoff=new Date(row.date+"T"+String(row.startTime||"09:00")+":00+09:00").getTime()-86400000;
          if(Number.isFinite(cutoff)&&now>=cutoff&&row.applicants.length<2){row.status="cancelled";row.cancelledAt=new Date().toISOString();changed=true;}
        }
        if(changed)await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});
        const publicRows=rows.filter(x=>x.status==="open"&&new Date(x.date+"T23:59:59+09:00").getTime()>=now).map(x=>({id:x.id,date:x.date,time:x.time,startTime:x.startTime,courseName:x.courseName||"강습",instructorName:x.instructorName,capacity:x.capacity,applied:x.applicants.length,status:x.status,canManage:!!admin||!!me&&x.instructorKey===String(member?.memberNo||((member?.provider||"local")+":"+(member?.id||""))),joined:!!member&&x.applicants.some(a=>a.memberKey===String(member.memberNo||member.provider+":"+member.id))}));
        if(request.method==="GET")return Response.json({ok:true,rows:member||admin?publicRows:[],canCreate,admin,loggedIn:!!(member||admin),instructorName:me?.name||"",instructorNames:canCreate?instructorNames:[]});
        if(!member&&!admin)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
        const d=await request.json(),action=String(d.action||"");
        const memberKey=String(member?.memberNo||((member?.provider||"local")+":"+(member?.id||"")));
        const date=String(d.date||"");
        const todaySeoul=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
        if(action==="create"){
          if(!canCreate)return Response.json({ok:false,error:"등록 강사 또는 관리자만 개설할 수 있습니다."},{status:403});
          const time=Number(d.time),capacity=Number(d.capacity),startTime=({1:"07:00",2:"10:00",3:"13:00",4:"16:00",5:"19:00"})[time];
          const instructorName=admin?String(d.instructorName||me?.name||"").trim():String(me.name||"").trim();
          if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<todaySeoul||![1,2,3,4,5].includes(time)||!Number.isInteger(capacity)||capacity<2||capacity>30||!/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)||!instructorName||(admin&&!instructorNames.includes(instructorName)))return Response.json({ok:false,error:"날짜, 타임, 시작 시각, 정원, 강사명을 확인하세요."},{status:400});
          const start=new Date(date+"T"+startTime+":00+09:00").getTime();
          if(start<=now+86400000)return Response.json({ok:false,error:"강습 시작 24시간 전까지만 개설할 수 있습니다."},{status:400});
          if(rows.some(x=>x.status==="open"&&x.date===date&&x.time===time&&x.instructorName===instructorName))return Response.json({ok:false,error:"이미 개설된 강습입니다."},{status:409});
          const row={id:crypto.randomUUID(),date,time,startTime,capacity,instructorName,instructorKey:admin?"admin":memberKey,applicants:[],status:"open",createdAt:new Date().toISOString()};
          rows.push(row);await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,row:{id:row.id}});
        }
        const row=rows.find(x=>x.id===String(d.id||""));
        if(!row||row.status!=="open")return Response.json({ok:false,error:"신청 가능한 강습이 아닙니다."},{status:404});
        const start=new Date(row.date+"T"+row.startTime+":00+09:00").getTime();
        if(action==="join"){
          if(!member)return Response.json({ok:false,error:"회원 로그인이 필요합니다."},{status:401});
          if(start<=now)return Response.json({ok:false,error:"이미 시작된 강습입니다."},{status:400});
          if(row.applicants.some(x=>x.memberKey===memberKey))return Response.json({ok:false,error:"이미 신청한 강습입니다."},{status:409});
          if(row.applicants.length>=row.capacity)return Response.json({ok:false,error:"마감된 강습입니다."},{status:409});
          row.applicants.push({memberKey,name:String(member.name||member.nickname||"회원"),createdAt:new Date().toISOString()});
        }else if(action==="cancelJoin"){
          if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
          row.applicants=row.applicants.filter(x=>x.memberKey!==memberKey);
        }else if(action==="delete"){
          if(!admin&&(!me||row.instructorKey!==memberKey))return Response.json({ok:false,error:"개설 강사만 취소할 수 있습니다."},{status:403});
          row.status="cancelled";row.cancelledAt=new Date().toISOString();
        }else return Response.json({ok:false,error:"지원하지 않는 요청입니다."},{status:400});
        await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/auth/me" && request.method === "GET") {
      try {
        const member=await sessionMember();
        if(!member) return Response.json({ok:false},{status:401});
        let stored=null;try{const o=await env.IMAGES.get("system/members.json");const ms=o?JSON.parse(await o.text()):[];stored=ms.find(x=>(member.memberNo&&x.memberNo===member.memberNo)||(x.provider===member.provider&&x.id===member.id)||(member.phone&&String(x.phone||"").replace(/[^0-9]/g,"")===String(member.phone||"").replace(/[^0-9]/g,"")))||null}catch{}
        return Response.json({ok:true,member:stored||member});
      } catch { return Response.json({ok:false},{status:401}); }
    }

    if (url.pathname === "/api/member/profile" && request.method === "POST") {
      try {
        const member=await sessionMember();
        if(!member) return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
        const data=await request.json(), licenses=Array.isArray(data.licenses)?data.licenses:[];
        if(!licenses.length) return Response.json({ok:false,error:"보유 자격증을 하나 이상 등록해 주세요."},{status:400});
        const key="system/members.json"; let members=[];
        try{const o=await env.IMAGES.get(key);if(o)members=JSON.parse(await o.text())}catch{}
        let i=members.findIndex(x=>(x.provider===member.provider&&x.id===member.id)||(member.phone&&x.phone===member.phone));
        if(i<0) return Response.json({ok:false,error:"회원 정보를 찾을 수 없습니다."},{status:404});
        members[i]={...members[i],licenses,profileCompleted:true,profileUpdatedAt:new Date().toISOString()};
        await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,member:members[i]});
      } catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    if (url.pathname === "/api/auth/logout" && request.method === "POST") {
      return Response.json({ok:true},{headers:{"Set-Cookie":"submarine_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0"}});
    }

    if (url.pathname === "/api/popup" && request.method === "GET") {try{const o=await env.IMAGES.get("system/popup.json");return Response.json({ok:true,popup:o?JSON.parse(await o.text()):{enabled:false}})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if (url.pathname === "/api/admin/popup" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),popup={enabled:!!d.enabled,title:String(d.title||""),image:String(d.image||""),link:String(d.link||"")};await env.IMAGES.put("system/popup.json",JSON.stringify(popup),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,popup})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    if (url.pathname === "/api/brand-assets" && request.method === "GET") {
      try{const o=await env.IMAGES.get("system/brand-assets.json");return Response.json({ok:true,assets:o?JSON.parse(await o.text()):{}})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/brand-assets" && request.method === "POST") {
      const denied=await requireAdmin(); if(denied)return denied;
      try{const d=await request.json(),assets={hero:String(d.hero||""),headerLogo:String(d.headerLogo||""),wordmark:String(d.wordmark||"")};await env.IMAGES.put("system/brand-assets.json",JSON.stringify(assets),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,assets})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    async function readSiteContent(){try{const o=await env.IMAGES.get("system/site-content.json");return o?JSON.parse(await o.text()):{}}catch{return {}}}
    // Read-only instructor rankings from signed facility waivers; no mutation of legal records.
    if (url.pathname === "/api/featured-instructor-ranking" && request.method === "GET") {
      try {
        const waivers=await readWaivers(), counts={}, seen=new Set();
        for(const w of waivers){
          if(w.waiverCode!=="D-1"||String(w.useType||"")!=="강습"||!w.signatureData||!String(w.instructorName||"").trim())continue;
          const name=String(w.instructorName).trim(), member=String(w.memberNo||"").trim()||(String(w.provider||"")+"|"+String(w.memberId||""));
          const key=JSON.stringify([member,w.lessonDate,name]);if(seen.has(key))continue;seen.add(key);
          counts[name]=(counts[name]||0)+1;
        }
        return Response.json({ok:true,counts},{headers:{"Cache-Control":"no-store"}});
      }catch(e){return Response.json({ok:false,error:"강사 실적을 불러오지 못했습니다."},{status:500})}
    }
    if (url.pathname === "/api/site-content" && request.method === "GET") {return Response.json({ok:true,content:await readSiteContent()})}
    if (url.pathname === "/api/admin/site-content" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),content=d.content&&typeof d.content==="object"?d.content:{};await env.IMAGES.put("system/site-content.json",JSON.stringify(content),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if (url.pathname === "/api/admin/member-history" && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      try {
        const no=String(url.searchParams.get("memberNo")||"").trim();
        if(!no)return Response.json({ok:false,error:"회원번호가 필요합니다."},{status:400});
        const read=async key=>{const o=await env.IMAGES.get(key);return o?JSON.parse(await o.text()):[]};
        const [members,reservations,payments,audit]=await Promise.all([
          read("system/members.json"),read("system/reservations.json"),read("system/payments.json"),read("system/member-audit.json")
        ]);
        const member=members.find(x=>String(x.memberNo||"")===no);
        if(!member)return Response.json({ok:false,error:"회원을 찾을 수 없습니다."},{status:404});
        const mine=x=>String(x.memberNo||x.member_no||x.userMemberNo||"")===no;
        const events=[];
        for(const x of reservations.filter(mine))events.push({at:x.createdAt||x.updatedAt||x.date||"",kind:"예약",actor:x.adminManual===true?"관리자 직권":"회원 직접 예약",pointEffect:x.usePoint!=null?-Number(x.usePoint):null,cashEffect:x.useCash!=null?-Number(x.useCash):null,detail:[x.date,x.time,x.type,x.people!=null?x.people+"명":null,x.status].filter(Boolean).join(" · "),source:"서버 예약 원본",data:x});
        for(const x of payments.filter(mine))events.push({at:x.completedAt||x.paidAt||x.createdAt||x.updatedAt||"",kind:"결제",pointEffect:x.status==="completed"?(x.purchaseMileagePoint!=null||x.rewardPoint!=null?Number(x.purchaseMileagePoint||0)+Number(x.rewardPoint||0):null):null,detail:[x.product||x.productName,x.amount!=null?x.amount+"원":null,x.status,x.status==="completed"&&(x.purchaseMileagePoint!=null||x.rewardPoint!=null)?"충전 "+(Number(x.purchaseMileagePoint||0)+Number(x.rewardPoint||0)).toLocaleString()+"P":null].filter(Boolean).join(" · "),source:"서버 결제 원본",data:x});
        for(const x of audit.filter(mine))events.push({at:x.at||"",kind:x.kind||"잔액 변경",pointEffect:x.pointDelta!=null?Number(x.pointDelta):null,detail:[x.cashDelta!=null?"캐시 "+x.cashDelta:null,x.pointDelta!=null?"포인트 "+(Number(x.pointDelta)>0?"+":"")+x.pointDelta+"P":null,x.note].filter(Boolean).join(" · "),source:"서버 변경 이력",data:x});
        events.sort((x,y)=>String(y.at).localeCompare(String(x.at)));
        return Response.json({ok:true,member:{memberNo:member.memberNo,name:member.name,cash:member.cash,point:member.point,balanceUpdatedAt:member.balanceUpdatedAt},events,notice:"과거 잔액 변경 중 서버 이력에 기록되지 않은 건은 행위자와 금액을 복원할 수 없습니다."},{headers:{"Cache-Control":"no-store"}});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/members" && request.method === "GET") {
      const denied=await requireAdmin(); if(denied)return denied;
      try {
        const o = await env.IMAGES.get("system/members.json");
        const members = o ? JSON.parse(await o.text()) : [];
        return Response.json({ok:true,members});
      } catch(e) {
        return Response.json({ok:false,error:e?.message||String(e)},{status:500});
      }
    }

    if(url.pathname==="/api/admin/member-delete"&&request.method==="POST"){
      const denied=await requireAdmin();if(denied)return denied;
      try{const d=await request.json(),memberNo=String(d.memberNo||"");if(!memberNo)return Response.json({ok:false,error:"회원번호가 필요합니다."},{status:400});
        const key="system/members.json",o=await env.IMAGES.get(key),members=o?JSON.parse(await o.text()):[],target=members.find(x=>x.memberNo===memberNo);
        if(!target)return Response.json({ok:false,error:"회원을 찾을 수 없습니다."},{status:404});
        await env.IMAGES.put("system/deleted-members/"+crypto.randomUUID()+".json",JSON.stringify({member:target,deletedAt:new Date().toISOString()}),{httpMetadata:{contentType:"application/json"}});
        await env.IMAGES.put(key,JSON.stringify(members.filter(x=>x.memberNo!==memberNo)),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true});
      }catch(e){return Response.json({ok:false,error:e?.message||"회원 삭제에 실패했습니다."},{status:500})}
    }
    if (url.pathname === "/api/admin/member-expel" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),memberNo=String(d.memberNo||""),key="system/members.json";const o=await env.IMAGES.get(key),members=o?JSON.parse(await o.text()):[],i=members.findIndex(x=>x.memberNo===memberNo);if(i<0)return Response.json({ok:false,error:"회원을 찾을 수 없습니다."},{status:404});members[i].status="expelled";members[i].expelledAt=new Date().toISOString();await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    async function readReservations(){try{const o=await env.IMAGES.get("system/reservations.json");return o?JSON.parse(await o.text()):[]}catch{return []}}
    async function writeReservations(rows){await env.IMAGES.put("system/reservations.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    // A slot is open by default; only explicit administrator closures are exceptions.
    function slotNumber(time){const m=/^([1-5])(?:타임)?$/.exec(String(time||"").trim());return m?Number(m[1]):0}
    async function readOpenSlots(){const co=await env.IMAGES.get("system/closed-visit-slots.json"),closed=co?JSON.parse(await co.text()):{},slots={};for(const [date,blocked] of Object.entries(closed)){if(!Array.isArray(blocked))continue;const shut=new Set(blocked.map(Number));slots[date]=[1,2,3,4,5].filter(n=>!shut.has(n))}return slots}
    async function isOpenVisitSlot(date,time){const n=slotNumber(time);if(!n)return false;const slots=await readOpenSlots();return (slots[date]??[1,2,3,4,5]).includes(n)}
    if(url.pathname==="/api/admin/open-visit-slots"&&request.method==="POST"){const denied=await requireAdmin();if(denied)return denied;try{const slot=await request.json(),id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations");return await env.BOOKING_COORDINATOR.get(id).fetch("https://booking.internal/open-slot",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"setOpenSlot",slot})})}catch(e){return Response.json({ok:false,error:String(e)},{status:500})}}
    if(url.pathname==="/api/open-visit-slots"&&request.method==="GET"){try{return Response.json({ok:true,slots:await readOpenSlots()},{headers:{"Cache-Control":"no-store"}})}catch(e){return Response.json({ok:false,error:"스케줄 조회 실패"},{status:500})}}
    if (url.pathname === "/api/my-mileage-credits" && request.method === "GET") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{const read=async k=>{const o=await env.IMAGES.get(k);return o?JSON.parse(await o.text()):[]};const [payments,audit]=await Promise.all([read("system/payments.json"),read("system/member-audit.json")]);const no=String(member.memberNo||"");const events=[];
        for(const p of payments){if(String(p.memberNo||"")!==no||p.status!=="completed")continue;const value=p.purchaseMileagePoint!=null||p.rewardPoint!=null?Number(p.purchaseMileagePoint||0)+Number(p.rewardPoint||0):null;if(value!=null&&Number.isFinite(value)&&value!==0)events.push({id:"payment-"+p.id,at:p.completedAt||p.paidAt||p.createdAt||"",label:"상품 결제 · 마일리지 충전",delta:value});}
        for(const a of audit){if(String(a.memberNo||"")!==no)continue;const value=Number(a.cashDelta||0)+Number(a.pointDelta||0);if(Number.isFinite(value)&&value!==0)events.push({id:"adjust-"+a.id,at:a.at||"",label:value>0?"관리자 마일리지 지급":"관리자 마일리지 조정",delta:value});}
        events.sort((a,b)=>String(b.at).localeCompare(String(a.at)));return Response.json({ok:true,events},{headers:{"Cache-Control":"no-store"}});
      }catch(e){return Response.json({ok:false,error:"마일리지 내역 조회 실패"},{status:500})}
    }
    if (url.pathname === "/api/reservations" && request.method === "GET") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      const rows=await readReservations();return Response.json({ok:true,reservations:rows.filter(x=>x.memberNo===member.memberNo)});
    }
    if (url.pathname === "/api/reservations/public" && request.method === "GET") {const rows=await readReservations();return Response.json({ok:true,reservations:rows.filter(x=>x.status!=="cancelled").map(x=>({date:x.date,time:x.time,type:x.type,discipline:x.discipline||"",people:x.people,instructorName:x.instructorName||"",status:x.status||"confirmed"}))})}
    if (url.pathname === "/api/admin/reservations" && request.method === "GET") {if(!await adminSessionValid())return Response.json({ok:false,error:"관리자 로그인이 필요합니다."},{status:401});const rows=await readReservations();return Response.json({ok:true,reservations:rows.filter(x=>x.status!=="cancelled")})}
    if (url.pathname === "/api/admin/reservations/delete" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const booking=await request.json(),id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations");return await env.BOOKING_COORDINATOR.get(id).fetch("https://booking.internal/admin-delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"adminDelete",booking})})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if (url.pathname === "/api/admin/reservations/edit" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try{const booking=await request.json(),id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations");return await env.BOOKING_COORDINATOR.get(id).fetch("https://booking.internal/admin-edit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"adminEdit",booking})})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/reservations/add" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try{const booking=await request.json(),id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations");return await env.BOOKING_COORDINATOR.get(id).fetch("https://booking.internal/admin-add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"adminAdd",booking})})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/reservations" && request.method === "POST") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{const booking=await request.json();const id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations");const stub=env.BOOKING_COORDINATOR.get(id);return await stub.fetch("https://booking.internal/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({member,booking,idempotencyKey:String(booking.idempotencyKey||"").slice(0,100)})})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    async function readRequests(){try{const o=await env.IMAGES.get("system/service-requests.json");return o?JSON.parse(await o.text()):[]}catch{return []}}
    async function writeRequests(rows){await env.IMAGES.put("system/service-requests.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    if (url.pathname === "/api/reservations/cancel" && request.method === "POST") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{const d=await request.json(),id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations");return await env.BOOKING_COORDINATOR.get(id).fetch("https://booking.internal/cancel-request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"cancelRequest",reservationId:d.id,memberNo:member.memberNo,memberName:member.name})})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/service-requests" && request.method === "GET") {const denied=await requireAdmin();if(denied)return denied;return Response.json({ok:true,requests:await readRequests()})}
    if (url.pathname === "/api/admin/service-requests/complete" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try{const d=await request.json(),id=env.BOOKING_COORDINATOR.idFromName("submarine-reservations"),stub=env.BOOKING_COORDINATOR.get(id);return await stub.fetch("https://booking.internal/complete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"complete",requestId:d.id})})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/refund-request" && request.method === "POST") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{const d=await request.json(),key="system/refund-requests.json";let rows=[];try{const o=await env.IMAGES.get(key);if(o)rows=JSON.parse(await o.text())}catch{}const req={id:crypto.randomUUID(),memberNo:member.memberNo,name:member.name||"회원",program:String(d.program||"교육 프로그램"),type:"education",status:"requested",submittedAt:new Date().toISOString(),termsAcknowledged:true};rows.push(req);await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});const requests=await readRequests();requests.unshift({id:req.id,kind:"education_refund",status:"requested",memberNo:req.memberNo,name:req.name,program:req.program,submittedAt:req.submittedAt});await writeRequests(requests);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    // Standards-based payload-free Web Push. Service worker displays generic payment notice.
    // Configure VAPID_PRIVATE_KEY as base64url PKCS#8 P-256 key, VAPID_PUBLIC_KEY
    // as base64url uncompressed public point, and VAPID_SUBJECT as mailto: address.
    const kPushBase64url=bytes=>{let binary="";for(const b of bytes)binary+=String.fromCharCode(b);return btoa(binary).split("+").join("-").split("/").join("_").replace(/=+$/,"")};
    const kPushDecode=str=>Uint8Array.from(atob(String(str).replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(String(str).length/4)*4,"=")),c=>c.charCodeAt(0));
    async function sendKPushNotifications(){
      const pub=String(env.VAPID_PUBLIC_KEY||"").trim(),priv=String(env.VAPID_PRIVATE_KEY||"").trim(),subject=String(env.VAPID_SUBJECT||"").trim();
      if(!pub||!priv||!subject)return;
      const key="system/admin-k-push-subscriptions.json",o=await env.IMAGES.get(key);
      if(!o)return;
      const subscriptions=JSON.parse(await o.text());
      if(!Array.isArray(subscriptions)||!subscriptions.length)return;
      const signingKey=await crypto.subtle.importKey("pkcs8",kPushDecode(priv),{name:"ECDSA",namedCurve:"P-256"},false,["sign"]);
      const encoder=new TextEncoder(),header=kPushBase64url(encoder.encode(JSON.stringify({typ:"JWT",alg:"ES256"})));
      const exp=Math.floor(Date.now()/1000)+3600;
      const tokens=new Map();
      const results=await Promise.allSettled(subscriptions.map(async sub=>{
        const endpoint=String(sub.endpoint||""),url=new URL(endpoint);
        if(url.protocol!=="https:")throw Error("invalid push endpoint");
        const aud=url.origin;
        let token=tokens.get(aud);
        if(!token){
          const payload=kPushBase64url(encoder.encode(JSON.stringify({aud,exp,sub:subject})));
          const signingInput=header+"."+payload;
          const signature=new Uint8Array(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},signingKey,encoder.encode(signingInput)));
          token=signingInput+"."+kPushBase64url(signature);tokens.set(aud,token);
        }
        const response=await fetch(endpoint,{method:"POST",headers:{"Authorization":"vapid t="+token+", k="+pub,"TTL":"60","Urgency":"high","Content-Length":"0"}});
        return {endpoint,status:response.status,ok:response.ok,expired:response.status===404||response.status===410};
      }));
      const expired=new Set(results.filter(x=>x.status==="fulfilled"&&x.value.expired).map(x=>x.value.endpoint));
      if(expired.size){
        // Avoid overwriting registrations made while notifications were being sent.
        const current=await env.IMAGES.get(key),rows=current?JSON.parse(await current.text()):[];
        await env.IMAGES.put(key,JSON.stringify(rows.filter(x=>!expired.has(x.endpoint))),{httpMetadata:{contentType:"application/json"}});
      }
      for(const result of results)if(result.status==="rejected")console.error("K-room push failed",String(result.reason));
    }
    async function readPayments(){try{const o=await env.IMAGES.get("system/payments.json");return o?JSON.parse(await o.text()):[]}catch{return []}}
    async function writePayments(rows){await env.IMAGES.put("system/payments.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    if (url.pathname === "/api/payments" && request.method === "POST") {const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});try{const d=await request.json(),amount=Math.max(0,Number(d.amount)||0);if(!d.product||!amount)return Response.json({ok:false,error:"상품과 금액을 확인해 주세요."},{status:400});const quantity=Math.max(1,Math.floor(Number(d.quantity)||1)),unitAmount=Math.max(0,Number(d.unitAmount)||0),products=await readA3Products(),productIndex=products.findIndex(x=>String(x.title||"")===String(d.product||"")),product=products[productIndex],rewardRate=Math.max(0,Number(product?.rate)||0),rewardPoint=Math.round(amount*rewardRate/100),purchaseMileagePoint=productIndex===0?amount:0,rows=await readPayments(),row={id:crypto.randomUUID(),memberNo:member.memberNo,name:member.name||"회원",phone:member.phone||"",product:String(d.product),productIndex,quantity,unitAmount,amount,payerName:String(d.payerName||member.name||"").trim(),method:"bank",rewardRate,rewardPoint,purchaseMileagePoint,status:"pending",createdAt:new Date().toISOString()};rows.unshift(row);await writePayments(rows);if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(sendKPushNotifications().catch(e=>console.error("K-room push delivery failed",String(e))));return Response.json({ok:true,payment:row})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    // K-room push registration: each administrator phone registers independently.
    // VAPID_PUBLIC_KEY is a public browser key; private signing key must remain server-side.
    if (url.pathname === "/api/admin/k-push/public-key" && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      const publicKey=String(env.VAPID_PUBLIC_KEY||"").trim();
      return Response.json({ok:!!publicKey,publicKey,error:publicKey?undefined:"웹 푸시 서버 키가 아직 설정되지 않았습니다."},{status:publicKey?200:503,headers:{"Cache-Control":"no-store"}});
    }
    if (url.pathname === "/api/admin/k-push/subscriptions" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try {
        const d=await request.json(),sub=d.subscription||{},endpoint=String(sub.endpoint||"");
        if(!endpoint.startsWith("https://")||endpoint.length>2048||!sub.keys||!String(sub.keys.p256dh||"")||!String(sub.keys.auth||""))
          return Response.json({ok:false,error:"올바른 푸시 구독 정보가 아닙니다."},{status:400});
        const key="system/admin-k-push-subscriptions.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[];
        const now=new Date().toISOString(),entry={endpoint,keys:{p256dh:String(sub.keys.p256dh),auth:String(sub.keys.auth)},createdAt:now,updatedAt:now};
        const i=rows.findIndex(x=>x.endpoint===endpoint);
        if(i>=0)rows[i]={...rows[i],...entry,createdAt:rows[i].createdAt||now};else rows.push(entry);
        await env.IMAGES.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,registered:true});
      }catch(e){return Response.json({ok:false,error:e?.message||"등록 실패"},{status:500})}
    }
    if (url.pathname === "/api/admin/k-push/test" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      if(!env.VAPID_PUBLIC_KEY||!env.VAPID_PRIVATE_KEY||!env.VAPID_SUBJECT)
        return Response.json({ok:false,error:"서버 푸시 인증키 설정이 필요합니다."},{status:503});
      try {
        const key="system/admin-k-push-subscriptions.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[];
        if(!rows.length)return Response.json({ok:false,error:"등록된 관리자 휴대폰이 없습니다."},{status:409});
        await sendKPushNotifications();
        return Response.json({ok:true,attempted:rows.length,note:"발송 시도 완료. 실제 수신은 휴대폰에서 확인하세요."});
      }catch(e){return Response.json({ok:false,error:"테스트 알림 발송 실패"},{status:500})}
    }
    if (url.pathname === "/api/admin/k-push/subscriptions" && request.method === "DELETE") {
      const denied=await requireAdmin();if(denied)return denied;
      try {
        const d=await request.json(),endpoint=String(d.endpoint||"");
        const key="system/admin-k-push-subscriptions.json",o=await env.IMAGES.get(key),rows=o?JSON.parse(await o.text()):[];
        await env.IMAGES.put(key,JSON.stringify(rows.filter(x=>x.endpoint!==endpoint)),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true});
      }catch(e){return Response.json({ok:false,error:e?.message||"해제 실패"},{status:500})}
    }
    if (url.pathname === "/api/admin/payments" && request.method === "GET") {const denied=await requireAdmin();if(denied)return denied;return Response.json({ok:true,payments:await readPayments()})}
    if (url.pathname === "/api/admin/payments/complete" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=await readPayments(),i=rows.findIndex(x=>x.id===d.id);if(i<0)return Response.json({ok:false,error:"결제내역을 찾을 수 없습니다."},{status:404});if(await skynet13OwnerPromise&&(rows[i].status!=="pending"||rows[i].method!=="bank"))return Response.json({ok:false,error:"대기 중인 현금 신청만 처리할 수 있습니다."},{status:409});if(rows[i].status==="completed")return Response.json({ok:true,payment:rows[i]});const products=await readA3Products(),productIndex=Number.isInteger(rows[i].productIndex)?rows[i].productIndex:products.findIndex(x=>String(x.title||"")===String(rows[i].product||"")),product=products[productIndex],rate=rows[i].rewardRate!=null?Math.max(0,Number(rows[i].rewardRate)||0):Math.max(0,Number(product?.rate)||0),reward=rows[i].rewardPoint!=null?Math.max(0,Number(rows[i].rewardPoint)||0):Math.round(Number(rows[i].amount||0)*rate/100),purchaseMileage=rows[i].purchaseMileagePoint!=null?Math.max(0,Number(rows[i].purchaseMileagePoint)||0):(productIndex===0?Math.max(0,Number(rows[i].amount)||0):0),credited=reward+purchaseMileage,mk="system/members.json";let members=[];const mo=await env.IMAGES.get(mk);if(mo)members=JSON.parse(await mo.text());const mi=members.findIndex(x=>x.memberNo===rows[i].memberNo);if(mi<0)return Response.json({ok:false,error:"결제 회원을 찾을 수 없습니다."},{status:404});members[mi].point=Number(members[mi].point||0)+credited;members[mi].balanceUpdatedAt=new Date().toISOString();rows[i].status="completed";rows[i].productIndex=productIndex;rows[i].rewardRate=rate;rows[i].rewardPoint=reward;rows[i].purchaseMileagePoint=purchaseMileage;rows[i].completedAt=new Date().toISOString();await env.IMAGES.put(mk,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});try{await writePayments(rows)}catch(e){members[mi].point=Math.max(0,Number(members[mi].point||0)-credited);await env.IMAGES.put(mk,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});throw e}return Response.json({ok:true,payment:rows[i],rewardPoint:reward,purchaseMileagePoint:purchaseMileage,creditedPoint:credited,memberPoint:members[mi].point})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if (url.pathname === "/api/admin/payments/delete" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=await readPayments(),i=rows.findIndex(x=>x.id===d.id);if(i<0)return Response.json({ok:false,error:"결제내역을 찾을 수 없습니다."},{status:404});if(await skynet13OwnerPromise&&(rows[i].status!=="pending"||rows[i].method!=="bank"))return Response.json({ok:false,error:"대기 중인 현금 신청만 처리할 수 있습니다."},{status:409});rows.splice(i,1);await writePayments(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    if (url.pathname === "/api/admin/member-balance-adjust" && request.method === "POST") {
      const denied=await requireAdmin(); if(denied)return denied;
      try{const d=await request.json(),memberNo=String(d.memberNo||""),cashDelta=Number(d.cashDelta)||0,pointDelta=Number(d.pointDelta)||0,key="system/members.json";let members=[];const o=await env.IMAGES.get(key);if(o)members=JSON.parse(await o.text());const i=members.findIndex(x=>x.memberNo===memberNo);if(i<0)return Response.json({ok:false,error:"회원을 찾을 수 없습니다."},{status:404});const nc=Number(members[i].cash||0)+cashDelta,np=Number(members[i].point||0)+pointDelta;if(nc<0||np<0)return Response.json({ok:false,error:"잔액이 부족합니다."},{status:400});members[i].cash=nc;members[i].point=np;members[i].balanceUpdatedAt=new Date().toISOString();await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});try{const auditKey="system/member-audit.json",ao=await env.IMAGES.get(auditKey),audit=ao?JSON.parse(await ao.text()):[];audit.push({id:crypto.randomUUID(),memberNo,at:members[i].balanceUpdatedAt,kind:"관리자 잔액 조정",cashDelta:cashDelta,pointDelta:pointDelta,note:"관리자 지급·조정"});await env.IMAGES.put(auditKey,JSON.stringify(audit),{httpMetadata:{contentType:"application/json"}})}catch(e){console.error("member audit write failed",e)}return Response.json({ok:true,member:members[i]})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    if (url.pathname === "/api/admin/member-balance" && request.method === "POST") {
      const denied=await requireAdmin(); if(denied)return denied;
      try{const d=await request.json(),memberNo=String(d.memberNo||""),cash=Number(d.cash??0),point=Number(d.point??0),key="system/members.json";let members=[];const o=await env.IMAGES.get(key);if(o)members=JSON.parse(await o.text());const i=members.findIndex(x=>x.memberNo===memberNo);if(i<0)return Response.json({ok:false,error:"회원을 찾을 수 없습니다."},{status:404});if(!Number.isSafeInteger(cash)||!Number.isSafeInteger(point)||(!cash&&!point))return Response.json({ok:false,error:"변경 금액은 0이 아닌 정수로 입력하세요."},{status:400});const nextCash=Number(members[i].cash||0)+cash,nextPoint=Number(members[i].point||0)+point;if(!Number.isSafeInteger(nextCash)||!Number.isSafeInteger(nextPoint)||nextCash<0||nextPoint<0)return Response.json({ok:false,error:"잔액이 부족하거나 변경 금액이 올바르지 않습니다."},{status:400});members[i].cash=nextCash;members[i].point=nextPoint;members[i].balanceUpdatedAt=new Date().toISOString();await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});try{const auditKey="system/member-audit.json",ao=await env.IMAGES.get(auditKey),audit=ao?JSON.parse(await ao.text()):[];audit.push({id:crypto.randomUUID(),memberNo,at:members[i].balanceUpdatedAt,kind:"관리자 잔액 조정",cashDelta:cash,pointDelta:point,note:"관리자 지급·조정"});await env.IMAGES.put(auditKey,JSON.stringify(audit),{httpMetadata:{contentType:"application/json"}})}catch(e){console.error("member audit write failed",e)}return Response.json({ok:true,member:members[i]})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    if (url.pathname === "/api/member/withdraw" && request.method === "POST") {
      try {
        const member=await sessionMember();
        if(!member) return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
        const key="system/members.json"; let members=[];
        try{const o=await env.IMAGES.get(key);if(o)members=JSON.parse(await o.text())}catch{}
        const normalizePhone=v=>String(v||"").replace(/[^0-9]/g,"");
        const target=members.find(x=>(member.memberNo&&x.memberNo===member.memberNo)||((x.provider===member.provider||(x.providers||[]).includes(member.provider))&&x.id===member.id)||(member.phone&&normalizePhone(x.phone)===normalizePhone(member.phone)));
        if(!target)return Response.json({ok:false,error:"탈퇴할 회원 정보를 찾을 수 없습니다. 다시 로그인해 주세요."},{status:404});
        members=members.filter(x=>x!==target);
        await env.IMAGES.put(key,JSON.stringify(members),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true},{headers:{"Set-Cookie":"submarine_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0"}});
      } catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    async function educationBookingMatches(row){if(row.waiverCode==="D-3")return true;const reservations=await readReservations();return reservations.some(x=>x.status!=="cancelled"&&x.date===row.lessonDate&&slotNumber(x.time)===Number(row.lessonTime)&&Number(x.people)>0&&((row.waiverCode==="D-2"||row.useType==="강습")?(x.type==="강습"&&String(x.instructorName||"").trim()===String(row.instructorName||"").trim()):true))}
    async function readWaiverCutoffHour(){const o=await env.IMAGES.get("system/waiver-settings.json"),cfg=o?JSON.parse(await o.text()):{},raw=String(cfg.bookingCutoffHour??env.WAIVER_BOOKING_CUTOFF_HOUR??"").trim();return /^(?:[01]?\d|2[0-3])$/.test(raw)?Number(raw):23}
    async function readWaivers() {
      // Reading waivers must never delete submitted legal records.
      const o = await env.IMAGES.get("system/waivers.json");
      if (!o) return [];
      const rows = JSON.parse(await o.text());
      if (!Array.isArray(rows)) throw new Error("약정서 저장 데이터 형식 오류");
      return rows;
    }
    async function writeWaivers(rows) {
      await env.IMAGES.put("system/waivers.json", JSON.stringify(rows), {httpMetadata:{contentType:"application/json"}});
    }
    async function sessionMember() {
      try {
        const cookie=request.headers.get("Cookie")||"", raw=(cookie.match(/(?:^|;\s*)submarine_session=([^;]+)/)||[])[1];
        if(!raw) return null;
        const [payload,sig]=raw.split(".");
        if(!payload||!sig) return null;
        const sessionKey=String(env.NAVER_CLIENT_SECRET||env.KAKAO_REST_API_KEY||"");
        const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(sessionKey),{name:"HMAC",hash:"SHA-256"},false,["verify"]);
        const pad=sig.replaceAll("-","+").replaceAll("_","/")+"=".repeat((4-sig.length%4)%4);
        const bytes=Uint8Array.from(atob(pad),c=>c.charCodeAt(0));
        if(!await crypto.subtle.verify("HMAC",key,bytes,new TextEncoder().encode(payload))) return null;
        const pp=payload.replaceAll("-","+").replaceAll("_","/")+"=".repeat((4-payload.length%4)%4);
        return JSON.parse(decodeURIComponent(escape(atob(pp))));
      } catch { return null; }
    }
    if (url.pathname === "/api/admin/instructor-agreements" && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      const listed=await env.IMAGES.list({prefix:"system/instructor-agreements/"});
      const rows=[];for(const item of listed.objects){const o=await env.IMAGES.get(item.key);if(!o)continue;try{const x=JSON.parse(await o.text());delete x.signature;rows.push(x)}catch{}}
      rows.sort((a,b)=>String(b.submittedAt).localeCompare(String(a.submittedAt)));
      return Response.json({ok:true,agreements:rows});
    }
    if (url.pathname.startsWith("/api/admin/instructor-agreements/") && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      const tail=url.pathname.slice("/api/admin/instructor-agreements/".length);
      const [id,kind,indexText]=tail.split("/");
      if(!/^[0-9a-f-]{36}$/.test(id))return Response.json({ok:false,error:"잘못된 접수번호"},{status:400});
      const o=await env.IMAGES.get("system/instructor-agreements/"+id+".json");
      if(!o)return Response.json({ok:false,error:"약정서 없음"},{status:404});
      const row=JSON.parse(await o.text());
      if(kind==="file"){const n=Number(indexText),file=row.attachments?.[n];if(!Number.isInteger(n)||!file)return Response.json({ok:false,error:"첨부파일 없음"},{status:404});const f=await env.IMAGES.get(file.key);if(!f)return Response.json({ok:false,error:"파일 없음"},{status:404});return new Response(f.body,{headers:{"Content-Type":file.type,"Content-Disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(file.name),"Cache-Control":"no-store"}})}
      return Response.json({ok:true,agreement:row});
    }
    if(url.pathname==="/api/admin/sm-instructor-agreements"&&request.method==="GET"){
      const denied=await requireAdmin();if(denied)return denied;
      const listed=await env.IMAGES.list({prefix:"system/sm-instructor-agreements/"}),rows=[];
      for(const item of listed.objects){const o=await env.IMAGES.get(item.key);if(!o)continue;try{const x=JSON.parse(await o.text());delete x.signature;rows.push(x)}catch{}}
      rows.sort((a,b)=>String(b.submittedAt).localeCompare(String(a.submittedAt)));
      return Response.json({ok:true,agreements:rows});
    }
    if(url.pathname.startsWith("/api/admin/sm-instructor-agreements/")&&request.method==="GET"){
      const denied=await requireAdmin();if(denied)return denied;
      const id=url.pathname.split("/").pop();if(!/^[0-9a-f-]{36}$/.test(id))return Response.json({ok:false,error:"잘못된 접수번호"},{status:400});
      const o=await env.IMAGES.get("system/sm-instructor-agreements/"+id+".json");if(!o)return Response.json({ok:false,error:"약정서 없음"},{status:404});
      return Response.json({ok:true,agreement:JSON.parse(await o.text())});
    }
    if(url.pathname==="/api/sm-instructor-agreement"&&request.method==="POST"){
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{
        const o=await env.IMAGES.get("system/instructors.json"),rows=o?JSON.parse(await o.text()):[];
        if(!member.memberNo||!rows.some(x=>String(x.memberNo||"").trim()===String(member.memberNo).trim()))return Response.json({ok:false,error:"F방에 등록된 강사회원만 제출할 수 있습니다."},{status:403});
        const d=await request.json();const signature=String(d.signature||"");
        if(d.agreed!==true||!signature.startsWith("data:image/png;base64,")||signature.length>500000)return Response.json({ok:false,error:"약정 동의 및 서명을 확인해 주세요."},{status:400});
        const priorList=await env.IMAGES.list({prefix:"system/sm-instructor-agreements/",limit:1000});
        for(const item of priorList.objects){
          if(!item.key.endsWith(".json"))continue;
          const priorObj=await env.IMAGES.get(item.key);if(!priorObj)continue;
          const prior=JSON.parse(await priorObj.text());
          if(String(prior.memberId||"")===String(member.id)||String(prior.memberNo||"")===String(member.memberNo)){
            return Response.json({ok:true,id:prior.id,alreadySubmitted:true});
          }
        }
        const id=crypto.randomUUID(),record={id,memberId:member.id,memberNo:member.memberNo,name:member.name||"",version:"sm-instructor-2026-10-10",clauses:d.clauses,agreed:true,signature,submittedAt:new Date().toISOString()};
        if(!Array.isArray(record.clauses)||record.clauses.length!==10)return Response.json({ok:false,error:"약정서 내용이 올바르지 않습니다."},{status:400});
        await env.IMAGES.put("system/sm-instructor-agreements/"+id+".json",JSON.stringify(record),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,id});
      }catch(e){return Response.json({ok:false,error:"약정서 저장에 실패했습니다."},{status:500})}
    }
    if (url.pathname === "/api/admin/sm-instructor-applications/status" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const d=await request.json(),id=String(d.id||""),status=String(d.status||"");
        if(!/^[0-9a-f-]{36}$/.test(id)||!["approved","rejected"].includes(status))return Response.json({ok:false,error:"잘못된 승인 요청"},{status:400});
        const key="system/sm-instructor-applications/"+id+".json",obj=await env.IMAGES.get(key);
        if(!obj)return Response.json({ok:false,error:"지원서를 찾을 수 없습니다."},{status:404});
        const row=JSON.parse(await obj.text());
        // F instructor accounting is the sole authoritative registration source.
        // Approval must preserve existing instructor IDs and settlement references.
        if(status==="approved"){
          const memberNo=String(row.memberNo||"").trim();
          if(!memberNo)return Response.json({ok:false,error:"회원번호가 없어 F 강사등록에 연결할 수 없습니다."},{status:400});
          const instructorKey="system/instructors.json";
          const existing=await env.IMAGES.get(instructorKey),instructors=existing?JSON.parse(await existing.text()):[];
          if(!Array.isArray(instructors))return Response.json({ok:false,error:"F 강사 데이터 형식 오류"},{status:500});
          const current=instructors.find(x=>String(x.memberNo||"").trim()===memberNo);
          if(!current){
            const ids=new Set(instructors.map(x=>String(x.id)));
            let newId=Date.now();while(ids.has(String(newId)))newId++;
            instructors.push({id:newId,memberNo,name:String(row.name||"").trim()||"회원",voucher:40000,experience:20000,lesson:30000,skillup:5000,success:30000,level3:60000,license:0});
            await env.IMAGES.put(instructorKey,JSON.stringify(instructors),{httpMetadata:{contentType:"application/json"}});
          }
        }
        row.status=status;row.reviewedAt=new Date().toISOString();
        await env.IMAGES.put(key,JSON.stringify(row),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,status});
      }catch(e){return Response.json({ok:false,error:"승인 상태 저장 실패"},{status:500})}
    }
    if (url.pathname === "/api/admin/sm-instructor-applications" && request.method === "GET") {
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const rows=[];let cursor;
        do{
          const batch=await env.IMAGES.list({prefix:"system/sm-instructor-applications/",cursor,limit:1000});
          for(const item of batch.objects){
            if(!item.key.endsWith(".json"))continue;
            const obj=await env.IMAGES.get(item.key);
            if(!obj)continue;
            try{rows.push(JSON.parse(await obj.text()))}catch{}
          }
          cursor=batch.truncated?batch.cursor:null;
        }while(cursor);
        rows.sort((a,b)=>String(b.submittedAt||"").localeCompare(String(a.submittedAt||"")));
        return Response.json({ok:true,applications:rows},{headers:{"Cache-Control":"no-store"}});
      }catch(e){return Response.json({ok:false,error:"SM 강사 지원서 조회 실패"},{status:500})}
    }
    if (url.pathname === "/api/instructor-onboarding-status" && request.method === "GET") {
      const member=await sessionMember();
      if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{
        const latest=async(prefix)=>{
          let cursor,found=null;
          do{
            const batch=await env.IMAGES.list({prefix,cursor,limit:1000});
            for(const item of batch.objects){
              if(!item.key.endsWith(".json"))continue;
              const obj=await env.IMAGES.get(item.key);
              if(!obj)continue;
              const row=JSON.parse(await obj.text());
              if(String(row.memberId||"")!==String(member.id))continue;
              if(!found||String(row.submittedAt||"")>String(found.submittedAt||""))found=row;
            }
            cursor=batch.truncated?batch.cursor:null;
          }while(cursor);
          return found;
        };
        const agreement=await latest("system/instructor-agreements/");
        const smAgreement=await latest("system/sm-instructor-agreements/");
        const application=await latest("system/sm-instructor-applications/");
        return Response.json({ok:true,agreement:agreement?{id:agreement.id,submittedAt:agreement.submittedAt}:null,application:application?{id:application.id,status:application.status,submittedAt:application.submittedAt}:null,smAgreement:smAgreement?{id:smAgreement.id,submittedAt:smAgreement.submittedAt}:null},{headers:{"Cache-Control":"no-store"}});
      }catch(e){return Response.json({ok:false,error:"강사 신청 상태 조회에 실패했습니다."},{status:500})}
    }
    if (url.pathname === "/api/sm-instructor-applications" && request.method === "POST") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{const d=await request.json(),id=String(d.agreementId||"");
        if(!/^[0-9a-f-]{36}$/.test(id))return Response.json({ok:false,error:"강사 이용 약정서를 먼저 제출해 주세요."},{status:400});
        const o=await env.IMAGES.get("system/instructor-agreements/"+id+".json");if(!o)return Response.json({ok:false,error:"강사 약정서 접수 내역이 없습니다."},{status:404});
        const agreement=JSON.parse(await o.text());if(String(agreement.memberId)!==String(member.id))return Response.json({ok:false,error:"본인의 약정서만 사용할 수 있습니다."},{status:403});
        const fields=["experience","strengths","motivation"];if(fields.some(k=>!String(d[k]||"").trim()||String(d[k]).length>3000))return Response.json({ok:false,error:"자기소개 항목을 모두 작성해 주세요(각 3000자 이내). "},{status:400});
        const row={id:crypto.randomUUID(),agreementId:id,memberId:member.id,memberNo:member.memberNo||"",name:agreement.name,experience:String(d.experience).trim(),strengths:String(d.strengths).trim(),motivation:String(d.motivation).trim(),status:"pending",submittedAt:new Date().toISOString()};
        await env.IMAGES.put("system/sm-instructor-applications/"+row.id+".json",JSON.stringify(row),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,id:row.id});
      }catch(e){return Response.json({ok:false,error:"신청 저장에 실패했습니다."},{status:500})}
    }
    if (url.pathname === "/api/instructor-agreement" && request.method === "POST") {
      try {
        const member=await sessionMember();
        if(!member)return Response.json({ok:false,error:"로그인 후 제출할 수 있습니다."},{status:401});
        const form=await request.formData();
        const get=k=>String(form.get(k)||"").trim();
        const name=get("name"),phone=get("phone"),address=get("address"),organization=get("organization"),instructorNo=get("instructorNo"),birthDate=get("birthDate"),signature=get("signature");
        if(!name||!phone||!address||!/^[0-9]{6}-[1-4]$/.test(get("identity7"))||!signature.startsWith("data:image/png;base64,"))return Response.json({ok:false,error:"필수 입력사항과 서명을 확인해 주세요."},{status:400});
        if(signature.length>500000)return Response.json({ok:false,error:"서명 이미지가 너무 큽니다."},{status:413});
        const insurance=form.get("insurance");if(!insurance||typeof insurance==="string"||!insurance.size)return Response.json({ok:false,error:"책임보험 가입증명서를 첨부해 주세요."},{status:400});const files=[...form.getAll("attachments"),insurance];if(!files.some(f=>f&&typeof f!=="string"&&f.size))return Response.json({ok:false,error:"강사 자격증 및 책임보험 가입증명서를 첨부해 주세요."},{status:400});if(files.length>5)return Response.json({ok:false,error:"첨부파일은 최대 5개입니다."},{status:400});
        const id=crypto.randomUUID(),attachments=[];
        for(const file of files){
          if(!file||typeof file==="string"||!file.size)continue;
          if(file.size>5*1024*1024)return Response.json({ok:false,error:"첨부파일은 개당 5MB 이하로 등록해 주세요."},{status:413});
          if(!["image/jpeg","image/png"].includes(file.type))return Response.json({ok:false,error:"첨부파일은 JPG, PNG만 가능합니다."},{status:415});
          const ext={"image/jpeg":"jpg","image/png":"png"}[file.type];
          const key="instructor-agreements/"+id+"/"+crypto.randomUUID()+"."+ext;
          await env.IMAGES.put(key,await file.arrayBuffer(),{httpMetadata:{contentType:file.type}});
          attachments.push({name:String(file.name||"").slice(0,150),key,type:file.type,size:file.size});
        }
        const row={id,name:name.slice(0,100),phone:phone.slice(0,50),address:address.slice(0,300),birthDate:birthDate.slice(0,20),identity7:get("identity7").slice(0,8),organization:organization.slice(0,150),instructorNo:instructorNo.slice(0,100),attachments,signature,agreementVersion:"2026-10-10",memberNo:member.memberNo||"",memberId:member.id||"",submittedAt:new Date().toISOString()};
        await env.IMAGES.put("system/instructor-agreements/"+id+".json",JSON.stringify(row),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true,id});
      }catch(e){return Response.json({ok:false,error:"약정서 저장에 실패했습니다."},{status:500})}
    }
    if(url.pathname==="/api/admin/waiver-cutoff"&&request.method==="GET"){const denied=await requireAdmin();if(denied)return denied;return Response.json({ok:true,hour:await readWaiverCutoffHour()})}
    if(url.pathname==="/api/admin/waiver-cutoff"&&request.method==="POST"){const denied=await requireAdmin();if(denied)return denied;const d=await request.json(),hour=Number(d.hour);if(!Number.isInteger(hour)||hour<0||hour>23)return Response.json({ok:false,error:"0~23시를 입력해 주세요."},{status:400});await env.IMAGES.put("system/waiver-settings.json",JSON.stringify({bookingCutoffHour:hour}),{httpMetadata:{contentType:"application/json"}});return Response.json({ok:true,hour})}
    if (url.pathname === "/api/waivers" && request.method === "POST") {
      try {
        const member=await sessionMember();
        if(!member) return Response.json({ok:false,error:"로그인 후 약정서를 제출할 수 있습니다."},{status:401});
        const data=await request.json();
        
        if(!["D-1","D-2","D-3"].includes(data.waiverCode)||!/^\d{4}-\d{2}-\d{2}$/.test(String(data.lessonDate||""))||(data.waiverCode!=="D-3"&&!/^[1-5](?:타임)?$/.test(String(data.lessonTime||"")))||!data.signatureData) return Response.json({ok:false,error:"약정서 제출정보가 부족합니다."},{status:400});
        const selected=new Date(String(data.lessonDate)+"T00:00:00+09:00"),today=new Date(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())+"T00:00:00+09:00");if(!Number.isFinite(selected.getTime()))return Response.json({ok:false,error:"올바른 날짜를 입력해 주세요."},{status:400});if(selected<today)return Response.json({ok:false,error:"지난 날짜에는 약정서를 제출할 수 없습니다."},{status:400});
        if(data.waiverCode!=="D-3"&&!["프리다이빙","스쿠버다이빙","머메이드"].includes(String(data.discipline||"")))return Response.json({ok:false,error:"이용 종목을 선택해 주세요."},{status:400});
        const storedMembersObj=await env.IMAGES.get("system/members.json"),storedMembers=storedMembersObj?JSON.parse(await storedMembersObj.text()):[];
        const storedMember=storedMembers.find(x=>(String(x.provider||"")===String(member.provider||"")&&String(x.id||"")===String(member.id||""))||(member.memberNo&&String(x.memberNo||"")===String(member.memberNo)))||{};
        const certs=Array.isArray(storedMember.licenses)?storedMember.licenses:[];
        const discipline=String(data.discipline||"");
        const licenseMatches=matchingWaiverLicenses(certs,discipline);
        if(data.waiverCode==="D-1"&&String(data.useType||"펀다이빙")!=="강습"&&!licenseMatches.length)return Response.json({ok:false,error:"펀다이빙 약정서는 마이페이지에서 해당 종목 자격증 이미지를 등록한 회원만 제출할 수 있습니다."},{status:403});
        const rows=await readWaivers(), now=new Date().toISOString();if(data.waiverCode==="D-2"||(data.waiverCode==="D-1"&&String(data.useType||"")==="강습")){const io=await env.IMAGES.get("system/instructors.json"),registered=io?JSON.parse(await io.text()):[];if(!registered.some(x=>String(x.name||"").trim()===String(data.instructorName||"").trim()))return Response.json({ok:false,error:"등록된 강사를 선택해 주세요."},{status:400});}
        const row={id:crypto.randomUUID(),waiverCode:data.waiverCode,useType:String(data.useType||""),lessonDate:String(data.lessonDate),lessonTime:data.waiverCode==="D-3"?"":String(data.lessonTime).charAt(0),discipline:data.waiverCode==="D-3"?"":discipline,licenseImages:data.waiverCode!=="D-3"?licenseMatches.map(x=>({type:String(x.type||""),level:String(x.level||""),imageUrl:String(x.imageUrl||"")})):[],educationLevel:data.waiverCode==="D-2"?String(data.educationLevel||""):"",instructorName:(data.waiverCode==="D-2"||String(data.useType||"")==="강습")?String(data.instructorName||"").trim().slice(0,100):"",memberNo:member.memberNo||"",memberName:member.name||"회원",provider:member.provider||"",memberId:member.id||"",agreementHtml:String(data.agreementHtml||"").slice(0,200000),signatureData:String(data.signatureData||"").slice(0,500000),submittedAt:now,hold:false};
        const duplicate=rows.find(x=>x.waiverCode===row.waiverCode&&x.lessonDate===row.lessonDate&&String(x.lessonTime||"")===String(row.lessonTime||"")&&((row.memberNo&&x.memberNo&&String(x.memberNo)===String(row.memberNo))||(row.memberId&&x.memberId&&row.provider&&x.provider&&String(x.memberId)===String(row.memberId)&&String(x.provider)===String(row.provider))));
        if(duplicate){const bookingMatched=await educationBookingMatches(duplicate),hour=await readWaiverCutoffHour();return Response.json({ok:true,id:duplicate.id,waiverCode:duplicate.waiverCode,existingInstructorName:String(duplicate.instructorName||""),existingEducationLevel:String(duplicate.educationLevel||""),alreadySubmitted:true,bookingMatched,bookingDeadlineHour:hour});}
        rows.push(row); await writeWaivers(rows);
        const bookingMatched=await educationBookingMatches(row);
        const bookingDeadlineHour=await readWaiverCutoffHour();return Response.json({ok:true,id:row.id,bookingMatched,bookingDeadlineHour});
      } catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/instructor-waivers" && request.method === "GET") {
      const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});
      try{
        const io=await env.IMAGES.get("system/instructors.json"),instructors=io?JSON.parse(await io.text()):[],no=String(member.memberNo||""),inst=instructors.find(x=>String(x.memberNo||"")===no);
        if(!inst)return Response.json({ok:true,isInstructor:false,waivers:[]});
        const name=String(inst.name||"").trim(),rows=await readWaivers();
        const waivers=rows.filter(x=>x.waiverCode==="D-2"&&((x.instructorMemberNo&&String(x.instructorMemberNo)===no)||(!x.instructorMemberNo&&name&&String(x.instructorName||"").trim()===name))).sort((a,b)=>String(b.lessonDate||"").localeCompare(String(a.lessonDate||"")));
        return Response.json({ok:true,isInstructor:true,waivers});
      }catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/waivers" && request.method === "GET") {
      const denied=await requireAdmin(); if(denied)return denied;
      try { return Response.json({ok:true,waivers:await readWaivers()}); }
      catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }
    if (url.pathname === "/api/admin/waivers/delete" && request.method === "POST") {
      const denied=await requireAdmin();if(denied)return denied;
      try{
        const d=await request.json(),id=String(d.id||"");
        if(!/^[0-9a-f-]{36}$/.test(id))return Response.json({ok:false,error:"잘못된 약정서 번호"},{status:400});
        const rows=await readWaivers(),target=rows.find(x=>x.id===id);
        if(!target)return Response.json({ok:false,error:"약정서를 찾을 수 없습니다."},{status:404});
        if(target.hold)return Response.json({ok:false,error:"사고·분쟁 보존중인 약정서는 삭제할 수 없습니다."},{status:409});
        await writeWaivers(rows.filter(x=>x.id!==id));
        return Response.json({ok:true});
      }catch(e){return Response.json({ok:false,error:"약정서 삭제 실패"},{status:500})}
    }
    if (url.pathname === "/api/admin/waivers/hold" && request.method === "POST") {
      const denied=await requireAdmin(); if(denied)return denied;
      try {
        const data=await request.json(), rows=await readWaivers(), x=rows.find(v=>v.id===data.id);
        if(!x) return Response.json({ok:false,error:"약정서를 찾을 수 없습니다."},{status:404});
        x.hold=!!data.hold; x.holdUpdatedAt=new Date().toISOString(); await writeWaivers(rows);
        return Response.json({ok:true,hold:x.hold});
      } catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}
    }

    async function readA3Products(){try{const o=await env.IMAGES.get("system/a3-products.json");let rows=o?JSON.parse(await o.text()):[];return Array.isArray(rows)?rows.slice(0,20):[]}catch{return []}}
    async function writeA3Products(rows){await env.IMAGES.put("system/a3-products.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    if (url.pathname === "/api/a3-products" && request.method === "GET") {const rows=(await readA3Products()).filter(x=>x.published!==false&&x.title);return Response.json({ok:true,products:rows})}
    if (url.pathname === "/api/admin/a3-products" && request.method === "GET") {const denied=await requireAdmin();if(denied)return denied;return Response.json({ok:true,products:await readA3Products()})}
    if (url.pathname === "/api/admin/a3-products" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=Array.isArray(d.products)?d.products:[];const clean=rows.slice(0,20).map(x=>({category:String(x.category||""),title:String(x.title||""),price:String(x.price||""),rate:Number(x.rate)||0,desc:String(x.desc||""),tag:String(x.tag||""),detail:String(x.detail||""),options:String(x.options||""),extras:String(x.extras||""),published:x.published!==false,image:String(x.image||"")}));await writeA3Products(clean);return Response.json({ok:true,products:clean})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    async function readEducationPosts(){try{const o=await env.IMAGES.get("system/education-posts.json");if(!o)return [];const rows=JSON.parse(await o.text());const clean=rows.filter(x=>String(x.title||"").trim()!=="한 줄, 상위 카테고리");if(clean.length!==rows.length)await env.IMAGES.put("system/education-posts.json",JSON.stringify(clean),{httpMetadata:{contentType:"application/json"}});return clean}catch{return []}}
    async function writeEducationPosts(rows){await env.IMAGES.put("system/education-posts.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    if (url.pathname === "/api/education-posts" && request.method === "GET") {const rows=(await readEducationPosts()).filter(x=>x.published!==false);return Response.json({ok:true,posts:rows})}
    if (url.pathname === "/api/admin/education-posts" && request.method === "GET") {const denied=await requireAdmin();if(denied)return denied;return Response.json({ok:true,posts:await readEducationPosts()})}
    if (url.pathname === "/api/admin/education-posts" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=await readEducationPosts(),id=String(d.id||crypto.randomUUID()),i=rows.findIndex(x=>String(x.id)===id),old=i>=0?rows[i]:{},post={...old,id,category:String(d.category||""),title:String(d.title||""),bodyHtml:String(d.bodyHtml||""),image:String(d.image||""),tags:Array.isArray(d.tags)?d.tags.map(String):[],published:d.published!==false,createdAt:old.createdAt||new Date().toISOString(),updatedAt:new Date().toISOString()};if(i>=0)rows[i]=post;else rows.push(post);await writeEducationPosts(rows);return Response.json({ok:true,post})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if (url.pathname === "/api/admin/education-posts/delete" && request.method === "POST") {const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=(await readEducationPosts()).filter(x=>String(x.id)!==String(d.id));await writeEducationPosts(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    // License uploads are needed before signup as well as by signed-in members.
    // Keep the generic image-upload endpoint admin-only.
    if (url.pathname === "/api/member/license-image" && request.method === "POST") {
      try {
        const form=await request.formData(),file=form.get("file");
        if(!file||typeof file==="string")return Response.json({ok:false,error:"이미지 파일이 없습니다."},{status:400});
        if(file.size>3145728)return Response.json({ok:false,error:"파일당 최대 3MB까지 업로드할 수 있습니다."},{status:413});
        const extMap={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif"};
        if(!Object.prototype.hasOwnProperty.call(extMap,file.type))return Response.json({ok:false,error:"JPG, PNG, WEBP, GIF 이미지만 업로드할 수 있습니다."},{status:415});
        const key="member-licenses/"+new Date().toISOString().slice(0,10)+"/"+crypto.randomUUID()+"."+extMap[file.type];
        await env.IMAGES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
        return Response.json({ok:true,url:"https://pub-8216b63561af42ecb148b7864ed54e6b.r2.dev/"+key});
      }catch(e){return Response.json({ok:false,error:"자격증 이미지 업로드 실패: "+(e?.message||String(e))},{status:500})}
    }

    if (url.pathname === "/api/upload-image" && request.method === "POST") {
      const denied=await requireAdmin(); if(denied)return denied;
      try {
        const form = await request.formData();
        const file = form.get("file");
        if (!file || typeof file === "string") {
          return Response.json({ ok: false, error: "이미지 파일이 없습니다." }, { status: 400 });
        }
        if (file.size > 3145728) {
          return Response.json({ ok: false, error: "파일당 최대 3MB까지 업로드할 수 있습니다." }, { status: 413 });
        }
        if (!file.type || !file.type.startsWith("image/")) {
          return Response.json({ ok: false, error: "이미지 파일만 업로드할 수 있습니다." }, { status: 415 });
        }
        const extMap = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
        const ext = extMap[file.type] || "img";
        const key = "uploads/" + new Date().toISOString().slice(0,10) + "/" + crypto.randomUUID() + "." + ext;
        await env.IMAGES.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
        return Response.json({ ok: true, url: "https://pub-8216b63561af42ecb148b7864ed54e6b.r2.dev/" + key });
      } catch (e) {
        return Response.json({ ok: false, error: "R2 업로드 실패: " + (e?.message || String(e)) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/admin-password" && request.method === "POST") {
      const denied=await requireAdmin(); if(denied)return denied;
      try{
        const data=await request.json(),password=String(data.password||"");
        if(password.length<8)return Response.json({ok:false,error:"비밀번호는 8자 이상 입력해 주세요."},{status:400});
        const salt=crypto.randomUUID(),passwordHash=await hashPassword(password,salt);
        await env.IMAGES.put("system/admin-auth.json",JSON.stringify({salt,passwordHash,authVersion:crypto.randomUUID()}),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true});
      }catch(e){return Response.json({ok:false,error:"비밀번호 변경에 실패했습니다."},{status:500})}
    }

    if (url.pathname === "/api/admin-login" && request.method === "POST") {
      try {
        const data=await request.json();let cfg=await adminConfig();
        if(!cfg){
          if(String(data.id||"")!=="submarine"||String(data.password||"").length<8)return Response.json({ok:false},{status:401});
          const salt=crypto.randomUUID(),passwordHash=await hashPassword(String(data.password||""),salt);
          cfg={salt,passwordHash};
          await env.IMAGES.put("system/admin-auth.json",JSON.stringify(cfg),{httpMetadata:{contentType:"application/json"}});
        }
        const valid=String(data.id||"")==="submarine" && await hashPassword(String(data.password||""),cfg.salt)===cfg.passwordHash;
        if(!valid)return Response.json({ok:false,error:"관리자 ID 또는 비밀번호가 서버에 등록된 정보와 일치하지 않습니다. (로그인 인증 401)"},{status:401});
        const token=crypto.randomUUID()+crypto.randomUUID().replaceAll("-","");
        await env.IMAGES.put("system/admin-sessions/"+token+".json",JSON.stringify({createdAt:new Date().toISOString(),authVersion:cfg.authVersion||"legacy"}),{httpMetadata:{contentType:"application/json"}});
        return Response.json({ok:true},{headers:{"Set-Cookie":"submarine_admin="+token+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=315360000"}});
      } catch { return Response.json({ok:false},{status:400}); }
    }
    async function readIndependentPosts(){let rows=[];try{const o=await env.IMAGES.get("system/independent-posts.json");if(o)rows=JSON.parse(await o.text())}catch{}return Array.isArray(rows)?rows:[]}
    async function writeIndependentPosts(rows){await env.IMAGES.put("system/independent-posts.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    async function readTourPosts(){let rows=[];try{const o=await env.IMAGES.get("system/tour-posts.json");if(o)rows=JSON.parse(await o.text())}catch{}return Array.isArray(rows)?rows:[]}
    async function writeTourPosts(rows){await env.IMAGES.put("system/tour-posts.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    async function readCommunityReports(){let rows=[];try{const o=await env.IMAGES.get("system/community-reports.json");if(o)rows=JSON.parse(await o.text())}catch{}return Array.isArray(rows)?rows:[]}
    async function writeCommunityReports(rows){await env.IMAGES.put("system/community-reports.json",JSON.stringify(rows.slice(0,2000)),{httpMetadata:{contentType:"application/json"}})}
    async function readCommunityBlocks(){let rows={};try{const o=await env.IMAGES.get("system/community-blocks.json");if(o)rows=JSON.parse(await o.text())}catch{}return rows&&typeof rows==="object"&&!Array.isArray(rows)?rows:{}}
    async function writeCommunityBlocks(rows){await env.IMAGES.put("system/community-blocks.json",JSON.stringify(rows),{httpMetadata:{contentType:"application/json"}})}
    function communityMemberKey(m){return String(m?.memberNo||m?.id||"")}
    function communityTextAllowed(...values){const t=values.map(v=>String(v||"").toLowerCase().replace(/\s+/g,"")).join(" ");const banned=["포르노","야동","강간","성폭행","살인예고","테러예고","마약판매","필로폰판매","대마판매","porn","rape","terrorattack","methforsale"];return !banned.some(x=>t.includes(x))}
    async function communityViewer(){const member=await sessionMember(),key=communityMemberKey(member),all=await readCommunityBlocks();return {member,key,blocked:new Set(Array.isArray(all[key])?all[key].map(String):[])}}
    function publicIndependentPost(p,key,blocked){const own=!!key&&String(p.authorKey||"")===key,joined=!!key&&(p.participants||[]).some(x=>String(x.key||"")===key),q={...p,viewerOwn:own,viewerJoined:joined};delete q.authorKey;q.participants=own?(p.participants||[]).filter(x=>!blocked.has(String(x.key||""))).map(x=>({name:x.name||"회원"})):[];q.comments=(p.comments||[]).filter(x=>!blocked.has(String(x.authorKey||""))).map(x=>({id:x.id,name:x.name||"회원",text:x.text||"",createdAt:x.createdAt,mine:!!key&&String(x.authorKey||"")===key}));q.secretComments=(own||joined)?(p.secretComments||[]).filter(x=>!blocked.has(String(x.authorKey||""))).map(x=>({id:x.id,name:x.name||"회원",text:x.text||"",createdAt:x.createdAt,mine:!!key&&String(x.authorKey||"")===key})):[];return q}
    function publicTourPost(p,key,blocked){const own=!!key&&String(p.authorKey||"")===key,q={...p,viewerOwn:own};delete q.authorKey;const all=Array.isArray(p.comments)?p.comments:[];q.comments=all.filter(x=>!blocked.has(String(x.authorKey||""))).map(x=>{const mine=!!key&&String(x.authorKey||"")===key,visible=!x.secret||mine||own;return {id:x.id,parentId:x.parentId||"",text:visible?(x.text||""):"",secret:!!x.secret,secretVisible:visible,author:x.author||"회원",createdAt:x.createdAt,mine}});return q}
    async function communityTarget(board,postId,commentId=""){const rows=board==="independent"?await readIndependentPosts():board==="tour"?await readTourPosts():[];const post=rows.find(x=>String(x.id)===String(postId));if(!post)return null;if(!commentId)return {post,targetKey:String(post.authorKey||""),targetName:post.author||"회원",contentType:"post",contentText:(post.title||"")+" "+(post.body||"")};const pools=board==="independent"?[...(post.comments||[]),...(post.secretComments||[])]:[...(post.comments||[])];const comment=pools.find(x=>String(x.id)===String(commentId));if(!comment)return null;return {post,comment,targetKey:String(comment.authorKey||""),targetName:comment.author||comment.name||"회원",contentType:"comment",contentText:comment.text||""}}
    async function resolveCommunityReportsForPost(board,postId){const rows=await readCommunityReports();let changed=false;for(const r of rows)if(r.board===board&&String(r.postId)===String(postId)&&r.status==="open"){r.status="resolved";r.resolvedAt=new Date().toISOString();changed=true}if(changed)await writeCommunityReports(rows)}
    async function appendAdminBoardLog(entry){const key="system/admin-board-log.json";let rows=[];try{const o=await env.IMAGES.get(key);if(o)rows=JSON.parse(await o.text())}catch{}rows.unshift({...entry,at:new Date().toISOString()});await env.IMAGES.put(key,JSON.stringify(rows.slice(0,500)),{httpMetadata:{contentType:"application/json"}})}

    if(url.pathname==="/api/community/report"&&request.method==="POST"){try{const m=await sessionMember();if(!m)return Response.json({ok:false,error:"로그인 후 신고할 수 있습니다."},{status:401});const d=await request.json(),board=d.board==="independent"?"independent":d.board==="tour"?"tour":"",reason=String(d.reason||"").trim().slice(0,500),reporterKey=communityMemberKey(m);if(!board||!d.postId||reason.length<2)return Response.json({ok:false,error:"신고 사유를 입력해 주세요."},{status:400});const target=await communityTarget(board,d.postId,d.commentId||"");if(!target)return Response.json({ok:false,error:"신고 대상을 찾을 수 없습니다."},{status:404});if(!target.targetKey||target.targetKey===reporterKey)return Response.json({ok:false,error:"본인 콘텐츠는 신고할 수 없습니다."},{status:400});const rows=await readCommunityReports();if(rows.some(x=>x.status==="open"&&x.board===board&&String(x.postId)===String(d.postId)&&String(x.commentId||"")===String(d.commentId||"")&&x.reporterKey===reporterKey))return Response.json({ok:true,duplicate:true});rows.unshift({id:crypto.randomUUID(),status:"open",board,postId:String(d.postId),commentId:String(d.commentId||""),contentType:target.contentType,targetKey:target.targetKey,targetName:target.targetName,contentText:String(target.contentText||"").slice(0,1000),reporterKey,reporterName:m.name||"회원",reason,createdAt:new Date().toISOString()});await writeCommunityReports(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/community/block"&&request.method==="POST"){try{const m=await sessionMember();if(!m)return Response.json({ok:false,error:"로그인 후 차단할 수 있습니다."},{status:401});const d=await request.json(),board=d.board==="independent"?"independent":d.board==="tour"?"tour":"",key=communityMemberKey(m);if(!board||!d.postId)return Response.json({ok:false,error:"차단 대상을 확인해 주세요."},{status:400});const target=await communityTarget(board,d.postId,d.commentId||"");if(!target)return Response.json({ok:false,error:"차단 대상을 찾을 수 없습니다."},{status:404});if(!target.targetKey||target.targetKey===key)return Response.json({ok:false,error:"본인은 차단할 수 없습니다."},{status:400});const all=await readCommunityBlocks(),set=new Set(Array.isArray(all[key])?all[key].map(String):[]);set.add(target.targetKey);all[key]=[...set].slice(0,500);await writeCommunityBlocks(all);return Response.json({ok:true,targetName:target.targetName})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/community/blocks"&&request.method==="DELETE"){try{const m=await sessionMember();if(!m)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});const d=await request.json(),key=communityMemberKey(m),all=await readCommunityBlocks();all[key]=(Array.isArray(all[key])?all[key]:[]).filter(x=>String(x)!==String(d.targetKey||""));await writeCommunityBlocks(all);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    if(url.pathname==="/api/independent"&&request.method==="GET"){const v=await communityViewer(),rows=(await readIndependentPosts()).filter(p=>!v.blocked.has(String(p.authorKey||""))).map(p=>publicIndependentPost(p,v.key,v.blocked));return Response.json({ok:true,posts:rows})}
    if(url.pathname==="/api/independent"&&request.method==="POST"){try{const m=await sessionMember();if(!m)return Response.json({ok:false,error:"로그인 후 모집글을 작성할 수 있습니다."},{status:401});const d=await request.json(),pool=String(d.pool||"").trim().slice(0,50),title=String(d.title||"").trim().slice(0,40),body=String(d.body||"").slice(0,1000);if(!pool||!d.date||!d.time||!title)return Response.json({ok:false,error:"풀장 · 날짜 · 시간 · 제목을 입력해 주세요."},{status:400});if(!communityTextAllowed(title,body))return Response.json({ok:false,error:"커뮤니티 운영정책상 등록할 수 없는 표현이 포함되어 있습니다."},{status:400});const rows=await readIndependentPosts(),p={id:crypto.randomUUID(),createdAt:new Date().toISOString(),pool,poolType:d.poolType==="general"?"general":"deep",region:String(d.region||"").slice(0,40),depth:String(d.depth||"").slice(0,20),date:String(d.date),time:String(d.time),title,body,current:1,max:Math.max(2,Math.min(20,Number(d.max)||4)),status:"open",author:m.name||"회원",authorKey:communityMemberKey(m),participants:[],comments:[],secretComments:[]};rows.unshift(p);await writeIndependentPosts(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/independent/action"&&request.method==="POST"){try{const m=await sessionMember();if(!m)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});const d=await request.json(),rows=await readIndependentPosts(),p=rows.find(x=>String(x.id)===String(d.postId)),key=communityMemberKey(m);if(!p)return Response.json({ok:false,error:"모집글을 찾을 수 없습니다."},{status:404});p.participants=Array.isArray(p.participants)?p.participants:[];p.comments=Array.isArray(p.comments)?p.comments:[];p.secretComments=Array.isArray(p.secretComments)?p.secretComments:[];if(d.action==="join"){if(!p.participants.some(x=>String(x.key)===key)&&p.status==="open"&&Number(p.current)<Number(p.max)){p.participants.push({key,name:m.name||"회원"});p.current=Number(p.current||1)+1;if(p.current>=p.max)p.status="full"}}else if(d.action==="cancelJoin"){p.participants=p.participants.filter(x=>String(x.key)!==key);p.current=Math.max(1,1+p.participants.length);if(p.status==="full"&&p.current<p.max)p.status="open"}else if(d.action==="close"){if(String(p.authorKey)!==key)return Response.json({ok:false,error:"작성자만 모집을 취소할 수 있습니다."},{status:403});p.status="closed"}else if(d.action==="comment"){const text=String(d.text||"").trim().slice(0,300);if(text&&!communityTextAllowed(text))return Response.json({ok:false,error:"커뮤니티 운영정책상 등록할 수 없는 표현이 포함되어 있습니다."},{status:400});if(text)p.comments.push({id:crypto.randomUUID(),authorKey:key,name:m.name||"회원",text,createdAt:new Date().toISOString()})}else if(d.action==="secret"){const text=String(d.text||"").trim().slice(0,300),joined=p.participants.some(x=>String(x.key)===key);if(String(p.authorKey)!==key&&!joined)return Response.json({ok:false,error:"참가자와 모집자만 이용할 수 있습니다."},{status:403});if(text&&!communityTextAllowed(text))return Response.json({ok:false,error:"커뮤니티 운영정책상 등록할 수 없는 표현이 포함되어 있습니다."},{status:400});if(text)p.secretComments.push({id:crypto.randomUUID(),authorKey:key,name:m.name||"회원",text,createdAt:new Date().toISOString()})}else if(d.action==="deleteComment"){const i=p.comments.findIndex(x=>String(x.id)===String(d.commentId)&&String(x.authorKey)===key);if(i>=0)p.comments.splice(i,1)}await writeIndependentPosts(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    if(url.pathname==="/api/admin/community"&&request.method==="GET"){const denied=await requireAdmin();if(denied)return denied;let logs=[];try{const o=await env.IMAGES.get("system/admin-board-log.json");if(o)logs=JSON.parse(await o.text())}catch{}return Response.json({ok:true,independent:await readIndependentPosts(),tours:await readTourPosts(),reports:await readCommunityReports(),logs:Array.isArray(logs)?logs:[]})}
    if(url.pathname==="/api/admin/community/report"&&request.method==="POST"){const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=await readCommunityReports(),r=rows.find(x=>String(x.id)===String(d.id));if(!r)return Response.json({ok:false,error:"신고내역을 찾을 수 없습니다."},{status:404});r.status=d.status==="dismissed"?"dismissed":"resolved";r.resolvedAt=new Date().toISOString();await writeCommunityReports(rows);await appendAdminBoardLog({board:r.board,action:"report-"+r.status,postId:r.postId,title:r.contentText,author:r.targetName});return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/admin/community/independent"&&request.method==="POST"){const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=await readIndependentPosts(),p=rows.find(x=>String(x.id)===String(d.postId));if(!p)return Response.json({ok:false,error:"게시글을 찾을 수 없습니다."},{status:404});if(d.action==="close"){p.status="closed";await writeIndependentPosts(rows);await appendAdminBoardLog({board:"independent",action:"close",postId:p.id,title:p.title,author:p.author,authorKey:p.authorKey});return Response.json({ok:true})}if(d.action==="deleteComment"){p.comments=Array.isArray(p.comments)?p.comments:[];const i=p.comments.findIndex(x=>String(x.id)===String(d.commentId));if(i<0)return Response.json({ok:false,error:"댓글을 찾을 수 없습니다."},{status:404});const removed=p.comments.splice(i,1)[0];await writeIndependentPosts(rows);await appendAdminBoardLog({board:"independent",action:"deleteComment",postId:p.id,title:p.title,author:removed.name,commentText:removed.text});return Response.json({ok:true})}if(d.action==="delete"){await appendAdminBoardLog({board:"independent",action:"delete",postId:p.id,title:p.title,author:p.author,authorKey:p.authorKey,body:p.body});await writeIndependentPosts(rows.filter(x=>String(x.id)!==String(p.id)));await resolveCommunityReportsForPost("independent",p.id);return Response.json({ok:true})}return Response.json({ok:false,error:"지원하지 않는 작업입니다."},{status:400})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/admin/community/tour"&&request.method==="POST"){const denied=await requireAdmin();if(denied)return denied;try{const d=await request.json(),rows=await readTourPosts(),p=rows.find(x=>String(x.id)===String(d.postId));if(!p)return Response.json({ok:false,error:"게시글을 찾을 수 없습니다."},{status:404});if(d.action==="close"){p.status="마감";await writeTourPosts(rows);await appendAdminBoardLog({board:"tour",action:"close",postId:p.id,title:p.title,author:p.author,authorKey:p.authorKey});return Response.json({ok:true})}if(d.action==="deleteComment"){p.comments=Array.isArray(p.comments)?p.comments:[];const i=p.comments.findIndex(x=>String(x.id)===String(d.commentId));if(i<0)return Response.json({ok:false,error:"댓글을 찾을 수 없습니다."},{status:404});const removed=p.comments[i],childIds=new Set([String(removed.id)]);let changed=true;while(changed){changed=false;for(const x of p.comments)if(childIds.has(String(x.parentId))&&!childIds.has(String(x.id))){childIds.add(String(x.id));changed=true}}p.comments=p.comments.filter(x=>!childIds.has(String(x.id)));await writeTourPosts(rows);await appendAdminBoardLog({board:"tour",action:"deleteComment",postId:p.id,title:p.title,author:removed.author,commentText:removed.text});return Response.json({ok:true})}if(d.action==="delete"){await appendAdminBoardLog({board:"tour",action:"delete",postId:p.id,title:p.title,author:p.author,authorKey:p.authorKey,body:p.body,images:p.images});await writeTourPosts(rows.filter(x=>String(x.id)!==String(p.id)));await resolveCommunityReportsForPost("tour",p.id);return Response.json({ok:true})}return Response.json({ok:false,error:"지원하지 않는 작업입니다."},{status:400})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}

    if(url.pathname==="/api/tours"&&request.method==="GET"){const v=await communityViewer(),rows=(await readTourPosts()).filter(p=>!v.blocked.has(String(p.authorKey||""))).map(p=>publicTourPost(p,v.key,v.blocked));return Response.json({ok:true,posts:rows})}
    if(url.pathname==="/api/tours"&&request.method==="POST"){try{const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인 후 모집글을 작성할 수 있습니다."},{status:401});const d=await request.json(),title=String(d.title||"").trim().slice(0,120),place=String(d.place||"").trim().slice(0,80),body=String(d.body||"").trim().slice(0,30000),type=d.type==="overseas"?"overseas":"domestic",capacity=Math.max(1,Math.min(100,Number(d.capacity)||1)),images=Array.isArray(d.images)?d.images.map(String).filter(x=>/^https:\/\//.test(x)).slice(0,3):[];if(!title||!place||!d.startDate||!d.endDate)return Response.json({ok:false,error:"제목, 여행지, 일정을 입력해 주세요."},{status:400});if(!communityTextAllowed(title,body))return Response.json({ok:false,error:"커뮤니티 운영정책상 등록할 수 없는 표현이 포함되어 있습니다."},{status:400});const rows=await readTourPosts(),post={id:crypto.randomUUID(),type,title,place,startDate:String(d.startDate),endDate:String(d.endDate),capacity,joined:0,status:"모집중",divingType:String(d.divingType||"").slice(0,60),level:String(d.level||"").slice(0,80),body,images,author:member.name||"회원",authorKey:communityMemberKey(member),createdAt:new Date().toISOString(),comments:[]};rows.unshift(post);await writeTourPosts(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/tours/edit"&&request.method==="POST"){try{const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});const d=await request.json(),rows=await readTourPosts(),p=rows.find(x=>String(x.id)===String(d.id)),key=communityMemberKey(member),title=String(d.title||"").trim().slice(0,120),body=String(d.body||"").slice(0,30000);if(!p)return Response.json({ok:false,error:"모집글을 찾을 수 없습니다."},{status:404});if(String(p.authorKey)!==key)return Response.json({ok:false,error:"작성자만 수정할 수 있습니다."},{status:403});if(!communityTextAllowed(title,body))return Response.json({ok:false,error:"커뮤니티 운영정책상 등록할 수 없는 표현이 포함되어 있습니다."},{status:400});p.title=title;p.place=String(d.place||"").trim().slice(0,80);p.startDate=String(d.startDate||"");p.endDate=String(d.endDate||"");p.capacity=Math.max(1,Math.min(100,Number(d.capacity)||1));p.divingType=String(d.divingType||"").slice(0,60);p.level=String(d.level||"").slice(0,80);p.body=body;if(Array.isArray(d.images))p.images=d.images.map(String).filter(x=>/^https:\/\//.test(x)).slice(0,3);p.updatedAt=new Date().toISOString();await writeTourPosts(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/tours/delete"&&request.method==="POST"){try{const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인이 필요합니다."},{status:401});const d=await request.json(),rows=await readTourPosts(),i=rows.findIndex(x=>String(x.id)===String(d.id)),key=communityMemberKey(member);if(i<0)return Response.json({ok:false,error:"모집글을 찾을 수 없습니다."},{status:404});if(String(rows[i].authorKey)!==key)return Response.json({ok:false,error:"작성자만 삭제할 수 있습니다."},{status:403});const id=rows[i].id;rows.splice(i,1);await writeTourPosts(rows);await resolveCommunityReportsForPost("tour",id);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/tours/comment"&&request.method==="POST"){try{const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인 후 댓글을 작성할 수 있습니다."},{status:401});const d=await request.json(),text=String(d.text||"").trim().slice(0,1000);if(!text)return Response.json({ok:false,error:"댓글을 입력해 주세요."},{status:400});if(!communityTextAllowed(text))return Response.json({ok:false,error:"커뮤니티 운영정책상 등록할 수 없는 표현이 포함되어 있습니다."},{status:400});const rows=await readTourPosts(),p=rows.find(x=>String(x.id)===String(d.postId));if(!p)return Response.json({ok:false,error:"모집글을 찾을 수 없습니다."},{status:404});p.comments=Array.isArray(p.comments)?p.comments:[];const parentId=String(d.parentId||"");if(parentId&&!p.comments.some(x=>String(x.id)===parentId))return Response.json({ok:false,error:"답글 대상 댓글을 찾을 수 없습니다."},{status:404});p.comments.push({id:crypto.randomUUID(),parentId,text,secret:!!d.secret,author:member.name||"회원",authorKey:communityMemberKey(member),createdAt:new Date().toISOString()});await writeTourPosts(rows);return Response.json({ok:true})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if(url.pathname==="/api/tours/image"&&request.method==="POST"){try{const member=await sessionMember();if(!member)return Response.json({ok:false,error:"로그인 후 이미지를 올릴 수 있습니다."},{status:401});const form=await request.formData(),file=form.get("file");if(!file||typeof file==="string")return Response.json({ok:false,error:"이미지 파일이 없습니다."},{status:400});if(file.size>5242880)return Response.json({ok:false,error:"파일당 최대 5MB입니다."},{status:413});if(!file.type||!file.type.startsWith("image/"))return Response.json({ok:false,error:"이미지 파일만 가능합니다."},{status:415});const ext=({"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif"})[file.type]||"img",key="uploads/tours/"+new Date().toISOString().slice(0,10)+"/"+crypto.randomUUID()+"."+ext;await env.IMAGES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});return Response.json({ok:true,url:"https://pub-8216b63561af42ecb148b7864ed54e6b.r2.dev/"+key})}catch(e){return Response.json({ok:false,error:e?.message||String(e)},{status:500})}}
    if (url.pathname === "/api/admin-session" && request.method === "GET") {
      return Response.json({ok:await adminSessionValid()},{status:await adminSessionValid()?200:401});
    }
    if (url.pathname === "/api/admin-logout" && request.method === "POST") {
      const cookie=request.headers.get("Cookie")||"",token=(cookie.match(/(?:^|;\s*)submarine_admin=([^;]+)/)||[])[1];if(token)try{await env.IMAGES.delete("system/admin-sessions/"+token+".json")}catch{}
      return Response.json({ok:true},{headers:{"Set-Cookie":"submarine_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0"}});
    }

    // Public search pages share the existing R2 education source; no writes by crawlers.
    const seoResponse = await servePublicSeo(request,env,url);
    if(seoResponse) return seoResponse;

    const response = await env.ASSETS.fetch(request);
    if (url.pathname.endsWith(".html") || url.pathname === "/") {
      const fresh = new Response(response.body, response);
      fresh.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
      return fresh;
    }
    return response;
  },
  async scheduled(event,env,ctx){
    const setting=await env.IMAGES.get("system/waiver-settings.json"),cfg=setting?JSON.parse(await setting.text()):{},raw=String(cfg.bookingCutoffHour??env.WAIVER_BOOKING_CUTOFF_HOUR??"").trim();
    const hour=/^(?:[01]?\d|2[0-3])$/.test(raw)?Number(raw):23,key="system/waivers.json";
    const o=await env.IMAGES.get(key);if(!o)return;
    const rows=JSON.parse(await o.text());
    const r=await env.IMAGES.get("system/reservations.json"),bookings=r?JSON.parse(await r.text()):[];
    const kept=rows.filter(x=>{
      if(x.hold||x.waiverCode!=="D-2"||!/^\d{4}-\d{2}-\d{2}$/.test(String(x.lessonDate||"")))return true;
      const deadline=Date.parse(x.lessonDate+"T00:00:00+09:00")-86400000+(hour+1)*3600000-1;
      if(Date.now()<deadline)return true;
      return bookings.some(b=>b.status!=="cancelled"&&b.date===x.lessonDate&&Number(String(b.time||"").match(/^[1-5]/)?.[0])===Number(x.lessonTime)&&String(b.instructorName||"").trim()===String(x.instructorName||"").trim()&&Number(b.people)>0);
    });
    if(kept.length!==rows.length)await env.IMAGES.put(key,JSON.stringify(kept),{httpMetadata:{contentType:"application/json"}});
  }
};
