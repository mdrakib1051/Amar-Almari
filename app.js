(function(){
'use strict';

var cfg=window.AA_CONFIG||{};
var BUCKET=cfg.BUCKET||'files', QUOTA=cfg.QUOTA_BYTES||1073741824;
var MiB=1048576, MAX_FILE=50*MiB;
var THUMBEXT={png:1,jpg:1,jpeg:1,gif:1,webp:1,svg:1};
var TEXTEXT={csv:1,md:1,json:1,txt:1};
var VIDEOEXT={mp4:1,webm:1};

var T={
en:{
tagline:'Your files, safe and sorted',search:'Search all files…',all:'All files',starred:'Starred',folders:'Folders',newFolder:'New folder',folderName:'Folder name',create:'Create',cancel:'Cancel',save:'Save',
loginTitle:'Open your almari',loginSub:'Sign in with your Gmail account to see your files. Only you can open them.',signIn:'Continue with Google',signOut:'Sign out',
setupMissing:'Supabase is not connected yet. Put your project URL and key in js/config.js, then deploy again.',
dropTitle:'Drop files here',dropSub:'Or pick them from your device. Up to 50 MB each.',choose:'Choose files',
uploading:'Uploading…',uploaded:'Uploaded {name}',tooBig:'{name} is too big. The limit is {max}.',emptyFile:'{name} is empty.',
fAll:'All',fImg:'Photos',fPdf:'PDFs',fDoc:'Documents',fOther:'Other',sNew:'Newest first',sOld:'Oldest first',sName:'Name A–Z',sSize:'Largest first',
emptyTitle:'Nothing here yet',emptySub:'Upload your first file, or start with a folder.',emptyFolder:'This folder is empty',emptyStar:'No starred files yet',noResults:'No files match your search.',
searchResults:'Search results',files:'{n} files',one:'1 file',
account:'Signed in as',used:'{used} of {max} used',download:'Download',open:'Open',star:'Star',unstar:'Unstar',rename:'Rename',move:'Move',del:'Delete',close:'Close',
confirmDel:'Delete “{name}” for good?',cantUndo:'This can’t be undone.',yesDel:'Yes, delete',moved:'Moved',renamed:'Renamed',deleted:'Deleted',moveTo:'Move to',noFolder:'No folder (All files)',renameTo:'New name',
dlStart:'Download started',dlFail:'Couldn’t download: {msg}',delFolder:'Delete folder',delFolderNote:'Files inside stay in All files.',renameFolder:'Rename folder',
previewNone:'No preview for this type. Download it to open.',loading:'Opening your almari…',errGeneric:'Something went wrong: {msg}',startWith:'Start with',
sug:['Documents','Photos','Work'],created:'Folder created'},
bn:{
tagline:'আপনার ফাইল, গুছিয়ে রাখুন',search:'সব ফাইলে খুঁজুন…',all:'সব ফাইল',starred:'স্টার দেওয়া',folders:'ফোল্ডার',newFolder:'নতুন ফোল্ডার',folderName:'ফোল্ডারের নাম',create:'তৈরি করুন',cancel:'বাতিল',save:'সেভ করুন',
loginTitle:'আপনার আলমারি খুলুন',loginSub:'ফাইল দেখতে আপনার Gmail অ্যাকাউন্ট দিয়ে সাইন ইন করুন। শুধু আপনিই খুলতে পারবেন।',signIn:'Google দিয়ে ঢুকুন',signOut:'সাইন আউট',
setupMissing:'Supabase এখনো যুক্ত করা হয়নি। js/config.js ফাইলে প্রজেক্ট URL আর key বসিয়ে আবার ডিপ্লয় করুন।',
dropTitle:'ফাইল এখানে ছেড়ে দিন',dropSub:'অথবা ডিভাইস থেকে বেছে নিন। প্রতিটি ফাইল ৫০ MB পর্যন্ত।',choose:'ফাইল বাছুন',
uploading:'আপলোড হচ্ছে…',uploaded:'{name} আপলোড হয়েছে',tooBig:'{name} অনেক বড়। সীমা {max}।',emptyFile:'{name} খালি ফাইল।',
fAll:'সব',fImg:'ছবি',fPdf:'PDF',fDoc:'ডকুমেন্ট',fOther:'অন্যান্য',sNew:'নতুন আগে',sOld:'পুরনো আগে',sName:'নাম (A–Z)',sSize:'বড় আগে',
emptyTitle:'এখানে এখনো কিছু নেই',emptySub:'প্রথম ফাইলটি আপলোড করুন, অথবা একটা ফোল্ডার দিয়ে শুরু করুন।',emptyFolder:'এই ফোল্ডারে কোনো ফাইল নেই',emptyStar:'কোনো ফাইলে স্টার দেওয়া নেই',noResults:'খুঁজে কিছু পাওয়া যায়নি।',
searchResults:'সার্চের ফলাফল',files:'{n}টি ফাইল',one:'১টি ফাইল',
account:'সাইন ইন করা আছে',used:'{used} / {max} ব্যবহার হয়েছে',download:'ডাউনলোড',open:'খুলুন',star:'স্টার দিন',unstar:'স্টার সরান',rename:'নাম বদলান',move:'সরান',del:'মুছুন',close:'বন্ধ করুন',
confirmDel:'“{name}” চিরতরে মুছে ফেলবেন?',cantUndo:'এটা আর ফেরানো যাবে না।',yesDel:'হ্যাঁ, মুছুন',moved:'সরানো হয়েছে',renamed:'নাম বদলানো হয়েছে',deleted:'মুছে ফেলা হয়েছে',moveTo:'কোথায় সরাবেন',noFolder:'ফোল্ডার ছাড়া (সব ফাইল)',renameTo:'নতুন নাম',
dlStart:'ডাউনলোড শুরু হয়েছে',dlFail:'ডাউনলোড হয়নি: {msg}',delFolder:'ফোল্ডার মুছুন',delFolderNote:'ভেতরের ফাইলগুলো “সব ফাইল”-এ থেকে যাবে।',renameFolder:'ফোল্ডারের নাম বদলান',
previewNone:'এই ধরনের ফাইলের প্রিভিউ নেই। ডাউনলোড করে খুলুন।',loading:'আপনার আলমারি খুলছে…',errGeneric:'কিছু একটা ভুল হয়েছে: {msg}',startWith:'এগুলো দিয়ে শুরু করুন',
sug:['ডকুমেন্ট','ছবি','কাজ'],created:'ফোল্ডার তৈরি হয়েছে'}
};

var ICON={
folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
files:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
download:'<path d="M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5M4 20h16"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
move:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 14h6m0 0-2-2m2 2-2 2"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
function icon(n,cls){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ic'+(cls?' '+cls:''));s.setAttribute('aria-hidden','true');s.innerHTML=ICON[n];return s;}

function $(s,r){return (r||document).querySelector(s);}
function h(tag,props){
  var e=document.createElement(tag);
  if(props)for(var k in props){var v=props[k];if(v==null||v===false)continue;
    if(k==='class')e.className=v;else if(k==='text')e.textContent=v;
    else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++)add(e,arguments[i]);
  return e;
}
function add(e,c){if(c==null||c===false)return;if(Array.isArray(c)){c.forEach(function(x){add(e,x);});return;}e.append(c.nodeType?c:document.createTextNode(String(c)));}

var state={lang:'en',user:null,booted:false,files:[],folders:[],loaded:false,view:'all',filter:'all',sort:'new',mode:'grid',q:'',uploads:[],modal:null,thumbs:{},urls:{}};
try{var sl=localStorage.getItem('aa-lang');if(sl==='bn'||sl==='en')state.lang=sl;var sm=localStorage.getItem('aa-mode');if(sm==='list'||sm==='grid')state.mode=sm;}catch(e){}
var sb=null,lastFocus=null,textCache={};

function t(k,v){var s=(T[state.lang][k]!=null?T[state.lang][k]:T.en[k]);if(typeof s!=='string')return s;if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function fmtSize(b){if(b<1024)return b+' B';if(b<MiB)return (b/1024).toFixed(b<10240?1:0)+' KB';var m=b/MiB;if(m>=1024)return (m/1024).toFixed(1)+' GB';return (m<100?m.toFixed(1):Math.round(m))+' MB';}
function fmtDate(ms){try{return new Date(ms).toLocaleDateString(state.lang==='bn'?'bn-BD':'en-AU',{day:'numeric',month:'short',year:'numeric'});}catch(e){return '';}}
function extOf(n){var i=n.lastIndexOf('.');return i>0?n.slice(i+1).toLowerCase().slice(0,8):'';}
function kindOf(ext){
  if(['png','jpg','jpeg','gif','webp','svg','heic','heif','bmp','tif','tiff'].indexOf(ext)>=0)return 'img';
  if(ext==='pdf')return 'pdf';
  if(['xls','xlsx','csv','ods','numbers'].indexOf(ext)>=0)return 'sheet';
  if(['ppt','pptx','key','odp'].indexOf(ext)>=0)return 'slide';
  if(['doc','docx','txt','md','rtf','odt','pages','json'].indexOf(ext)>=0)return 'doc';
  if(['mp4','webm','mov','mp3','m4a','wav'].indexOf(ext)>=0)return 'media';
  return 'other';
}
function groupOf(k){return k==='img'?'img':k==='pdf'?'pdf':(k==='doc'||k==='sheet'||k==='slide')?'doc':'other';}
function errMsg(e){return t('errGeneric',{msg:(e&&e.message)||String(e)});}
function uuid(){return (window.crypto&&crypto.randomUUID)?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16);});}

function toast(msg,err){
  var el=h('div',{class:'toast'+(err?' err':''),text:msg});$('#toasts').append(el);
  setTimeout(function(){el.remove();},err?5500:3200);
}

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang=state.lang==='bn'?'bn':'en';
  document.querySelectorAll('[data-i]').forEach(function(n){n.textContent=t(n.getAttribute('data-i'));});
  document.querySelectorAll('[data-ph]').forEach(function(n){n.setAttribute('placeholder',t(n.getAttribute('data-ph')));});
  $('#l-en').setAttribute('aria-pressed',state.lang==='en');$('#l-bn').setAttribute('aria-pressed',state.lang==='bn');
  $('#addfolder').setAttribute('aria-label',t('newFolder'));
}
function setLang(l){state.lang=l;try{localStorage.setItem('aa-lang',l);}catch(e){}applyLang();renderAll();if(state.modal&&state.modal.type==='preview')renderModal(true);}

/* ---------- derived ---------- */
function folderById(id){for(var i=0;i<state.folders.length;i++)if(state.folders[i].id===id)return state.folders[i];return null;}
function fileById(id){for(var i=0;i<state.files.length;i++)if(state.files[i].id===id)return state.files[i];return null;}
function currentFolderId(){var id=state.view.slice(0,2)==='f:'?state.view.slice(2):'';return id&&folderById(id)?id:'';}
function visibleFiles(){
  var list=state.files.slice(),q=state.q.trim().toLowerCase();
  if(q){list=list.filter(function(f){return (f.name||'').toLowerCase().indexOf(q)>=0;});}
  else if(state.view==='starred'){list=list.filter(function(f){return f.starred;});}
  else if(state.view.slice(0,2)==='f:'){var id=state.view.slice(2);list=list.filter(function(f){return f.folder===id;});}
  if(state.filter!=='all')list=list.filter(function(f){return groupOf(kindOf(f.ext))===state.filter;});
  var s=state.sort;
  list.sort(function(a,b){
    if(s==='old')return (a.at||0)-(b.at||0);
    if(s==='name')return (a.name||'').localeCompare(b.name||'');
    if(s==='size')return (b.size||0)-(a.size||0);
    return (b.at||0)-(a.at||0);
  });
  return list;
}
function normFile(r){return {id:r.id,name:r.name,size:Number(r.size)||0,ext:r.ext||extOf(r.name),mime:r.mime||'',path:r.path,folder:r.folder_id||'',starred:!!r.starred,at:Date.parse(r.created_at)||0};}

/* ---------- render ---------- */
function navBtn(ic,label,count,cur,onclick){
  return h('button',{type:'button','aria-current':cur?'true':null,onclick:onclick},icon(ic),h('span',{class:'n',text:label}),h('em',{text:String(count)}));
}
function renderRail(){
  var main=$('#nav-main'),fl=$('#nav-folders');
  var starred=state.files.filter(function(f){return f.starred;}).length;
  main.replaceChildren(
    navBtn('files',t('all'),state.files.length,state.view==='all'&&!state.q,function(){go('all');}),
    navBtn('star',t('starred'),starred,state.view==='starred'&&!state.q,function(){go('starred');})
  );
  var fs=state.folders.slice().sort(function(a,b){return (a.name||'').localeCompare(b.name||'');});
  fl.replaceChildren.apply(fl,fs.map(function(d){
    var n=state.files.filter(function(f){return f.folder===d.id;}).length;
    return navBtn('folder',d.name,n,state.view==='f:'+d.id&&!state.q,function(){go('f:'+d.id);});
  }));
  renderAcct();renderMeter();
}
function renderAcct(){
  var box=$('#acct'),u=state.user;if(!u){box.replaceChildren();return;}
  var md=u.user_metadata||{},name=md.full_name||md.name||u.email||'',pic=md.avatar_url||md.picture||'';
  box.replaceChildren(
    h('h3',{text:t('account')}),
    h('div',{class:'me'},pic?h('img',{src:pic,alt:'',referrerpolicy:'no-referrer'}):h('img',{alt:'',src:'favicon.svg'}),h('div',null,h('strong',{text:name}),u.email?h('span',{text:u.email}):null)),
    h('button',{type:'button',class:'btn small',onclick:signOut,text:t('signOut')})
  );
}
function renderMeter(){
  var used=state.files.reduce(function(s,f){return s+(f.size||0);},0);
  var pct=Math.max(used>0?3:0,Math.min(100,used/QUOTA*100));
  $('#meterfill').style.width=pct+'%';
  $('#metertext').textContent=t('used',{used:fmtSize(used),max:fmtSize(QUOTA)});
}
function viewTitle(){
  if(state.q.trim())return t('searchResults');
  if(state.view==='starred')return t('starred');
  if(state.view.slice(0,2)==='f:'){var d=folderById(state.view.slice(2));return d?d.name:t('all');}
  return t('all');
}
function renderHead(list){
  $('#vt').textContent=viewTitle();
  $('#vc').textContent=list.length===1?t('one'):t('files',{n:list.length});
  var a=$('#vacts');a.replaceChildren();
  if(state.view.slice(0,2)==='f:'&&!state.q.trim()){
    var id=state.view.slice(2);
    a.append(h('button',{class:'btn small',type:'button',onclick:function(){sheetRenameFolder(id);}},icon('edit'),t('rename')),
             h('button',{class:'btn small',type:'button',onclick:function(){sheetDeleteFolder(id);}},icon('trash'),t('del')));
  }
  document.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-f')===state.filter);});
  $('#m-grid').setAttribute('aria-pressed',state.mode==='grid');$('#m-list').setAttribute('aria-pressed',state.mode==='list');
}
function badge(f,size){return h('span',{class:'bdg k-'+kindOf(f.ext)+(size?' '+size:''),text:(f.ext||'file').toUpperCase().slice(0,4)});}
function fileCard(f){
  var bsz=state.mode==='list'?'sm':'',src=THUMBEXT[f.ext]?state.thumbs[f.path]:null;
  var th=h('div',{class:'th'},src?h('img',{src:src,alt:'',loading:'lazy',onerror:function(){th.replaceChildren(badge(f,bsz));}}):badge(f,bsz));
  var folder=f.folder?folderById(f.folder):null;
  var meta=h('div',{class:'meta'},h('span',{class:'nm',text:f.name}),h('span',{class:'sub',text:fmtSize(f.size)+(state.mode==='grid'?' · '+fmtDate(f.at):'')}));
  var el=h('div',{class:'file'});
  el.append(h('button',{type:'button',class:'file-open','aria-label':f.name,onclick:function(){openPreview(f.id);}},th,meta));
  if(state.mode==='list')el.append(h('span',{class:'cols',text:(folder?folder.name+' · ':'')+fmtDate(f.at)}));
  el.append(starBtn(f,'st'));
  return el;
}
function starBtn(f,cls){
  return h('button',{type:'button',class:'iconbtn star'+(f.starred?' on':'')+(cls?' '+cls:''),'aria-pressed':f.starred?'true':'false','aria-label':f.starred?t('unstar'):t('star'),onclick:function(e){e.stopPropagation();toggleStar(f);}},icon('star'));
}
function cabinet(){
  var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 120 120');s.setAttribute('aria-hidden','true');
  s.innerHTML='<rect class="cab-body" x="22" y="10" width="76" height="94" rx="12"/><path class="cab-line" d="M60 12v90"/><path class="cab-line" d="M34 40q8-10 16 0M70 40q8-10 16 0"/><circle class="cab-dot" cx="52" cy="66" r="4.5"/><circle class="cab-dot" cx="68" cy="66" r="4.5"/><path class="cab-line" d="M34 104v8M86 104v8"/>';
  return s;
}
function renderShelf(list){
  var sh=$('#shelf');sh.className='shelf '+state.mode;
  if(!state.loaded){sh.className='shelf';sh.replaceChildren(h('div',{class:'empty'},h('div',{class:'spin'}),h('p',{text:t('loading')})));return;}
  if(!list.length){
    sh.className='shelf';
    var q=state.q.trim(),none=!state.files.length&&!state.folders.length&&!q&&state.filter==='all';
    var kids=[cabinet()];
    if(q||state.filter!=='all'){kids.push(h('p',{text:t('noResults')}));}
    else if(state.view==='starred'){kids.push(h('h2',{text:t('emptyStar')}));}
    else if(state.view.slice(0,2)==='f:'){kids.push(h('h2',{text:t('emptyFolder')}),h('p',{text:t('emptySub')}));}
    else{
      kids.push(h('h2',{text:t('emptyTitle')}),h('p',{text:t('emptySub')}));
      if(none){
        var row=h('div',{class:'row'});
        T[state.lang].sug.forEach(function(n){row.append(h('button',{type:'button',class:'btn small',onclick:function(){createFolder(n,false);}},icon('folder'),n));});
        kids.push(h('p',{text:t('startWith')}),row);
      }
    }
    sh.replaceChildren(h('div',{class:'card empty'},kids));return;
  }
  sh.replaceChildren.apply(sh,list.map(fileCard));
}
function renderTray(){
  var tr=$('#tray');
  tr.replaceChildren.apply(tr,state.uploads.map(function(u){return h('div',null,h('i',{class:'spin'}),h('span',{text:u.name}),h('small',{text:t('uploading')}));}));
}
function renderAll(){
  if(!state.user)return;
  var list=visibleFiles();renderRail();renderHead(list);renderShelf(list);
}
function go(v){state.view=v;state.q='';$('#q').value='';renderAll();}

function showShell(){
  var u=state.user;
  $('#login').hidden=!!u;$('#app').hidden=!u;$('#searchbox').hidden=!u;
  if(!u){
    var ok=!!sb;
    $('#signin').hidden=!ok;$('#cfgwarn').hidden=ok;
  }
}

/* ---------- sheet / modal ---------- */
var ov=$('#ov'),sheetEl=$('#sheet');
function openSheet(node,wide,keep){
  var was=!ov.hidden;
  if(!was)lastFocus=document.activeElement;
  ov.hidden=false;document.body.classList.add('lock');sheetEl.classList.toggle('wide',!!wide);sheetEl.replaceChildren(node);
  if(keep&&was)return;
  setTimeout(function(){var f=sheetEl.querySelector('[data-autofocus]')||sheetEl.querySelector('input,button');if(f)f.focus();},0);
}
function closeSheet(){ov.hidden=true;document.body.classList.remove('lock');sheetEl.replaceChildren();state.modal=null;if(lastFocus&&lastFocus.focus)lastFocus.focus();}
ov.addEventListener('click',function(e){if(e.target===ov)closeSheet();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)closeSheet();});
function closeBtn(){return h('button',{type:'button',class:'iconbtn','aria-label':t('close'),onclick:closeSheet},icon('x'));}

