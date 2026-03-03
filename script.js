const calendar=document.getElementById("calendar");
const today=new Date(); const year=today.getFullYear(); const month=today.getMonth();
const days=new Date(year,month+1,0).getDate();
for(let i=1;i<=days;i++){const d=document.createElement("div"); d.classList.add("day"); d.textContent=i; calendar.appendChild(d);}
const form=document.getElementById("activityForm"); const list=document.getElementById("activityList");
form.addEventListener("submit",(e)=>{e.preventDefault();const date=document.getElementById("activityDate").value; const text=document.getElementById("activityText").value;
const li=document.createElement("li"); li.textContent=`${date}: ${text}`; list.appendChild(li); form.reset();});
