const translations = {
  ru: {
    navAbout:"О бюро",navServices:"Услуги",navProjects:"Проекты",navContact:"Контакты",discuss:"Обсудить проект",
    heroEyebrow:"АРХИТЕКТУРНОЕ БЮРО · SAMARKAND",heroText:"Создаём пространства, в которых эстетика, функциональность и технологии становятся единым целым.",heroNote:"ФОРМА · ПРОСТРАНСТВО · БУДУЩЕЕ",
    aboutKicker:"О БЮРО",aboutTitle:"Архитектура —<br>это больше, чем<br><span>здания.</span>",aboutText:"ArchFuture — архитектурное бюро, ориентированное на создание современной и выразительной среды. Мы объединяем архитектурную мысль, точность проектирования и внимание к каждой детали.",founder:"Founder · Lead Architect",
    servicesKicker:"ЧТО МЫ ДЕЛАЕМ",servicesTitle:"От идеи<br>до <span>реальности.</span>",servicesLead:"Комплексный подход к проектированию — от первой концепции до целостного архитектурного образа.",service1:"Архитектурное проектирование",service2:"Проекты частных домов",service3:"Экстерьерный дизайн",service4:"Интерьерный дизайн",service5:"Архитектурные решения",
    projectsKicker:"ИЗБРАННЫЕ ПРОЕКТЫ",projectsTitle:"Пространства<br>с <span>характером.</span>",projectsLead:"Каждый проект начинается с идеи и развивается вокруг образа жизни, контекста и индивидуальности.",projectVilla:"Частная резиденция",projectVillaType:"Архитектура · Экстерьер",projectResidence:"Современная резиденция",projectResidenceType:"Архитектурная концепция",projectInterior:"Минималистичный интерьер",projectInteriorType:"Интерьер · Дизайн",portfolioNote:"Изображения представлены как визуальные референсы. Замените их фотографиями и рендерами реализованных проектов бюро.",
    manifestoKicker:"НАШ ПОДХОД",manifestoTitle:"Ощутите<br><em>будущее.</em>",manifestoText:"Мы проектируем не просто объекты. Мы формируем впечатления, сценарии жизни и пространства, которые остаются актуальными.",
    contactKicker:"СВЯЗАТЬСЯ С НАМИ",contactTitle:"Есть идея?<br><span>Создадим её.</span>",contactLead:"Расскажите о вашем проекте — обсудим архитектуру, задачи и возможные решения.",phoneLabel:"ТЕЛЕФОН / WHATSAPP",architectLabel:"ОСНОВАТЕЛЬ И ГЛАВНЫЙ АРХИТЕКТОР",whatsapp:"Написать в WhatsApp ↗",footerTag:"THE ARCHITECTURE OF THE FUTURE"
  },
  en: {
    navAbout:"About",navServices:"Services",navProjects:"Projects",navContact:"Contact",discuss:"Discuss a project",
    heroEyebrow:"ARCHITECTURE STUDIO · SAMARKAND",heroText:"We create spaces where aesthetics, functionality and technology become one.",heroNote:"FORM · SPACE · FUTURE",
    aboutKicker:"ABOUT THE STUDIO",aboutTitle:"Architecture is<br>more than<br><span>buildings.</span>",aboutText:"ArchFuture is an architecture studio focused on creating contemporary and expressive environments. We combine architectural thinking, design precision and attention to every detail.",founder:"Founder · Lead Architect",
    servicesKicker:"WHAT WE DO",servicesTitle:"From concept<br>to <span>reality.</span>",servicesLead:"A considered approach to design — from the first concept to a coherent architectural vision.",service1:"Architectural design",service2:"Private house design",service3:"Exterior design",service4:"Interior design",service5:"Architectural solutions",
    projectsKicker:"SELECTED PROJECTS",projectsTitle:"Spaces with<br><span>character.</span>",projectsLead:"Every project begins with an idea and evolves around lifestyle, context and individuality.",projectVilla:"Private residence",projectVillaType:"Architecture · Exterior",projectResidence:"Contemporary residence",projectResidenceType:"Architectural concept",projectInterior:"Minimalist interior",projectInteriorType:"Interior · Design",portfolioNote:"Images are visual references. Replace them with photography and renders of the studio’s completed projects.",
    manifestoKicker:"OUR APPROACH",manifestoTitle:"Experience<br><em>the future.</em>",manifestoText:"We design more than objects. We shape experiences, ways of living and spaces that stand the test of time.",
    contactKicker:"GET IN TOUCH",contactTitle:"Have an idea?<br><span>Let’s create it.</span>",contactLead:"Tell us about your project — let’s discuss the architecture, objectives and possible solutions.",phoneLabel:"PHONE / WHATSAPP",architectLabel:"FOUNDER & LEAD ARCHITECT",whatsapp:"Message on WhatsApp ↗",footerTag:"THE ARCHITECTURE OF THE FUTURE"
  }
};
let currentLang = "ru";
const langButton = document.getElementById("langSwitch");
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langButton.textContent = lang === "ru" ? "EN" : "RU";
}
langButton.addEventListener("click",()=>setLanguage(currentLang==="ru"?"en":"ru"));
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();
