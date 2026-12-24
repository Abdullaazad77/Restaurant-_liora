const dishes=[
[4,2,32000,'فيليه البحر','Sea bass fillet','سمك مشوي مع صلصة الليمون والخضار الموسمية','Pan-seared fish with lemon sauce and seasonal greens'],
[6,3,22000,'تالياتيلي بالفطر','Mushroom tagliatelle','شرائط الباستا بالفطر البني وكريمة البارميزان','Ribbon pasta, brown mushrooms and parmesan cream'],
[1,2,42000,'أضلاع ليورا','Liora ribs','أضلاع مشوية ببطء مع البطاطا وصلصة الدخان','Slow-roasted ribs, potatoes and smoky glaze'],
[12,1,14000,'سلطة البستان','Garden salad','أوراق خضراء مع الجزر والمكسرات وتتبيلة الخل','Mixed leaves, carrot, nuts and vinaigrette'],
[3,1,16000,'سلطة الأفوكادو','Avocado salad','أفوكادو طازج، حمص وخضار مقرمشة بصلصة الحمضيات','Fresh avocado, chickpeas and citrus dressing'],
[9,2,36000,'ستيك التفاح','Apple glazed steak','قطعة لحم على الشواية مع تفاح مكرمل وهليون','Grilled steak with caramelised apples and asparagus'],
[2,3,19000,'فارفالي بالبيستو','Pesto farfalle','ريحان طازج وطماطم كرزية وجبنة موزاريلا','Fresh basil, cherry tomatoes and mozzarella'],
[11,4,12500,'تيراميسو','Tiramisu','طبقات من الماسكاربوني والإسبريسو والكاكاو','Layers of mascarpone, espresso and cocoa'],
[5,4,11000,'براوني الكراميل','Caramel brownie','براوني دافئ مع مثلجات الفانيلا وكراميل مملّح','Warm brownie, vanilla ice cream and salted caramel'],
[7,5,9500,'غروب ليورا','Liora sunset','مزيج المانجو والبرتقال مع الليمون الطازج','Mango and orange finished with fresh lime']
]
const $=s=>document.querySelector(s)
const modal=$('dialog'),hero=$('#feature'),nav=$('nav')
let en=false,category=0,current=0
const t=(ar,eng)=>en?eng:ar
const title=d=>d[3+Number(en)]
const description=d=>d[5+Number(en)]
const price=d=>d[2].toLocaleString('en-US')+t(' د.ع',' IQD')
const picks=[2,0,7]
function slide(i){
 current=(i+3)%3
 const d=dishes[picks[current]]
 hero.innerHTML=`<img src="${d[0]}.jpg" alt=""><span class="kicker">${t('من اختيارات الشيف',"Chef’s selection")}</span><span class="name">${title(d)}</span><span class="price">${price(d)}</span>`
 $('#num').textContent='0'+(current+1)
 $('.controls').style.setProperty('--progress',(current+1)*100/3+'%')
}
$('#next').onclick=()=>slide(current+1)
$('#prev').onclick=()=>slide(current-1)
let start,swiped=false
hero.onpointerdown=e=>{start=e.clientX;swiped=false}
hero.onpointerup=e=>{
 const dx=e.clientX-start
 if(Math.abs(dx)>45){swiped=true;slide(current+Math.sign(dx)*(en?-1:1))}
}
hero.onclick=e=>{if(!swiped||!e.detail)detail(picks[current])}
function rows(items){
 return items.map((d,i)=>`<button class="item" style="--delay:${Math.min(i,5)*55}ms" onclick="detail(${dishes.indexOf(d)})"><span class="photo"><img src="${d[0]}.jpg" alt=""></span><span><b>${title(d)}</b><span class="desc">${description(d)}</span><span class="price">${price(d)}</span></span></button>`).join('')||`<p>${t('لا توجد أطباق مطابقة','No matching dishes')}</p>`
}
function menu(){
 const labels=t(['الكل','المقبلات','الرئيسية','الباستا','الحلويات','المشروبات'],['All','Starters','Mains','Pasta','Desserts','Drinks'])
 nav.innerHTML=labels.map((label,i)=>`<button aria-pressed="${category===i}" onclick="selectTab(${i})">${label}</button>`).join('')
 $('.heading h2').textContent=category?labels[category]:t('قائمة الطعام','The menu')
 $('#list').innerHTML=rows(dishes.filter(d=>!category||d[1]===category))
}
function selectTab(i){
 const pinned=nav.getBoundingClientRect().top<=1
 category=i
 menu()
 if(pinned)window.scrollTo(0,$('section').offsetTop-nav.offsetHeight)
}
function render(){
 document.documentElement.dir=en?'ltr':'rtl'
 document.documentElement.lang=en?'en':'ar'
 $('#lang').textContent=t('EN','عربي')
 $('#about').textContent=t('عن ليورا','About Liora')
 slide(current)
 menu()
}
$('#lang').onclick=()=>{en=!en;render()}
function show(pic,body){
 $('#content').innerHTML=(pic?`<img src="${pic}.jpg" alt="">`:'')+`<div class="copy">${body}</div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function detail(i){
 const d=dishes[i]
 show(d[0],`<h2>${title(d)}</h2><p>${description(d)}</p><span class="price">${price(d)}</span>`)
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#brand').onclick=$('#about').onclick=()=>show(8,t('<h2>ليورا · بغداد</h2><p>مائدة مستوحاة من مطابخ البحر المتوسط في قلب بغداد.</p><p>يوميًا من ١٢ ظهرًا إلى ١ بعد منتصف الليل</p><small>مطعم افتراضي لأغراض العرض</small>','<h2>Liora · Baghdad</h2><p>A Mediterranean table in the heart of Baghdad.</p><p>Daily from noon until 1 am</p><small>Fictional restaurant · Portfolio demo</small>'))
$('#find').onclick=()=>{
 show(null,`<input type="search" placeholder="${t('ابحث عن طبق أو مكوّن','Search dishes or ingredients')}"><div id="results"></div>`)
 const input=$('input')
 input.oninput=()=>$('#results').innerHTML=rows(dishes.filter(d=>d.slice(3).join(' ').toLowerCase().includes(input.value.trim().toLowerCase())))
 input.oninput()
 input.focus()
}
render()
