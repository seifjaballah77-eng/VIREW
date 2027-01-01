const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const auth=$("#authDialog");
$("#openAuth").addEventListener("click",()=>auth.showModal());
$("#sidebarLogin").addEventListener("click",()=>auth.showModal());
$("#avatarLogin").addEventListener("click",()=>auth.showModal());
$("#closeAuth").addEventListener("click",()=>auth.close());
const views={
home:{title:"الرئيسية",html:'<section class="welcome-card glass empty-state"><div class="welcome-symbol">V</div><p class="eyebrow">أهلاً بك في VIREW</p><h2>نبدأ مجتمعنا من هنا.</h2><p>لا توجد منشورات بعد، كن أول من يشارك.</p><button class="primary-btn" disabled>إنشاء أول منشور · قريباً</button></section>'},
explore:{title:"استكشاف",html:'<section class="screen-card glass empty-state"><div class="empty-icon">⌕</div><h2>مساحة الاستكشاف فارغة الآن</h2><p>ستظهر الحسابات والمنشورات العامة هنا عندما ينضم المستخدمون.</p></section>'},
reels:{title:"المقاطع",html:'<section class="screen-card glass empty-state"><div class="empty-icon">▷</div><h2>لا توجد مقاطع بعد</h2><p>نظام رفع وتشغيل الفيديو قيد التجهيز.</p><button class="soft-btn" disabled>قريباً</button></section>'},
communities:{title:"المجتمعات",html:'<section class="screen-card glass empty-state"><div class="empty-icon">◉</div><h2>أنشئ أول مجتمع</h2><p>لا توجد مجتمعات بعد. ستكون هذه المساحة لأعضاء VIREW الحقيقيين.</p><button class="soft-btn" disabled>إنشاء مجتمع · قريباً</button></section>'},
messages:{title:"الرسائل",html:'<section class="screen-card glass empty-state"><div class="empty-icon">✉</div><h2>لا توجد محادثات بعد</h2><p>ستعمل الرسائل بعد تفعيل الحسابات ونظام المحادثات الآمن.</p></section>'},
profile:{title:"ملفي الشخصي",html:'<section class="screen-card glass empty-state"><div class="empty-icon">♙</div><h2>ملفك الشخصي ينتظرك</h2><p>بعد إنشاء حسابك ستتمكن من إضافة اسمك وصورتك ونبذتك.</p><button class="soft-btn" data-open-auth>الحسابات · قريباً</button></section>'},
settings:{title:"الإعدادات",html:'<section class="screen-card glass empty-state"><div class="empty-icon">⚙</div><h2>الإعدادات الأساسية</h2><p>ستظهر إعدادات الحساب والخصوصية والإشعارات بعد تفعيل الحسابات.</p></section>'}
};
function showView(key){
 const view=views[key]||views.home;
 $("#viewTitle").textContent=view.title;
 $("#homeContent").hidden=key!=="home";
 $("#sectionContent").hidden=key==="home";
 if(key!=="home") $("#sectionContent").innerHTML=view.html;
 $$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===key));
 const authButton=$("[data-open-auth]");
 if(authButton) authButton.addEventListener("click",()=>auth.showModal());
}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#globalSearch").addEventListener("keydown",e=>e.preventDefault());
