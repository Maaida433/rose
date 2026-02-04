let role="";
const roleBox=document.getElementById("roleBox");
const classroom=document.getElementById("classroom");

function setRole(r){
  role=r;
  roleBox.classList.add("hidden");
  classroom.classList.remove("hidden");
  roleText.textContent="Logged in as: "+role;

  if(role==="Student"){
    announceInput.disabled=true;
  }
}

//Announcements 
function postAnnouncement(){
  if(role!=="Teacher"){
    alert("Only teacher can post!");
    return;
  }
  if(!announceInput.value)return;
  const li=document.createElement("li");
  li.textContent=announceInput.value;
  announceList.appendChild(li);
  announceInput.value="";
}

//Chat 
function sendMessage(){
  if(!chatInput.value)return;
  const p=document.createElement("p");
  p.textContent=role+": "+chatInput.value;
  chatBox.appendChild(p);
  chatInput.value="";
  chatBox.scrollTop=chatBox.scrollHeight;
}

// Assignment 
function uploadFile(){
  const file=fileInput.files[0];
  if(!file)return;
  const li=document.createElement("li");
  li.textContent=file.name;
  fileList.appendChild(li);
}

// Whiteboard 
const canvas=document.getElementById("board");
const ctx=canvas.getContext("2d");
let draw=false;

canvas.onmousedown=()=>{
  if(role!=="Teacher")return;
  draw=true;
};

canvas.onmouseup=()=>draw=false;

canvas.onmousemove=(e)=>{
  if(!draw || role!=="Teacher")return;
  ctx.fillStyle="#667eea";
  ctx.beginPath();
  ctx.arc(e.offsetX,e.offsetY,3,0,Math.PI*2);
  ctx.fill();
};

function clearBoard(){
  if(role!=="Teacher")return;
  ctx.clearRect(0,0,canvas.width,canvas.height);
}