async function signedUrl(f,secs,opts){
  var cached=!opts&&state.urls[f.path];if(cached&&cached.exp>Date.now())return cached.url;
  var r=await sb.storage.from(BUCKET).createSignedUrl(f.path,secs,opts);
  if(r.error)throw r.error;
  if(!opts)state.urls[f.path]={url:r.data.signedUrl,exp:Date.now()+(secs-60)*1000};
  return r.data.signedUrl;
}
function openPreview(id){state.modal={type:'preview',id:id};renderModal(false);}
function renderModal(keep){
  var m=state.modal;if(!m||m.type!=='preview')return;
  var f=fileById(m.id);if(!f){closeSheet();return;}
  var k=kindOf(f.ext),stage=h('div',{class:'stage'});
  if(THUMBEXT[f.ext]){
    var img=h('img',{alt:f.name});stage.append(img);
    signedUrl(f,3600).then(function(u){img.src=u;}).catch(function(){img.replaceWith(h('p',{text:t('previewNone')}));});
  }else if(VIDEOEXT[f.ext]){
    var vid=h('video',{controls:true,playsinline:true});stage.append(vid);
    signedUrl(f,3600).then(function(u){vid.src=u;}).catch(function(){vid.replaceWith(h('p',{text:t('previewNone')}));});
  }else if(TEXTEXT[f.ext]){
    var pre=h('pre',{text:'…'});stage.append(pre);
    if(textCache[f.path]!=null)pre.textContent=textCache[f.path];
    else signedUrl(f,3600).then(function(u){return fetch(u);}).then(function(r){return r.text();}).then(function(tx){textCache[f.path]=tx.slice(0,20000);pre.textContent=textCache[f.path];}).catch(function(){pre.textContent=t('previewNone');});
  }else stage.append(badge(f,'lg'),h('p',{text:t('previewNone')}));
  var folder=f.folder?folderById(f.folder):null;
  var canOpen=k==='pdf'||k==='img'||VIDEOEXT[f.ext];
  var row=h('div',{class:'row'},
    h('button',{type:'button',class:'btn primary',onclick:function(){download(f);}},icon('download'),t('download')),
    canOpen?h('button',{type:'button',class:'btn',onclick:function(){openInTab(f);}},icon('ext'),t('open')):null,
    h('button',{type:'button',class:'btn',onclick:function(){toggleStar(f);}},icon('star',f.starred?'on':''),f.starred?t('unstar'):t('star')),
    h('button',{type:'button',class:'btn',onclick:function(){sheetRename(f.id);}},icon('edit'),t('rename')),
    h('button',{type:'button',class:'btn',onclick:function(){sheetMove(f.id);}},icon('move'),t('move')),
    h('button',{type:'button',class:'btn',onclick:function(){sheetDelete(f.id);}},icon('trash'),t('del'))
  );
  openSheet(h('div',null,h('div',{class:'bar'},h('h2',{text:f.name}),closeBtn()),stage,
    h('p',{class:'info',text:[fmtSize(f.size),fmtDate(f.at),folder?folder.name:null].filter(Boolean).join(' · ')}),row),true,keep);
}
function formSheet(title,label,value,btnText,onsubmit){
  var inp=h('input',{class:'field',id:'sheet-in',value:value||'',maxlength:'120',autocomplete:'off','data-autofocus':true});
  openSheet(h('form',{onsubmit:function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;closeSheet();onsubmit(v);}},
    h('div',{class:'bar'},h('h2',{text:title}),closeBtn()),
    h('label',{for:'sheet-in',text:label}),inp,
    h('div',{class:'row'},h('button',{type:'submit',class:'btn primary',text:btnText}),h('button',{type:'button',class:'btn',onclick:closeSheet,text:t('cancel')}))));
}
function sheetRename(id){var f=fileById(id);if(!f)return;state.modal={type:'rename'};formSheet(t('rename'),t('renameTo'),f.name,t('save'),function(v){patchFile(f,{name:v},{name:v},t('renamed'));});}
function sheetRenameFolder(id){var d=folderById(id);if(!d)return;state.modal={type:'rename'};formSheet(t('renameFolder'),t('folderName'),d.name,t('save'),async function(v){
  var r=await sb.from('folders').update({name:v}).eq('id',id);if(r.error){toast(errMsg(r.error),true);return;}d.name=v;renderAll();toast(t('renamed'));});}
