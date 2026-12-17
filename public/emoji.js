/* Voisy : remplace les émojis système par des illustrations (Fluent Emoji 3D, MIT, Microsoft). */
(function(){
var s=document.currentScript, base=(s&&s.src?s.src.replace(/[^\/]*$/,''):'/public/')+'emoji/';
var MAP={"📍": "round_pushpin", "🤝": "handshake", "🐾": "paw_prints", "💬": "speech_balloon", "📷": "camera", "🏃": "person_running", "🎭": "performing_arts", "📅": "calendar", "⭐": "star", "☕": "hot_beverage", "📦": "package", "💚": "green_heart", "🙋": "person_raising_hand", "📬": "open_mailbox_with_raised_flag", "🔍": "magnifying_glass_tilted_left", "🌱": "seedling", "⚠": "warning", "⏳": "hourglass_not_done", "🎉": "party_popper", "🏠": "house", "🌿": "herb", "☀": "sun", "⚡": "high_voltage", "🔔": "bell", "📱": "mobile_phone", "⚙": "gear", "🚨": "police_car_light", "✉": "envelope", "💼": "briefcase", "😕": "confused_face", "✨": "sparkles", "📎": "paperclip", "📸": "camera_with_flash", "😸": "grinning_cat_with_smiling_eyes", "🗺": "world_map", "👤": "bust_in_silhouette", "🏡": "house_with_garden", "🗓": "spiral_calendar", "✋": "raised_hand", "📢": "loudspeaker", "👋": "waving_hand", "🎂": "birthday_cake", "📋": "clipboard", "👥": "busts_in_silhouette", "🔒": "locked", "🚫": "prohibited", "🗑": "wastebasket", "🌍": "globe_showing_europe_africa", "📆": "tear_off_calendar"};
var RX=/(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu;
var st=document.createElement('style');
st.textContent='img.emo{display:inline-block;width:1.2em;height:1.2em;vertical-align:-0.25em;margin:0 .05em;object-fit:contain;-webkit-user-drag:none;user-select:none}';
(document.head||document.documentElement).appendChild(st);
function conv(node){
  var t=node.nodeValue; if(!t||!RX.test(t)){RX.lastIndex=0;return;} RX.lastIndex=0;
  var parts=t.split(RX), frag=document.createDocumentFragment(), changed=false;
  for(var i=0;i<parts.length;i++){
    var p=parts[i]; if(!p) continue;
    if(i%2===1){
      var k=p.replace(/\uFE0F/g,''), f=MAP[k];
      if(f){var im=document.createElement('img');im.className='emo';im.alt=p;im.src=base+f+'.png';im.draggable=false;im.decoding='async';frag.appendChild(im);changed=true;continue;}
    }
    frag.appendChild(document.createTextNode(p));
  }
  if(changed&&node.parentNode) node.parentNode.replaceChild(frag,node);
}
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,TITLE:1,OPTION:1,NOSCRIPT:1};
function walk(root){
  if(!root) return;
  if(root.nodeType===3){ if(root.parentNode&&!SKIP[root.parentNode.nodeName]) conv(root); return; }
  if(root.nodeType!==1||SKIP[root.nodeName]) return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return SKIP[n.parentNode.nodeName]?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}}),list=[],n;
  while((n=w.nextNode())) list.push(n);
  list.forEach(conv);
}
function start(){
  walk(document.body);
  new MutationObserver(function(ms){
    ms.forEach(function(m){
      if(m.type==='characterData') walk(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.body) start(); else document.addEventListener('DOMContentLoaded',start);
})();
