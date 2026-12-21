/* Générateur de la musique du jeu (à lancer dans un navigateur) : renderMusic(false) = thème, renderMusic(true) = percussions de boss.
   Exporté en assets/music.mp3 et assets/music-boss.mp3 avec 0,5 s de marge de chaque côté. */
const MU={bpm:84,bars:16};
async function renderMusic(drums){
  const sr=44100,bt=60/MU.bpm,len=MU.bars*4*bt,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const c=new OC(1,Math.ceil(sr*len*2),sr),f=m=>440*Math.pow(2,(m-69)/12);
  const out=c.createGain(),dl=c.createDelay(1),fb=c.createGain(),wet=c.createGain();
  dl.delayTime.value=bt*.75;fb.gain.value=.32;wet.gain.value=drums?.06:.26;
  out.connect(c.destination);out.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(c.destination);
  const note=(t,m,d,type,v,a)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)};
  const box=(t,m,v)=>{note(t,m,1.5,'sine',v,.004);note(t,m+12,.7,'sine',v*.35,.003);note(t,m+24.1,.25,'sine',v*.12,.002)};
  const CH4=[[50,62,65,69],[46,62,65,70],[43,62,67,70],[45,61,64,69],[50,62,65,69],[41,60,65,69],[43,62,67,70],[45,61,64,67]];
  const MEL=[[[0,74],[1,77],[2,81],[3.5,79]],[[0,77],[2,74],[3,77]],[[0,79],[1,82],[2,81],[3,79]],[[0,81],[2,76],[3,73]],[[0,74],[1,77],[2,81],[3,86]],[[0,84],[2,81],[3,77]],[[0,82],[1,81],[2,79],[3,76]],[[0,73],[1,76],[2,69]]];
  const nz=c.createBuffer(1,sr*.2,sr),nd=nz.getChannelData(0);let sd=7;for(let i=0;i<nd.length;i++){sd=(sd*16807)%2147483647;nd[i]=sd/1073741823.5-1}
  const click=(t,fq,v,d)=>{const b=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();b.buffer=nz;q.type='bandpass';q.frequency.value=fq;q.Q.value=6;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);b.connect(q);q.connect(g);g.connect(out);b.start(t);b.stop(t+d+.01)};
  const tom=(t,v)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(52,t+.18);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+.32);o.connect(g);g.connect(out);o.start(t);o.stop(t+.34)};
  for(let bar=0;bar<MU.bars*2;bar++){
    const t0=bar*4*bt,b=bar%MU.bars,ch=CH4[b%8];
    if(drums){
      [0,1.5,2,3].forEach((x,i)=>tom(t0+x*bt,i%2?.3:.5));
      for(let i=0;i<8;i++)click(t0+i*bt/2,i%2?2600:1700,i%2?.55:.3,.05);
      for(let i=0;i<8;i++)note(t0+i*bt/2,ch[0],.3,'triangle',i%4?.09:.15,.005);
      if(b%4===3)[3.25,3.5,3.75].forEach(x=>click(t0+x*bt,2100,.6,.05));
    }else{
      ch.slice(1).forEach(m=>{const o=c.createOscillator(),g=c.createGain(),q=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f(m-12);q.type='lowpass';q.frequency.value=520;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.045,t0+bt*1.2);g.gain.setValueAtTime(.045,t0+bt*3);g.gain.linearRampToValueAtTime(0,t0+bt*4.6);o.connect(q);q.connect(g);g.connect(out);o.start(t0);o.stop(t0+bt*4.7)});
      note(t0,ch[0],bt*2,'triangle',.17,.02);note(t0+bt*2,ch[0]+7,bt*1.8,'triangle',.11,.02);
      [1,2,3,2,1,3,2,3].forEach((k,i)=>box(t0+i*bt/2,ch[k],i%4?.05:.075));
      const mb=b<8?b:b>=12?b-8:-1;if(mb>=0)MEL[mb].forEach(([x,m])=>box(t0+x*bt,m,.16));
    }
  }
  const r=await new Promise((ok,ko)=>{c.oncomplete=e=>ok(e.renderedBuffer);const p=c.startRendering();if(p&&p.then)p.then(ok,ko)});
  /* on garde la 2e moitié : les échos de la fin retombent sur le début, la boucle ne s'entend pas */
  const n=Math.round(sr*len),src=r.getChannelData(0),dst=c.createBuffer(1,n,sr);dst.getChannelData(0).set(src.subarray(n,Math.min(src.length,n*2)));return dst;
}