function sheetNewFolder(){state.modal={type:'newfolder'};formSheet(t('newFolder'),t('folderName'),'',t('create'),function(v){createFolder(v,true);});}
function sheetMove(id){
  var f=fileById(id);if(!f)return;state.modal={type:'move'};
  var pick=h('div',{class:'pick'});
  function opt(label,fid){pick.append(h('button',{type:'button','aria-current':(f.folder||'')===fid?'true':null,onclick:function(){closeSheet();patchFile(f,{folder:fid},{folder_id:fid||null},t('moved'));}},icon(fid?'folder':'files'),label));}
  opt(t('noFolder'),'');
  state.folders.slice().sort(function(a,b){return (a.name||'').localeCompare(b.name||'');}).forEach(function(d){opt(d.name,d.id);});
  openSheet(h('div',null,h('div',{class:'bar'},h('h2',{text:t('moveTo')}),closeBtn()),pick));
}
function sheetDelete(id){
  var f=fileById(id);if(!f)return;state.modal={type:'confirm'};
  openSheet(h('div',null,h('div',{class:'bar'},h('h2',{text:t('confirmDel',{name:f.name})}),closeBtn()),h('p',{class:'info',text:t('cantUndo')}),
    h('div',{class:'row'},h('button',{type:'button',class:'btn danger',onclick:function(){closeSheet();removeFile(f);}},icon('trash'),t('yesDel')),h('button',{type:'button',class:'btn',onclick:closeSheet,'data-autofocus':true,text:t('cancel')}))));
}
function sheetDeleteFolder(id){
  var d=folderById(id);if(!d)return;state.modal={type:'confirm'};
  openSheet(h('div',null,h('div',{class:'bar'},h('h2',{text:t('confirmDel',{name:d.name})}),closeBtn()),h('p',{class:'info',text:t('delFolderNote')}),
    h('div',{class:'row'},h('button',{type:'button',class:'btn danger',onclick:function(){closeSheet();removeFolder(d);}},icon('trash'),t('delFolder')),h('button',{type:'button',class:'btn',onclick:closeSheet,'data-autofocus':true,text:t('cancel')}))));
}

