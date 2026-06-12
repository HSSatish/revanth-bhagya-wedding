
const target = new Date('2026-08-26T21:00:00');
setInterval(()=>{
 const diff=target-new Date();
 const d=Math.floor(diff/86400000);
 const h=Math.floor(diff%86400000/3600000);
 const m=Math.floor(diff%3600000/60000);
 const s=Math.floor(diff%60000/1000);
 document.getElementById('countdown').innerText=`${d} Days ${h} Hours ${m} Minutes ${s} Seconds`;
},1000);
