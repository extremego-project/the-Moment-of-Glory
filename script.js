const menuToggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const backTop=document.querySelector(".back-top");window.addEventListener("scroll",()=>backTop.classList.toggle("visible",window.scrollY>500));backTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
const filters=document.querySelectorAll(".filter"),galleryItems=[...document.querySelectorAll(".gallery-item")];
filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(b=>b.classList.remove("active"));btn.classList.add("active");const filter=btn.dataset.filter;galleryItems.forEach(item=>item.hidden=filter!=="all"&&item.dataset.category!==filter)}));
const lightbox=document.querySelector("#lightbox"),lbImg=lightbox.querySelector("img"),lbCaption=lightbox.querySelector("figcaption");let activeImages=[];
function openLightbox(item){activeImages=galleryItems.filter(i=>!i.hidden);let index=activeImages.indexOf(item);function show(){const el=activeImages[index];lbImg.src=el.querySelector("img").src;lbImg.alt=el.querySelector("img").alt;lbCaption.textContent=el.dataset.caption||""}function prev(){index=(index-1+activeImages.length)%activeImages.length;show()}function next(){index=(index+1)%activeImages.length;show()}lightbox.hidden=false;show();lightbox.querySelector(".lightbox-prev").onclick=prev;lightbox.querySelector(".lightbox-next").onclick=next;lightbox.querySelector(".lightbox-close").onclick=closeLightbox;lightbox.onkeydown=e=>{if(e.key==="ArrowLeft")prev();if(e.key==="ArrowRight")next();if(e.key==="Escape")closeLightbox()};document.addEventListener("keydown",escapeHandler);lightbox.dataset.open="1"}
function closeLightbox(){lightbox.hidden=true;lightbox.dataset.open="";document.removeEventListener("keydown",escapeHandler)}
function escapeHandler(e){if(e.key==="Escape")closeLightbox()}
galleryItems.forEach(item=>item.addEventListener("click",()=>openLightbox(item)));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
const verses=[["For the earth shall be filled with the knowledge of the glory of the LORD, as the waters cover the sea.","HABAKKUK 2:14"],["But we all, with open face beholding as in a glass the glory of the Lord, are changed into the same image from glory to glory...","2 CORINTHIANS 3:18"],["Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee.","ISAIAH 60:1"]];
let verseIndex=0;function setVerse(i){verseIndex=(i+verses.length)%verses.length;const text=document.querySelector("#verse-text"),ref=document.querySelector("#verse-ref");text.style.opacity=0;setTimeout(()=>{text.textContent=verses[verseIndex][0];ref.innerHTML=verses[verseIndex][1]+' <span>·</span> KJV';document.querySelector("#verse-count").textContent=String(verseIndex+1).padStart(2,"0")+" / 03";text.style.opacity=1},180)}
document.querySelector("#verse-prev").addEventListener("click",()=>setVerse(verseIndex-1));document.querySelector("#verse-next").addEventListener("click",()=>setVerse(verseIndex+1));
document.querySelector("#registration-form").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const d=new FormData(form);const fields=[["Full name",d.get("name")],["Phone",d.get("phone")],["Email",d.get("email")||"Not provided"],["Church / Ministry",d.get("church")||"Not provided"],["City / Location",d.get("city")],["Message",d.get("message")||"None"]];const message="Hello Acts of God Global Mission, I would like to register my interest in The Moment of Glory.%0A%0A"+fields.map(([k,v])=>encodeURIComponent(k+": "+v)).join("%0A");document.querySelector("#form-status").textContent="Opening WhatsApp. Please review and send your registration message to the ministry.";window.open("https://wa.me/2348037007164?text="+message,"_blank","noopener")});


