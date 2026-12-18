const V='tk-v2';
const PORT=["portraits/caocao.jpg", "portraits/caopi.jpg", "portraits/caoren.jpg", "portraits/chengong.jpg", "portraits/chengyu.jpg", "portraits/dengai.jpg", "portraits/dianwei.jpg", "portraits/fazheng.jpg", "portraits/gongsunzan.jpg", "portraits/guanping.jpg", "portraits/guanxing.jpg", "portraits/guanyu.jpg", "portraits/guojia.jpg", "portraits/huangzhong.jpg", "portraits/huaxiong.jpg", "portraits/jiangwei.jpg", "portraits/jiaxu.jpg", "portraits/liubei.jpg", "portraits/liushan.jpg", "portraits/lubu.jpg", "portraits/machao.jpg", "portraits/masu.jpg", "portraits/mateng.jpg", "portraits/pangtong.jpg", "portraits/simayan.jpg", "portraits/simayi.jpg", "portraits/sunce.jpg", "portraits/sunjian.jpg", "portraits/sunquan.jpg", "portraits/weiyan.jpg", "portraits/xiahoudun.jpg", "portraits/xiahouyuan.jpg", "portraits/xuchu.jpg", "portraits/xuhuang.jpg", "portraits/xunyu.jpg", "portraits/yanyan.jpg", "portraits/yuanshao.jpg", "portraits/yuanshu.jpg", "portraits/yuejin.jpg", "portraits/zhangbao.jpg", "portraits/zhangfei.jpg", "portraits/zhanghe.jpg", "portraits/zhangjiao.jpg", "portraits/zhangliao.jpg", "portraits/zhangxiu.jpg", "portraits/zhaoyun.jpg", "portraits/zhonghui.jpg", "portraits/zhouyu.jpg", "portraits/zhuge.jpg"];
const SHELL=['./','index.html','people.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.concat(PORT))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const isPage=r.mode==='navigate'||/\.(html)$/.test(r.url);
  if(isPage){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
