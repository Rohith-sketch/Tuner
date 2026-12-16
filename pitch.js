function detectPitch(b,sr){
  let r=0;for(const v of b)r+=v*v;
  if(Math.sqrt(r/b.length)<0.006)return null;
  const max=Math.floor(sr/60),min=Math.floor(sr/1200),W=b.length-max,d=new Float32Array(max+1);
  let sum=0;d[0]=1;
  for(let t=1;t<=max;t++){let s=0;for(let i=0;i<W;i++){const x=b[i]-b[i+t];s+=x*x}sum+=s;d[t]=sum?s*t/sum:1}
  let m=1;for(let t=min;t<max;t++)if(d[t]<m)m=d[t];
  if(m>0.3)return null;
  const limit=Math.min(m+0.08,0.35);let T=min;
  while(T<max-1&&d[T]>=limit)T++;
  while(T+1<max&&d[T+1]<d[T])T++;
  const a=d[T-1],c=d[T+1],k=a+c-2*d[T];
  return sr/(T+(k?(a-c)/(2*k):0));
}
function makeTracker(){
  let cur=0,pend=[],hist=[];
  const near=(x,y,w)=>Math.abs(Math.log2(x/y))<w,med=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
  return{reset(){cur=0;pend=[];hist=[]},push(f){
    let g=f;
    if(cur)for(const k of[2,3,4])if(near(f,cur*k,.035))g=f/k;
    if(cur&&near(g,cur,.06)){
      pend=[];hist.push(g);if(hist.length>9)hist.shift();
      return cur+=(med(hist)-cur)*.25;
    }
    pend.push(f);if(pend.length>(cur?6:4))pend.shift();
    if(pend.length>=(cur?6:4)&&pend.every(x=>near(x,med(pend),.04))){cur=med(pend);hist=[...pend];pend=[]}
    return cur||null;
  }};
}