// Attendance portrait creator: all image processing happens locally in the visitor's browser.
(()=>{
  const nameField=document.querySelector("#attendee-name");
  const locationField=document.querySelector("#attendee-location");
  const photoField=document.querySelector("#attendee-photo");
  const previewImage=document.querySelector("#attendance-preview-image");
  const placeholder=document.querySelector("#attendance-photo-placeholder");
  const previewName=document.querySelector("#attendance-preview-name");
  const previewLocation=document.querySelector("#attendance-preview-location");
  const status=document.querySelector("#attending-status");
  const downloadButton=document.querySelector("#download-attendance");
  let portrait=null, objectUrl=null;

  nameField.addEventListener("input",()=>previewName.textContent=nameField.value.trim()||"Your Name");
  locationField.addEventListener("input",()=>previewLocation.textContent=locationField.value.trim()||"Your Location");
  photoField.addEventListener("change",()=>{
    const file=photoField.files&&photoField.files[0];
    if(!file)return;
    if(!file.type.startsWith("image/")){status.textContent="Please select an image file.";photoField.value="";return;}
    if(objectUrl)URL.revokeObjectURL(objectUrl);
    objectUrl=URL.createObjectURL(file);
    const img=new Image();
    img.onload=()=>{portrait=img;previewImage.src=objectUrl;placeholder.style.display="none";status.textContent="Photo added. Your attendance picture is ready to download.";};
    img.onerror=()=>{portrait=null;status.textContent="This picture could not be opened. Please try another image.";};
    img.src=objectUrl;
  });

  function fitCover(ctx,img,x,y,w,h){
    const scale=Math.max(w/img.width,h/img.height);
    const sw=w/scale,sh=h/scale;
    const sx=(img.width-sw)/2,sy=(img.height-sh)*0.28;
    ctx.drawImage(img,sx,sy,sw,sh,x,y,w,h);
  }
  function roundedRect(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function wrapCentered(ctx,text,x,y,maxWidth,lineHeight){
    const words=text.split(/\s+/);let line="",lines=[];
    for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;}
    if(line)lines.push(line);
    const maxLines=3;lines.slice(0,maxLines).forEach((ln,i)=>ctx.fillText(ln,x,y+i*lineHeight));
  }
  downloadButton.addEventListener("click",()=>{
    const name=nameField.value.trim(),location=locationField.value.trim();
    if(!name||!location){status.textContent="Please enter your full name and location before downloading.";(!name?nameField:locationField).focus();return;}
    if(!portrait){status.textContent="Please upload your full portrait picture before downloading.";photoField.focus();return;}
    const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=1500;
    const ctx=canvas.getContext("2d");
    const bg=ctx.createLinearGradient(0,0,1200,1500);bg.addColorStop(0,"#1a1025");bg.addColorStop(.58,"#392348");bg.addColorStop(1,"#170e21");
    ctx.fillStyle=bg;ctx.fillRect(0,0,1200,1500);
    ctx.strokeStyle="#c9a65e";ctx.lineWidth=12;ctx.strokeRect(25,25,1150,1450);
    ctx.strokeStyle="rgba(225,193,125,.7)";ctx.lineWidth=2;ctx.strokeRect(43,43,1114,1414);
    ctx.textAlign="center";ctx.fillStyle="#e6cb8e";ctx.font="600 25px Arial";ctx.fillText("ACTS OF GOD GLOBAL MISSION",600,95);
    ctx.fillStyle="#fff";ctx.font="600 72px Georgia";ctx.fillText("THE MOMENT OF GLORY",600,185);
    ctx.fillStyle="#d8b66d";ctx.font="24px Arial";ctx.fillText("THE GLORY MANDATE",600,225);
    const photoX=145,photoY=265,photoW=910,photoH=830;
    ctx.save();roundedRect(ctx,photoX,photoY,photoW,photoH,8);ctx.clip();fitCover(ctx,portrait,photoX,photoY,photoW,photoH);ctx.restore();
    ctx.strokeStyle="#d0ae69";ctx.lineWidth=8;roundedRect(ctx,photoX,photoY,photoW,photoH,8);ctx.stroke();
    ctx.fillStyle="#e2c47d";ctx.font="bold 24px Arial";ctx.fillText("I WILL BE ATTENDING",600,1160);
    ctx.fillStyle="#fff";ctx.font="44px Georgia";
    const copy=`I, ${name} from ${location} will be attending.`;
    wrapCentered(ctx,copy,600,1220,1000,58);
    ctx.fillStyle="#e3c47e";ctx.font="bold 36px Georgia";ctx.fillText("THE MOMENT OF GLORY '26",600,1380);
    ctx.fillStyle="#d7bd83";ctx.font="18px Arial";ctx.fillText("A DIVINE ENCOUNTER WITH HIS GLORY",600,1430);
    canvas.toBlob(blob=>{
      if(!blob){status.textContent="The picture could not be generated. Please try again.";return;}
      const url=URL.createObjectURL(blob),a=document.createElement("a");
      a.href=url;a.download="moment-of-glory-attendance.png";document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
      status.textContent="Your attendance picture has been downloaded. Share it with friends and family!";
    },"image/png");
  });
})();