/* ---------- data actions ---------- */
async function patchFile(f,local,dbPatch,msg){
  var r=await sb.from('files').update(dbPatch).eq('id',f.id);
  if(r.error){toast(errMsg(r.error),true);return;}
  Object.assign(f,local);renderAll();
  if(state.modal&&state.modal.type==='preview')renderModal(true);
  if(msg)toast(msg);
}
function toggleStar(f){patchFile(f,{starred:!f.starred},{starred:!f.starred});}
async function createFolder(name,select){
  var r=await sb.from('folders').insert({name:name}).select().single();
  if(r.error){toast(errMsg(r.error),true);return;}
  state.folders.push({id:r.data.id,name:r.data.name});toast(t('created'));
  if(select)go('f:'+r.data.id);else renderAll();
}
async function removeFile(f){
  var s=await sb.storage.from(BUCKET).remove([f.path]);
  if(s.error){toast(errMsg(s.error),true);return;}
  var r=await sb.from('files').delete().eq('id',f.id);
  if(r.error){toast(errMsg(r.error),true);return;}
  state.files=state.files.filter(function(x){return x.id!==f.id;});
  delete state.thumbs[f.path];delete state.urls[f.path];
  renderAll();toast(t('deleted'));
}
async function removeFolder(d){
  var r=await sb.from('folders').delete().eq('id',d.id);
  if(r.error){toast(errMsg(r.error),true);return;}
  state.folders=state.folders.filter(function(x){return x.id!==d.id;});
  state.files.forEach(function(f){if(f.folder===d.id)f.folder='';});
  if(state.view==='f:'+d.id)state.view='all';
  renderAll();toast(t('deleted'));
}
async function uploadOne(f){
  if(f.size===0){toast(t('emptyFile',{name:f.name}),true);return;}
  if(f.size>MAX_FILE){toast(t('tooBig',{name:f.name,max:fmtSize(MAX_FILE)}),true);return;}
  var item={name:f.name};state.uploads.push(item);renderTray();
  var path=state.user.id+'/'+uuid();
  try{
    var up=await sb.storage.from(BUCKET).upload(path,f,{contentType:f.type||'application/octet-stream',upsert:false});
    if(up.error)throw up.error;
    var folder=currentFolderId();
    var ins=await sb.from('files').insert({name:f.name,ext:extOf(f.name),mime:f.type||'',size:f.size,path:path,folder_id:folder||null}).select().single();
    if(ins.error){await sb.storage.from(BUCKET).remove([path]);throw ins.error;}
    state.files.unshift(normFile(ins.data));renderAll();signThumbs();
    toast(t('uploaded',{name:f.name}));
  }catch(e){toast(errMsg(e),true);}
  finally{state.uploads=state.uploads.filter(function(u){return u!==item;});renderTray();}
}
async function handleFiles(list){
  if(!sb||!state.user)return;
  var arr=Array.prototype.slice.call(list);
  for(var i=0;i<arr.length;i++)await uploadOne(arr[i]);
}
async function download(f){
  try{
    var u=await signedUrl(f,120,{download:f.name});
    var a=document.createElement('a');a.href=u;a.rel='noopener';document.body.append(a);a.click();a.remove();
    toast(t('dlStart'));
  }catch(e){toast(t('dlFail',{msg:(e&&e.message)||String(e)}),true);}
}
async function openInTab(f){
  var w=window.open('about:blank','_blank');
  try{var u=await signedUrl(f,3600);if(w)w.location.href=u;else window.location.href=u;}
  catch(e){if(w)w.close();toast(errMsg(e),true);}
}
async function signThumbs(){
  var need=state.files.filter(function(f){return THUMBEXT[f.ext]&&!state.thumbs[f.path];}).map(function(f){return f.path;});
  for(var i=0;i<need.length;i+=50){
    var r=await sb.storage.from(BUCKET).createSignedUrls(need.slice(i,i+50),14400);
    if(r.error||!r.data)return;
    r.data.forEach(function(x){if(x.signedUrl&&x.path)state.thumbs[x.path]=x.signedUrl;});
  }
  if(need.length&&state.user)renderAll();
}
async function load(){
  state.loaded=false;renderAll();
  var r=await Promise.all([
    sb.from('files').select('*').order('created_at',{ascending:false}),
    sb.from('folders').select('*').order('name')
  ]);
  var err=r[0].error||r[1].error;if(err)toast(errMsg(err),true);
  state.files=(r[0].data||[]).map(normFile);
  state.folders=(r[1].data||[]).map(function(d){return {id:d.id,name:d.name};});
  state.loaded=true;renderAll();signThumbs();
}

