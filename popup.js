const $=s=>document.querySelector(s);
const HANDOFF_KEY='tempDiscordToken';

function normalizeToken(raw){
 let token=String(raw??'').trim();
 if(token.length>=2&&token.startsWith('"')&&token.endsWith('"')){
  try{const parsed=JSON.parse(token);if(typeof parsed==='string')token=parsed.trim()}catch{}
 }
 if(!token)throw new Error('Paste your own Discord token first.');
 if(/[\u0000-\u001f\u007f]/.test(token))throw new Error('Token contains invalid control characters.');
 return token;
}

async function refresh(){const r=await chrome.runtime.sendMessage({type:'COUNT'}).catch(()=>null);$('#count').textContent=r?.ok?`${r.count.toLocaleString()} files`:'—';}
$('#library').onclick=()=>chrome.tabs.create({url:chrome.runtime.getURL('library.html')});
$('#scan').onclick=async()=>{
 const input=$('#token');
 let token='';
 try{token=normalizeToken(input.value)}catch(e){$('#status').textContent=String(e?.message||e);return}
 $('#scan').disabled=true;$('#status').textContent='Preparing one-time local scan handoff…';
 try{
  const nonce=crypto.randomUUID();
  await chrome.storage.session.remove(HANDOFF_KEY);
  await chrome.storage.session.set({[HANDOFF_KEY]:{version:1,token,nonce,createdAt:Date.now()}});
  input.value='';
  token='';
  let clipboard='';
  try{await navigator.clipboard.writeText('');clipboard=' Clipboard cleared.';}catch{clipboard=' Clear clipboard history manually.';}
  await chrome.tabs.create({url:chrome.runtime.getURL(`scan.html#handoff=${encodeURIComponent(nonce)}`)});
  $('#status').textContent='Scan setup opened.'+clipboard;
 }catch(e){
  token='';
  await chrome.storage.session.remove(HANDOFF_KEY).catch(()=>{});
  $('#status').textContent='ERROR · '+String(e?.message||e);
 }finally{
  token='';
  $('#scan').disabled=false;
 }
};
refresh();
