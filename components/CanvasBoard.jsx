'use client';
import {useEffect,useRef,useState} from 'react';

const COLORS=['#f2dce4','#d99bad','#b86b83','#ffffff','#d8c5a6','#9fb6a5','#9ca9c8','#241921'];
const STORAGE_KEY='little-world-canvas-gallery';

export default function CanvasBoard(){
  const canvasRef=useRef(null), drawing=useRef(false), last=useRef(null), history=useRef([]);
  const [color,setColor]=useState(COLORS[1]);
  const [size,setSize]=useState(6);
  const [tool,setTool]=useState('brush');
  const [saved,setSaved]=useState(0);
  const [gallery,setGallery]=useState([]);
  const [message,setMessage]=useState('Mulai gambar apa saja. Tidak harus bagus.');

  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas)return;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#fffafc';ctx.fillRect(0,0,canvas.width,canvas.height);
    try{const items=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');setSaved(items.length);setGallery(items)}catch{}
    history.current=[ctx.getImageData(0,0,canvas.width,canvas.height)];
  },[]);

  const point=(e)=>{const c=canvasRef.current,r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height}};
  const start=(e)=>{const c=canvasRef.current;c.setPointerCapture(e.pointerId);drawing.current=true;last.current=point(e);const ctx=c.getContext('2d');ctx.beginPath();ctx.arc(last.current.x,last.current.y,size/2,0,Math.PI*2);ctx.fillStyle=tool==='eraser'?'#fffafc':color;ctx.fill();};
  const move=(e)=>{if(!drawing.current)return;const p=point(e),ctx=canvasRef.current.getContext('2d');ctx.beginPath();ctx.moveTo(last.current.x,last.current.y);ctx.lineTo(p.x,p.y);ctx.lineWidth=tool==='eraser'?size*3:size;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=tool==='eraser'?'#fffafc':color;ctx.stroke();last.current=p;};
  const end=()=>{if(!drawing.current)return;drawing.current=false;const ctx=canvasRef.current.getContext('2d');history.current.push(ctx.getImageData(0,0,canvasRef.current.width,canvasRef.current.height));if(history.current.length>30)history.current.shift();};
  const undo=()=>{if(history.current.length<2){setMessage('Belum ada goresan yang bisa dibatalkan.');return;}history.current.pop();canvasRef.current.getContext('2d').putImageData(history.current[history.current.length-1],0,0);setMessage('Goresan terakhir dibatalkan.');};
  const clear=()=>{const c=canvasRef.current,ctx=c.getContext('2d');ctx.fillStyle='#fffafc';ctx.fillRect(0,0,c.width,c.height);history.current.push(ctx.getImageData(0,0,c.width,c.height));setMessage('Kanvas dibersihkan. Mulai lagi dari awal.');};
  const save=()=>{try{const item={id:Date.now(),date:new Date().toLocaleString('id-ID'),image:canvasRef.current.toDataURL('image/png')};const old=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');const updated=[item,...old].slice(0,12);localStorage.setItem(STORAGE_KEY,JSON.stringify(updated));setSaved(updated.length);setGallery(updated);setMessage('Gambar disimpan di perangkat ini.');}catch{setMessage('Penyimpanan penuh atau tidak tersedia. Coba unduh gambarnya.');}};
  const download=()=>{const a=document.createElement('a');a.download='gambar-kecilku.png';a.href=canvasRef.current.toDataURL('image/png');a.click();setMessage('Gambar diunduh ke perangkat.');};
  const skip=()=>{setMessage('Tidak disimpan. Gambarmu hanya ada di kanvas sampai halaman ditutup.');};
  const removeSaved=(id)=>{const updated=gallery.filter(x=>x.id!==id);localStorage.setItem(STORAGE_KEY,JSON.stringify(updated));setGallery(updated);setSaved(updated.length);setMessage('Gambar dihapus dari galeri perangkat.');};
  return <div className="canvas-game">
    <div className="canvas-intro"><p className="eyebrow">RUANG KREATIF</p><h2>Coret, gambar, atau tulis sesuatu.</h2><p className="muted">Bikin doodle, tulis pesan, gambar wajah absurd, atau apa pun yang lagi lewat di kepala. Kamu bebas menyimpannya atau membiarkannya pergi.</p></div>
    <div className="canvas-toolbar">
      <div className="tool-group"><span>WARNA</span>{COLORS.map(c=><button key={c} aria-label={'Pilih warna '+c} title="Pilih warna" className={'swatch '+(color===c?'chosen':'')} style={{background:c}} onClick={()=>{setColor(c);setTool('brush')}}/> )}</div>
      <div className="tool-group"><span>ALAT</span><button className={tool==='brush'?'tool-active':'tool'} onClick={()=>setTool('brush')}>Kuas</button><button className={tool==='eraser'?'tool-active':'tool'} onClick={()=>setTool('eraser')}>Penghapus</button></div>
      <div className="tool-group size-group"><label htmlFor="brush-size">UKURAN</label><input id="brush-size" type="range" min="2" max="22" value={size} onChange={e=>setSize(Number(e.target.value))}/></div>
      <div className="tool-group"><button className="tool" onClick={undo}>↶ Urungkan</button><button className="tool" onClick={clear}>Bersihkan</button></div>
    </div>
    <div className="drawing-paper"><canvas ref={canvasRef} width="900" height="560" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={end} aria-label="Kanvas untuk menggambar atau menulis"/></div>
    <div className="canvas-save-row"><p className="canvas-message" aria-live="polite">{message}</p><div className="action-row"><button className="ghost-button" onClick={skip}>Jangan simpan</button><button className="ghost-button" onClick={download}>Unduh gambar</button><button className="button" onClick={save}>Simpan gambar</button></div></div>
    <p className="muted tiny">Tersimpan di perangkat ini: {saved} gambar. Penyimpanan lokal tidak otomatis berpindah ke perangkat lain. Kalau memilih “Jangan simpan”, gambar tidak dimasukkan ke galeri.</p>
    {gallery.length>0&&<section className="canvas-gallery"><div className="section-head"><div><p className="eyebrow">GALERI PRIBADI</p><h3>Gambar yang kamu simpan</h3></div></div><div className="canvas-gallery-grid">{gallery.map(item=><article className="canvas-gallery-item" key={item.id}><img src={item.image} alt="Gambar yang disimpan"/><small>{item.date}</small><button className="text-button" onClick={()=>removeSaved(item.id)}>Hapus dari galeri</button></article>)}</div></section>}
  </div>;
}
