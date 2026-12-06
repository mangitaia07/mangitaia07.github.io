(() => {
  const translations = {
    '☰ Мәзір':['☰ Меню','☰ Menu'], 'Біз туралы':['О нас','About'], 'Кеңестер':['Советы','Tips'],
    'Ауа райы':['Погода','Weather'], 'Викторина':['Викторина','Quiz'], 'Эко-тапсырма':['Эко-задание','Eco challenge'], 'Байланыс':['Контакты','Contact'],
    '▶ Бейнені ойнату':['▶ Воспроизвести видео','▶ Play video'], 'Eco Unity · Климатқа дайындық':['Eco Unity · Готовность к климатическим изменениям','Eco Unity · Climate readiness'],
    'Климат үшін бірге әрекет етейік.':['Давайте действовать вместе ради климата.','Let’s act together for the climate.'],
    'Бір планета, ортақ мақсат. Климат өзгерістеріне бірге дайындалайық.':['Одна планета, общая цель. Вместе подготовимся к изменению климата.','One planet, one shared goal. Let’s prepare for climate change together.'],
    'Біздің тәсіліміз':['Наш подход','Our approach'], 'Біз қалай көмектесеміз':['Как мы помогаем','How we help'],
    'Климатқа дайындық туралы ақпаратпен бөлісіп, табиғатқа ұқыпты қарауға шақырамыз.':['Мы делимся информацией о подготовке к изменению климата и призываем бережно относиться к природе.','We share information about climate preparedness and encourage care for nature.'],
    'Климатқа дайындық':['Готовность к изменению климата','Climate preparedness'],
    'Табиғи құбылыстарға алдын ала дайын болайық.':['Подготовимся к природным явлениям заранее.','Let’s prepare for natural events in advance.'],
    'Ауа райы картасы':['Карта погоды','Weather map'], 'Ауа райы викторинасы':['Викторина о погоде','Weather quiz'], 'Интерактивті эко-тапсырма':['Интерактивное эко-задание','Interactive eco challenge'],
    'Су тасқыны':['Наводнение','Flood'], 'Жергілікті ескертулерді қадағалап, қауіпсіз жерге көшу жоспарын алдын ала ойластырыңыз.':['Следите за местными предупреждениями и заранее продумайте план эвакуации.','Follow local alerts and plan a safe evacuation in advance.'],
    'Аптап ыстық':['Сильная жара','Extreme heat'], 'Су ішіп, күннің ең ыстық уақытында көлеңкеде болуға тырысыңыз.':['Пейте воду и старайтесь оставаться в тени в самое жаркое время дня.','Drink water and stay in the shade during the hottest part of the day.'],
    'Құрғақшылық':['Засуха','Drought'], 'Суды үнемді пайдаланып, жергілікті нұсқауларды қадағалаңыз.':['Экономьте воду и следуйте местным рекомендациям.','Conserve water and follow local guidance.'],
    'Бірге әрекет етейік':['Давайте действовать вместе','Let’s act together'], 'Сұрағыңыз болса, бізге хабарласыңыз.':['Если у вас есть вопросы, свяжитесь с нами.','If you have questions, contact us.'],
    'Хабарлама жіберу':['Отправить сообщение','Send a message'], 'Телефон':['Телефон','Phone'], 'Электрондық пошта':['Электронная почта','Email'],
    'Ақтау, Маңғыстау облысы, Қазақстан':['Актау, Мангистауская область, Казахстан','Aktau, Mangystau Region, Kazakhstan'],
    '© 2026 Eco Unity · Климатқа дайындық':['© 2026 Eco Unity · Готовность к изменению климата','© 2026 Eco Unity · Climate preparedness'], '↑ Басты бетке өту':['↑ На главную','↑ Back to top'],
    '🌱 Интерактивті эко-тапсырма':['🌱 Интерактивное эко-задание','🌱 Interactive eco challenge'], 'Жерді бірге құтқарайық!':['Спасём Землю вместе!','Let’s save the Earth together!'],
    'Өзің жасайтын пайдалы әрекетті таңда.\n      Жауапты басқанда, соған арналған бейне шығады.':['Выбери полезное действие. Нажми на ответ, чтобы посмотреть видео.','Choose a helpful action. Select an answer to watch its video.'],
    'Велосипедпен жүремін немесе қоғамдық көлік қолданамын':['Езжу на велосипеде или пользуюсь общественным транспортом','I ride a bike or use public transport'],
    'Ағаш отырғызамын және өсімдіктерді қорғаймын':['Сажаю деревья и защищаю растения','I plant trees and protect plants'], 'Суды үнемдеймін':['Экономлю воду','I conserve water'],
    'Қоқысты сұрыптаймын':['Сортирую отходы','I sort waste'], 'Электр энергиясын үнемдеймін':['Экономлю электроэнергию','I save electricity']
  };
  const titles = {
    'Велосипед және экологиялық көлік':['Велосипед и экологичный транспорт','Cycling and sustainable transport'], 'Ағаш отырғызу':['Посадка деревьев','Planting trees'],
    'Суды үнемдеу':['Экономия воды','Saving water'], 'Қоқысты сұрыптау':['Сортировка отходов','Sorting waste'], 'Электр энергиясын үнемдеу':['Экономия электроэнергии','Saving electricity']
  };
  const textNodes=[];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()) { const node=walker.currentNode, original=node.nodeValue.trim(); if(translations[original]) textNodes.push([node,original]); }
  const choices=[...document.querySelectorAll('.choice')].map(el=>[el,el.dataset.title]);
  const selector=document.getElementById('language-selector');
  selector.setAttribute('role','group'); selector.setAttribute('aria-label','Language / Тіл / Язык');
  const buttons=['kk','ru','en'].map((lang,i)=>{const b=document.createElement('button');b.type='button';b.textContent=['ҚАЗ','РУС','ENG'][i];b.addEventListener('click',()=>change(lang));selector.append(b);return b});
  function change(lang){
    if(!['kk','ru','en'].includes(lang)) lang='kk';
    localStorage.setItem('ecoLanguage',lang); document.documentElement.lang=lang;
    const n=lang==='ru'?0:1;
    textNodes.forEach(([node,original])=>{node.nodeValue=lang==='kk'?original:translations[original][n]});
    choices.forEach(([el,original])=>{el.dataset.title=lang==='kk'?original:titles[original][n]});
    const active=document.querySelector('.choice.selected'); if(active && document.querySelector('#videoModal.show')) document.getElementById('videoTitle').textContent=active.dataset.title;
    const close=document.getElementById('closeVideo');if(close)close.setAttribute('aria-label',({kk:'Жабу',ru:'Закрыть',en:'Close'})[lang]);
    document.title=({'kk':'Eco Unity — Климатқа дайындық','ru':'Eco Unity — Готовность к изменению климата','en':'Eco Unity — Climate preparedness'})[lang];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(['kk','ru','en'][i]===lang)));
  }
  change(localStorage.getItem('ecoLanguage')||'kk');
})();
