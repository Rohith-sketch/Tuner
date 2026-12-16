function detectPitch(b,sr){
  let r=0;for(const v of b)r+=v*v;
  if(Math.sqrt(r/b.length)<0.006)return null;
  const max=Math.floor(sr/60),min=Math.floor(sr/1200),W=b.length-max,d=new Float32Array(max+1);
  let sum=0;d[0]=1;
  for(let t=1;t<=max;t++){let s=0;for(let i=0;i<W;i++){const x=b[i]-b[i+t];s+=x*x}sum+=s;d[t]=sum?s*t/sum:1}
  let T=-1;
  for(let t=min;t<max;t++)if(d[t]<0.12){while(t+1<max&&d[t+1]<d[t])t++;T=t;break}
  if(T<0){let m=1;for(let t=min;t<max;t++)if(d[t]<m){m=d[t];T=t}if(m>0.25)return null}
  const a=d[T-1],c=d[T+1],k=a+c-2*d[T];
  return sr/(T+(k?(a-c)/(2*k):0));
}