/* ---------- auth ---------- */
function signIn(){
  return sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}}).then(function(r){if(r.error)toast(errMsg(r.error),true);});
}
function signOut(){
  return sb.auth.signOut().then(function(){closeSheet();});
}
function onSession(session){
  var user=session&&session.user||null;
  if(state.booted&&(user&&user.id)===(state.user&&state.user.id)){
    if(user)state.user=user;
    return;
  }
  state.booted=true;state.user=user;
  state.files=[];state.folders=[];state.thumbs={};state.urls={};state.loaded=false;state.view='all';state.q='';
  showShell();
  if(user)load();
}

/* ---------- wiring ---------- */
$('#l-en').addEventListener('click',function(){setLang('en');});
$('#l-bn').addEventListener('click',function(){setLang('bn');});
$('#addfolder').addEventListener('click',sheetNewFolder);
$('#signin').addEventListener('click',signIn);
$('#q').addEventListener('input',function(e){state.q=e.target.value;renderAll();});
document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){state.filter=c.getAttribute('data-f');renderAll();});});
$('#sort').addEventListener('change',function(e){state.sort=e.target.value;renderAll();});
$('#m-grid').addEventListener('click',function(){state.mode='grid';try{localStorage.setItem('aa-mode','grid');}catch(e){}renderAll();});
$('#m-list').addEventListener('click',function(){state.mode='list';try{localStorage.setItem('aa-mode','list');}catch(e){}renderAll();});
$('#pick').addEventListener('click',function(){$('#file').click();});
$('#file').addEventListener('change',function(e){var l=e.target.files;if(l&&l.length)handleFiles(l).then(function(){e.target.value='';});});
var dz=$('#drop'),dd=0;
dz.addEventListener('dragenter',function(e){e.preventDefault();dd++;dz.classList.add('over');});
dz.addEventListener('dragover',function(e){e.preventDefault();});
dz.addEventListener('dragleave',function(){dd=Math.max(0,dd-1);if(!dd)dz.classList.remove('over');});
dz.addEventListener('drop',function(e){e.preventDefault();dd=0;dz.classList.remove('over');if(e.dataTransfer&&e.dataTransfer.files.length)handleFiles(e.dataTransfer.files);});
window.addEventListener('dragover',function(e){e.preventDefault();});
window.addEventListener('drop',function(e){e.preventDefault();});

applyLang();$('#sort').value=state.sort;

function configured(){
  var u=cfg.SUPABASE_URL||'',k=cfg.SUPABASE_ANON_KEY||'';
  return !!(window.supabase&&u&&k&&u.indexOf('YOUR-')<0&&k.indexOf('YOUR-')<0);
}
if(configured()){
  sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  sb.auth.onAuthStateChange(function(_event,session){onSession(session);});
  sb.auth.getSession().then(function(r){onSession(r.data&&r.data.session);});
}else{
  state.booted=true;showShell();
}
})();
