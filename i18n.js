const labels = {
 'title':['Rover Lab · Explorateur Arduino','Rover Lab · مستكشف أردوينو'],
 'header span':['Explorateur de robot Arduino','مستكشف روبوت أردوينو'],
 '#help':['Commandes','التحكم'],
 '#intro small':['MODÈLE / 01','النموذج / 01'],
 'h1':['Robot Arduino','عربة أردوينو'],
 '#intro div':['Robot à quatre roues motrices qui évite les obstacles','روبوت رباعي الدفع يتجنب العوائق'],
 '#explode':['Vue éclatée','تفكيك'],
 '#xray':['Rayons X','الأشعة السينية'],
 '#spin':['Rotation auto','دوران تلقائي'],
 '#step':['Étape suivante','الخطوة التالية'],
 '#restart':['Recommencer','إعادة البدء'],
 'aside:first-of-type h2':['Composants','المكوّنات'],
 '#lesson small':['SIMULATION EN DIRECT','محاكاة مباشرة'],
 '.meter:first-of-type':['Distance mesurée','المسافة المقاسة'],
 'progress + p':['Arrêt à 25 cm ou moins','التوقف عند 25 سم أو أقل'],
 'label':['Inverser le parcours et recommencer','عكس المسار وإعادة البدء'],
 'h3':['Comment le robot décide','كيف يتخذ الروبوت قراره'],
 'li:nth-child(1)':['Avancer tant que la voie est libre.','يتقدم ما دام الطريق سالكًا.'],
 'li:nth-child(2)':['Freiner au seuil de 25 cm.','يتوقف عند بلوغ مسافة 25 سم.'],
 'li:nth-child(3)':['Mesurer la distance à gauche.','يقيس المسافة إلى اليسار.'],
 'li:nth-child(4)':['Mesurer la distance à droite.','يقيس المسافة إلى اليمين.'],
 'li:nth-child(5)':['Pivoter du côté le plus dégagé.','يدور نحو الجهة الأوسع.'],
 'ol + p':['Un capteur à ultrasons mesure le temps de retour de l’écho. Distance = vitesse du son × durée de l’aller-retour ÷ 2. L’impulsion fait un aller-retour.','يقيس حساس الموجات فوق الصوتية زمن عودة الصدى. المسافة = سرعة الصوت × زمن الرحلة ÷ 2 لأن النبضة تقطع المسافة ذهابًا وإيابًا.'],
 '#lesson p:last-child':['Cette simulation utilise un seul rayon et une échelle indicative. Les échos réels peuvent varier.','تستخدم المحاكاة شعاعًا واحدًا ومقياسًا تقريبيًا. قد تختلف الأصداء في الواقع.'],
 '#close':['Fermer','إغلاق'],
 'dialog h2':['Commandes du robot','أدوات التحكم'],
 'dialog p:nth-of-type(1)':['« Voir la démo » lance la simulation. « Étape suivante » avance jusqu’à la prochaine décision et met la simulation en pause. Faites glisser pour changer l’angle de vue.','اختر «عرض التجربة» لبدء المحاكاة. ينقل زر «الخطوة التالية» الروبوت إلى القرار التالي ثم يوقف المحاكاة مؤقتًا. اسحب لتغيير زاوية الرؤية.'],
 'dialog p:nth-of-type(2)':['Faites glisser pour tourner autour du robot. Utilisez la molette ou pincez pour zoomer. Sélectionnez une pièce sur le robot ou dans la liste pour l’examiner. Sélectionnez-la à nouveau pour la désélectionner.','اسحب للدوران حول الروبوت. استخدم عجلة الفأرة أو إصبعين للتكبير والتصغير. اختر قطعة من الروبوت أو القائمة لفحصها، ثم اخترها مجددًا لإلغاء التحديد.'],
 'dialog p:nth-of-type(3)':['« Vue éclatée » sépare les éléments. « Rayons X » rend le châssis translucide. Utilisez l’œil pour masquer ou afficher une pièce.','يفصل زر «تفكيك» الأجزاء، وتجعل «الأشعة السينية» الهيكل شبه شفاف. استخدم رمز العين لإخفاء أي قطعة أو إظهارها.'],
 'dialog p:nth-of-type(4)':['La flèche courbe rétablit le modèle et la vue initiale. Ce modèle simplifié omet les câbles et certaines fixations.','يعيد السهم المنحني النموذج والكاميرا إلى وضعهما الأصلي. لا يظهر هذا النموذج المبسط الأسلاك وبعض قطع التثبيت.']
}
const titles = {
 full:['Plein écran','ملء الشاشة'], plus:['Zoom avant','تكبير'],
 minus:['Zoom arrière','تصغير'], home:['Réinitialiser la vue','إعادة ضبط العرض']
}
const picker=document.getElementById('language')
const bindings=[]
function bind(node,prop,translations){
 const values=[node[prop],...translations]
 bindings.push(()=>node[prop]=values[picker.selectedIndex])
}
for(const [selector,translations] of Object.entries(labels)){
 const element=document.querySelector(selector)
 const node=[...element.childNodes].find(n=>n.nodeType===3 && n.data.trim())
 bind(node,'data',translations)
}
for(const [id,translations] of Object.entries(titles))bind(document.getElementById(id),'title',translations)
bind(document.getElementById('left').previousSibling,'data',['Gauche','يسار'])
bind(document.getElementById('right').previousSibling,'data',['Droite','يمين'])
export const tr=(en,fr,ar)=>[en,fr,ar][picker.selectedIndex]
export function initLanguage(refresh){
 try{picker.value=localStorage.getItem('rover-language') || 'en'}catch{}
 if(!picker.value)picker.value='en'
 function apply(){
  document.documentElement.lang=picker.value
  document.documentElement.dir=picker.value==='ar'?'rtl':'ltr'
  picker.setAttribute('aria-label',tr('Language','Langue','اللغة'))
  bindings.forEach(render=>render())
  document.getElementById('help').setAttribute('aria-label',tr('Controls','Commandes','التحكم'))
 }
 apply()
 picker.onchange=()=>{
  apply()
  refresh()
  try{localStorage.setItem('rover-language',picker.value)}catch{}
 }
}
const french=[
 ['Arduino Uno','La carte Uno exécute le programme du robot. Elle lit les distances et indique au pilote des moteurs quand avancer, s’arrêter ou tourner.'],
 ['Capteur à ultrasons','Le HC-SR04 émet une impulsion et écoute son écho. Divisez la durée de l’aller-retour par deux puis multipliez par la vitesse du son.'],
 ['Servomoteur','Un petit servomoteur oriente le capteur à gauche et à droite pendant que les roues restent immobiles.'],
 ['Pilote des moteurs','Un double pont en H commande l’alimentation des moteurs. Chaque canal contrôle un côté. La différence de vitesse permet de tourner.'],
 ['Bloc de piles','Deux piles fournissent l’énergie. Les circuits nécessitent une alimentation régulée et une masse commune avec le pilote des moteurs.'],
 ['Motoréducteurs','Quatre réducteurs ralentissent les arbres et augmentent le couple aux roues. Les moteurs d’un même côté travaillent ensemble.'],
 ['Roues','Les bandes de roulement en caoutchouc adhèrent au sol. Quand les deux côtés tournent en sens opposés, le robot pivote sur place.'],
 ['Châssis','Deux plateaux portent les circuits au-dessus de la transmission. Activez « Rayons X » pour voir les piles entre les plateaux.']
]
const arabic=[
 ['أردوينو أونو','تشغّل لوحة أونو برنامج الروبوت. تقرأ المسافات وتوجّه دارة قيادة المحركات للتحرك أو التوقف أو الانعطاف.'],
 ['حساس الموجات فوق الصوتية','يرسل الحساس HC-SR04 نبضة وينتظر صداها. اقسم زمن الذهاب والإياب على اثنين ثم اضرب الناتج في سرعة الصوت.'],
 ['محرك سيرفو','يدير محرك صغير حساس المسافة يمينًا ويسارًا بينما تبقى العجلات ثابتة.'],
 ['دارة قيادة المحركات','يتحكم جسر H مزدوج في تغذية المحركات. تتحكم كل قناة في جانب واحد، فينعطف الروبوت بتغيير السرعة بين الجانبين.'],
 ['حزمة البطاريات','توفر خليتان الطاقة. تحتاج الدارات الإلكترونية إلى تغذية منظّمة وأرضي مشترك مع دارة قيادة المحركات.'],
 ['محركات بتروس تخفيض','تخفّض أربع علب تروس سرعة الدوران وتزيد عزم العجلات. تعمل محركات كل جانب معًا.'],
 ['العجلات','تساعد المداسات المطاطية على التماسك مع الأرض. يدور الروبوت في مكانه عندما تدور عجلات الجانبين في اتجاهين متعاكسين.'],
 ['الهيكل','تحمل طبقتان الدارات الإلكترونية فوق منظومة الحركة. جرّب «الأشعة السينية» لرؤية البطاريات بينهما.']
]
export const partText=(i,name,desc)=>tr([name,desc],french[i],arabic[i])
export const stageText=(i,english)=>tr(english,[
 ['En marche','La ligne verte indique la direction du capteur. Les deux côtés avancent à la même vitesse.'],
 ['Obstacle détecté','La distance atteint 25 cm. Le contrôleur arrête les deux côtés avant que le pare-chocs ne touche le bloc.'],
 ['Mesure à gauche','Le servomoteur oriente le capteur à gauche. Le contrôleur enregistre la mesure lorsque la tête se stabilise.'],
 ['Mesure à droite','Le capteur regarde maintenant à droite. Quelle direction choisiriez-vous ?'],
 ['Virage','']
][i],[
 ['التقدم','يوضح الخط الأخضر اتجاه الحساس. تتقدم عجلات الجانبين بالسرعة نفسها.'],
 ['اكتشاف عائق','بلغت المسافة 25 سم. يوقف المتحكم عجلات الجانبين قبل أن يلامس المصدّ العائق.'],
 ['المسح يسارًا','يوجّه محرك السيرفو الحساس إلى اليسار. يحفظ المتحكم القراءة عندما يثبت الرأس.'],
 ['المسح يمينًا','يتجه الحساس الآن إلى اليمين. أي اتجاه ستختار؟'],
 ['الدوران','']
][i])

