// Bölüm listesi. Türkçe ve İngilizce sayfalar bunu kullanır. en: [ad, gün, özet]
// Yayınlanan bölümler ve yalnızca bir sonraki bölüm görünür. En yeni en üsttedir.
// video: bölümün YouTube bağlantısı. Boşsa düğme kanala gider.
{
  const KANAL='https://www.youtube.com/@bizbize.studios';
  const en=document.documentElement.lang==='en';
  const liste=[
    {no:1,ad:'Yazıyor...',yayin:'2027-01-10T00:00:00+03:00',gun:'10 Ocak Pazar',video:'',
     ozet:'Üç buluşma, sıfır kusur. Sonra on dakika boyunca “yazıyor...” ve hiç gelmeyen bir mesaj.',
     en:['Typing...','Sunday, January 10','Three dates, zero flaws. Then ten minutes of “typing...” and a message that never came.']},
    {no:2,ad:'Sormadan Geldi',yayin:'2027-01-17T00:00:00+03:00',gun:'17 Ocak Pazar',video:'',
     ozet:'Deniz kenarında bir masa, dokuz tabak meze ve Elif’e hiç sorulmadan söylenen bir levrek.',
     en:['Nobody Asked','Sunday, January 17','A table by the sea, nine plates of meze, and a sea bass nobody asked Elif about.']}
  ];
  const dugme=c=>en?(c?'Watch now':'Subscribe and don’t miss it'):(c?'Şimdi izle':'Abone ol, kaçırma');
  const simdi=Date.now(),cikti=b=>Date.parse(b.yayin)<=simdi;
  const cikan=liste.filter(cikti),siradaki=liste.find(b=>!cikti(b));
  const gorunen=[...cikan,...(siradaki?[siradaki]:[])].reverse();
  const kutu=document.getElementById('bolumler'),h=kutu.dataset.baslik,sinir=+kutu.dataset.sinir||Infinity;
  kutu.classList.toggle('tek',Math.min(gorunen.length,sinir)===1);
  kutu.innerHTML=gorunen.slice(0,sinir).map(b=>{
    const [ad,gun,ozet]=en?b.en:[b.ad,b.gun,b.ozet];
    const c=cikti(b),adres=c&&b.video||KANAL;
    return `<article><a class="kapak" href="${adres}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${en?`../assets/bolum-${b.no}-en`:`assets/bolum-${b.no}`}.jpg" alt="">${c?'':`<span>${en?'Coming soon':'Yakında'}</span>`}</a>
      <div><${h}>${ad}</${h}><time datetime="${b.yayin}">${c?gun:gun+(en?' on YouTube':' YouTube’da')}</time><p>${ozet}</p>
      <a class="dugme" href="${adres}" target="_blank" rel="noopener" aria-label="${en?'Episode '+b.no:b.no+'. bölüm'}, ${ad}: ${dugme(c)}">${dugme(c)}</a></div></article>`;
  }).join('');
  const tum=document.getElementById('tum');
  if(tum)tum.hidden=gorunen.length<2;
}
