// anone 共通データと部品（トップ・SONGS・WORKS・ABOUT）
const ROOT=document.documentElement.dataset.root,ASSETS=document.documentElement.dataset.assets;
const $=s=>document.querySelector(s),J=ASSETS+'img/jackets/',L='https://linkco.re/',SC='https://soundcloud.com/anone-5/',Y='https://www.youtube.com/';
// 作品：[タイトル, 種類, 発売日, ジャケット, リンク, 説明]
const songs=[
 ['ラテン・テンプラ','Single','2025.07.25',J+'latin-tempura.jpg',L+'qNrXSEq4?lang=ja','最新シングル'],
 ['ひょっこりクリスマス','Mini album','2022.12.17',J+'hyokkori-christmas.jpg',L+'Pcxx2X6N?lang=ja','クリスマスソング5曲入りミニアルバム'],
 ['夏に間に合わない','Album','2021.11.20',J+'natsu-ni-maniawanai.jpg',L+'1uQTZ9MD?lang=ja','夏や海をテーマにした17曲入りアルバム'],
 ['Paris-Tokyo Single Club Vol.3','Split 7inch','2018.11.30',J+'paris-tokyo-single-club-3.jpg',SC+'onomatopee-paris-tokyo-single-club-vol3','第三弾に新曲「Onomatopee」で参加（B：東京面）'],
 ['food beat','Mini album','2017.11.11',J+'food-beat-new.jpg',L+'fHaGa4US?lang=ja','食べ物をテーマにした6曲入りミニアルバム'],
 ['プリズムサイダー','1st album','2016.04.13',J+'prism-cider.jpg',L+'vN3Ua0G2?lang=ja','アナログサウンドの10曲入り1stアルバム']];
const bgm=[['Lemon','YouTube','https://youtu.be/s7QzCHmRE00'],['cheese tarte','YouTube','https://youtu.be/maZA1gEJCog'],...['sewing:sewing-bgm','stars:stars','switch:switch','Ohajiki:ohajiki','play room:play-room','laboratory:laboratory'].map(v=>{const[t,u]=v.split(':');return[t,'SoundCloud',SC+u]})];
// 制作実績：[年, タイトル, トップでの短い説明, 一覧での説明, リンク]
const works=[
 ['2022','こたつであいす / SQUID','作詞','作詞',L+'7AqSprQV?lang=ja'],
 ['2018','ロジカルノート CM song「ロジカル始業式」','作曲・編曲','ナカバヤシ株式会社 WEB＆店頭限定動画／作曲・編曲',SC+'web-cm-song-2018'],
 ['2018','Paris-Tokyo Single Club Vol.3','新曲「Onomatopee」で参加','スプリット7inch 第三弾に新曲「Onomatopee」で参加（B：東京面）',SC+'onomatopee-paris-tokyo-single-club-vol3']];
const card=([t,a,b,img,url,d],full)=>`<li><a class="card" href="${url}" target="_blank" rel="noopener"><div class="th"><img src="${img}" alt="" loading="lazy"></div><h3><mark>${t}</mark></h3>${full===true?`<p class="desc">${d}</p>`:''}<div class="meta"><span>${b}</span><span class="tag">${a}</span></div></a></li>`;
const row=([y,t,d,,u])=>`<a class="row" href="${u}" target="_blank" rel="noopener"><time>${y}</time><h3><mark>${t}</mark></h3><p>${d}</p></a>`;
const fillMail=()=>{const m=$('#mail');if(m){const a=['aaannnooonnneee','gmail.com'].join('@');m.textContent=a;m.href='mailto:'+a}};
// 下層ページのヘッダー：最初は全部、下へ進むと今のページだけ。上に近づくか、残った丸をタップすると全部出る
const pageNav=()=>{
  const nav=$('nav'),touch=matchMedia('(hover:none)').matches;let near=false,tapped=false,focus=false;
  const draw=()=>nav.classList.toggle('open',scrollY<160||near||tapped||focus);
  addEventListener('scroll',()=>{tapped=false;draw()},{passive:true});
  addEventListener('pointermove',e=>{if(touch||e.pointerType!=='mouse')return;const n=e.clientY<(near?120:92);if(n!==near){near=n;draw()}});
  document.documentElement.addEventListener('pointerleave',()=>{near=false;draw()});
  nav.addEventListener('focusin',e=>{focus=e.target.matches(':focus-visible');draw()});nav.addEventListener('focusout',()=>{focus=false;draw()});
  nav.addEventListener('click',e=>{const a=e.target.closest('[aria-current]');if(!a)return;e.preventDefault();if(nav.classList.contains('open'))scrollTo({top:0,behavior:'smooth'});else{e.stopPropagation();tapped=true;draw()}});
  document.addEventListener('click',e=>{if(tapped&&!nav.contains(e.target)){tapped=false;draw()}});
  draw();
};
