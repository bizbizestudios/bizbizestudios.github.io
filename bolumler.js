// Bölüm listesi. İki sayfa da bunu kullanır.
// Yayınlanan bölümler ve yalnızca bir sonraki bölüm görünür. En yeni en üsttedir.
// video: bölümün YouTube bağlantısı. Boşsa düğme kanala gider.
{
  const KANAL='https://www.youtube.com/@bizbize.studios';
  const liste=[
    {no:1,ad:'Yazıyor...',yayin:'2027-01-10T00:00:00+03:00',gun:'10 Ocak Pazar',video:'',
     ozet:'Üç buluşma, sıfır kusur. Sonra on dakika boyunca “yazıyor...” ve hiç gelmeyen bir mesaj.'},
    {no:2,ad:'Sormadan Geldi',yayin:'2027-01-17T00:00:00+03:00',gun:'17 Ocak Pazar',video:'',
     ozet:'Deniz kenarında bir masa, dokuz tabak meze ve Elif’e hiç sorulmadan söylenen bir levrek.'}
  ];
  const simdi=Date.now(),cikti=b=>Date.parse(b.yayin)<=simdi;
  const cikan=liste.filter(cikti),siradaki=liste.find(b=>!cikti(b));
  const gorunen=[...cikan,...(siradaki?[siradaki]:[])].reverse();
  const kutu=document.getElementById('bolumler'),h=kutu.dataset.baslik,sinir=+kutu.dataset.sinir||Infinity;
  kutu.classList.toggle('tek',Math.min(gorunen.length,sinir)===1);
  kutu.innerHTML=gorunen.slice(0,sinir).map(b=>{
    const c=cikti(b),adres=c&&b.video||KANAL;
    return `<article><a class="kapak" href="${adres}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/bolum-${b.no}.jpg" alt="">${c?'':'<span>Yakında</span>'}</a>
      <div><${h}>${b.ad}</${h}><time datetime="${b.yayin}">${c?b.gun:b.gun+' YouTube’da'}</time><p>${b.ozet}</p>
      <a class="dugme" href="${adres}" target="_blank" rel="noopener" aria-label="${b.no}. bölüm, ${b.ad}: ${c?'şimdi izle':'abone ol, kaçırma'}">${c?'Şimdi izle':'Abone ol, kaçırma'}</a></div></article>`;
  }).join('');
  const tum=document.getElementById('tum');
  if(tum)tum.hidden=gorunen.length<2;
}
