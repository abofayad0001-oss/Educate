const WHATSAPP = "https://wa.me/201124908798";

/* ===== Scholarships Data ===== */
const scholarships = [
  {
    id:"turkey",
    title:"منحة الحكومة التركية",
    country:"تركيا",
    degree:"بكالوريوس",
    img:"https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
    details:[
      "تمويل كامل",
      "راتب شهري",
      "سكن جامعي",
      "تأمين صحي",
      "سنة لغة تركية",
      "تذكرة سفر"
    ]
  },
  {
    id:"russia",
    title:"منحة الحكومة الروسية",
    country:"روسيا",
    degree:"بكالوريوس",
    img:"https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
    details:[
      "دراسة مجانية",
      "سكن جامعي",
      "سنة لغة روسية",
      "قبول حكومي"
    ]
  },
  {
    id:"china",
    title:"منحة الحكومة الصينية",
    country:"الصين",
    degree:"ماجستير",
    img:"https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
    details:[
      "تمويل كامل",
      "راتب شهري",
      "سكن",
      "تأمين صحي",
      "دراسة باللغة الإنجليزية أو الصينية"
    ]
  },
  {
    id:"qatar",
    title:"منحة جامعة حمد بن خليفة",
    country:"قطر",
    degree:"ماجستير",
    img:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    details:[
      "تمويل كامل",
      "راتب شهري",
      "سكن عائلي",
      "تأمين صحي"
    ]
  },
  {
    id:"romania",
    title:"منحة رومانيا",
    country:"رومانيا",
    degree:"دكتوراه",
    img:"https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
    details:[
      "إعفاء رسوم",
      "سكن",
      "سنة لغة رومانية"
    ]
  }
];

/* ===== Elements ===== */
const cards=document.getElementById("cards");
const modal=document.getElementById("modal");
const modalContent=document.getElementById("modalContent");
const desired=document.getElementById("desiredScholarship");

/* ===== Render Scholarships ===== */
function render(list){
  cards.innerHTML="";
  list.forEach(s=>{
    cards.innerHTML+=`
      <div class="card">
        <img src="${s.img}">
        <div class="body">
          <h3>${s.title}</h3>
          <p>${s.country} – ${s.degree}</p>
          <button onclick="openDetails('${s.id}')">التفاصيل</button>
        </div>
      </div>
    `;
  });
}

/* ===== Details ===== */
function openDetails(id){
  const s=scholarships.find(x=>x.id===id);
  modal.style.display="flex";
  modalContent.innerHTML=`
    <h3>${s.title}</h3>
    <p><strong>الدولة:</strong> ${s.country}</p>
    <p><strong>الدرجة:</strong> ${s.degree}</p>
    <ul>${s.details.map(d=>`<li>${d}</li>`).join("")}</ul>
    <a href="${WHATSAPP}?text=أرغب في التقديم على ${s.title}" target="_blank">
      التقديم عبر واتساب
    </a>
  `;
}

/* ===== Close Modal ===== */
modal.onclick=e=>{
  if(e.target===modal) modal.style.display="none";
};

/* ===== Filters ===== */
function applyFilters(){
  const search=document.getElementById("search").value;
  const country=document.getElementById("country").value;
  const degree=document.getElementById("degree").value;

  const filtered=scholarships.filter(s=>
    (country==="all"||s.country===country)&&
    (degree==="all"||s.degree===degree)&&
    s.title.includes(search)
  );
  render(filtered);
}

/* ===== Populate Select ===== */
scholarships.forEach(s=>{
  desired.innerHTML+=`<option value="${s.title}">${s.title}</option>`;
});

/* ===== Form Submit ===== */
document.getElementById("applyForm").onsubmit=e=>{
  e.preventDefault();
  const msg=
  `الاسم: ${name.value}
الهاتف: ${phone.value}
الإيميل: ${email.value}
المنحة: ${desired.value}
ملاحظات: ${notes.value}`;
  window.open(`${WHATSAPP}?text=${encodeURIComponent(msg)}`);
};

/* ===== Scroll ===== */
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

/* ===== Init ===== */
render(scholarships);


