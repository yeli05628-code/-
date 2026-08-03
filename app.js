const events=[
  ['01','某地暴雨防汛应急响应情况','新闻 · 微博 · 短视频','高','12,836'],
  ['02','网传某食品安全事件调查进展','微博 · 论坛 · 新闻','高','8,924'],
  ['03','城市公共交通服务优化讨论','短视频 · 问答 · 新闻','中','6,581'],
  ['04','暑期文旅消费市场热点观察','新闻 · 小红书 · 微博','低','4,207']
];
const alertData=[
  ['一级预警','“某地暴雨防汛”相关负面信息 2 小时内增长 286%，建议立即研判。','10 分钟前','high'],
  ['二级预警','“食品安全事件”讨论热度持续攀升，已超过设定阈值。','32 分钟前','medium'],
  ['二级预警','涉及“公共交通”的负面情感比例出现异常波动。','1 小时前','medium']
];
const eventList=document.querySelector('#eventList');
eventList.innerHTML=events.map((e,i)=>`<div class="event-row"><div class="rank ${i<2?'hot':''}">${e[0]}</div><div><div class="event-title">${e[1]}</div><div class="event-meta">${e[2]}</div></div><span class="tag ${e[3]==='高'?'high':e[3]==='中'?'medium':'low'}">${e[3]}风险</span><span class="vol">${e[4]}</span></div>`).join('');
const alertList=document.querySelector('#alertList');
alertList.innerHTML=alertData.map(a=>`<div class="alert-row"><div class="alert-sign">!</div><div><b>${a[0]} · ${a[1].split('，')[0]}</b><p>${a[1]}　${a[2]}</p></div></div>`).join('');
document.querySelector('#topicTable').innerHTML=events.concat([['05','校园周边环境治理相关讨论','论坛 · 本地生活','中','3,781']]).map((e,i)=>`<tr><td><b>${e[1]}</b><br><small class="event-meta">${e[2]}</small></td><td><span class="tag ${e[3]==='高'?'high':'medium'}">${e[3]}风险</span></td><td>${i<2?'负面':'中性'}</td><td>${e[4]}</td><td>今日 ${9+i}:2${i}</td><td><span class="status ${i===4?'done':''}">${i===4?'已处置':'跟踪中'}</span></td><td>查看 →</td></tr>`).join('');
document.querySelector('#alertCenter').innerHTML=alertData.map((a,i)=>`<article class="alert-box ${i?'medium-alert':''}"><div><h3><span class="tag ${a[3]==='high'?'high':'medium'}">${a[0]}</span> ${a[1].split('，')[0]}</h3><p>${a[1]}　·　${a[2]}</p></div><button class="primary action">立即处置</button></article>`).join('');
const titles={overview:['监管总览','实时掌握全网舆情动态'],topics:['舆情事件','管理并追踪全网热点舆情'],alerts:['风险预警','识别、研判并处置风险'],analysis:['分析报告','生成舆情专题分析'],sources:['监测来源','管理数据接入范围'],settings:['系统设置','配置监管规则']};
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{let id=btn.dataset.page;if(!id)return;document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.page').forEach(x=>x.classList.remove('active-page'));document.getElementById(id).classList.add('active-page');document.querySelector('#pageTitle').textContent=titles[id][0];document.querySelector('.crumb small').textContent=titles[id][1]}));
function toast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
document.querySelector('#newTask').onclick=()=>toast('已创建监测任务，请在“舆情事件”中配置关键词。');
document.addEventListener('click',e=>{if(e.target.matches('.action')){e.target.textContent='处理中';e.target.disabled=true;toast('已指派给值班人员处理');}});
