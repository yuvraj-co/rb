let i=0;
const q=document.getElementById('q');
const b=document.getElementById('buttons');
const m=document.getElementById('msg');
function render(){
 if(i>=questions.length){
   q.innerHTML="🎉 You survived... SIKE! The questions loop forever ❤️";
   i=0;
 }
 const cur=questions[i];
 q.textContent=(i+1)+". "+cur[0];
 b.innerHTML="";
 cur[1].forEach((t,idx)=>{
   const bt=document.createElement('button');
   bt.textContent=t;
   bt.onclick=()=>{
      if(idx===cur[2]){
        m.innerHTML="✅ Correct! Achievement unlocked: Best Girlfriend ❤️";
      }else{
        m.innerHTML="🚨 Impossible answer detected. Reality has been repaired 😂";
      }
      i++;
      setTimeout(render,900);
   };
   b.appendChild(bt);
 });
}
render();
