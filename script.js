const products = [
{id:1,name:"سلوبت جبردين شورت الأسد",subtitle:"سلوبت شورت + اندر شيرت",price:350,originalPrice:450,color:"كريمي",sizes:["2 سنوات", "3 سنوات", "4 سنوات"],images:["assets/product-1-1.jpg", "assets/product-1-2.jpg"]},
{id:2,name:"سلوبت جبردين شورت BEA",subtitle:"سلوبت شورت + اندر شيرت",price:350,originalPrice:450,color:"كريمي",sizes:["2 سنوات", "3 سنوات", "4 سنوات"],images:["assets/product-2-1.jpg", "assets/product-2-2.jpg"]},
{id:3,name:"سلوبت جبردين سنابل",subtitle:"سلوبت طويل + اندر شيرت",price:400,originalPrice:500,color:"كريمي",sizes:["2 سنوات", "3 سنوات", "4 سنوات"],images:["assets/product-3-1.jpg", "assets/product-3-2.jpg"]},
{id:4,name:"سلوبت جبردين الحيوانات اللطيفة",subtitle:"سلوبت طويل + اندر شيرت",price:400,originalPrice:500,color:"كريمي",sizes:["2 سنوات", "3 سنوات", "4 سنوات"],images:["assets/product-4-1.jpg", "assets/product-4-2.jpg"]},
{id:5,name:"سلوبت فرو أحمر دبدوب",subtitle:"سلوبت فرو ناعم بتطريز الدب الأنيق",price:280,originalPrice:350,color:"أحمر",sizes:["0-6 شهور", "6-12 شهر", "12-24 شهر"],images:["assets/product-5-1.jpg", "assets/product-5-2.jpg"]},
{id:6,name:"سلوبت فرو أحمر رجل الثلج",subtitle:"سلوبت فرو ناعم بتطريز رجل الثلج",price:280,originalPrice:350,color:"أحمر",sizes:["0-6 شهور", "6-12 شهر", "12-24 شهر"],images:["assets/product-6-1.jpg", "assets/product-6-2.jpg"]},
{id:7,name:"سلوبت فرو بينك النجمة",subtitle:"سلوبت فرو ناعم بشكل نجمة رقيق",price:240,originalPrice:300,color:"بينك",sizes:["0-6 شهور", "6-12 شهر"],images:["assets/product-7-1.jpg", "assets/product-7-2.jpg"]},
{id:8,name:"سلوبت فرو بيبي بلو النجمة",subtitle:"سلوبت فرو ناعم بشكل نجمة رقيق",price:240,originalPrice:300,color:"بيبي بلو",sizes:["0-6 شهور", "6-12 شهر"],images:["assets/product-8-1.jpg", "assets/product-8-2.jpg"]},
{id:9,name:"ترنج دبدوب بجيب",subtitle:"ترنج بيبي ميلتون قطن 100%",price:360,originalPrice:450,color:"زيتي - بني - كحلي",colors:["زيتي","بني","كحلي"],sizes:["0-6 شهور","6-12 شهر","12-24 شهر"],images:["assets/winter-bear-olive.jpg","assets/winter-bear-brown.jpg","assets/winter-bear-navy.jpg"],soldOut:true},
{id:10,name:"ترنج ماشروم كشكشة",subtitle:"ترنج ميلتون قطن 100%",price:360,originalPrice:450,color:"أحمر - لافندر - سيمون",colors:["أحمر","لافندر","سيمون"],sizes:["0-6 شهور","6-12 شهر","12-24 شهر"],images:["assets/winter-mushroom-red.jpg","assets/winter-mushroom-lavender.jpg","assets/winter-mushroom-simon.jpg"],soldOut:true},
{id:11,name:"سلوبت فرو الأرنب",subtitle:"سلوبت فرو ناعم بتطريزة الأرنب",price:280,originalPrice:350,color:"أبيض - بيبي بلو - بيبي بينك",colors:["أبيض","بيبي بلو","بيبي بينك"],sizes:["0-6 شهور","6-12 شهر","12-24 شهر"],images:["assets/bunny-white-combo.jpg","assets/bunny-white-front.jpg","assets/bunny-white-back.jpg"],colorImages:{"أبيض":["assets/bunny-white-combo.jpg","assets/bunny-white-front.jpg","assets/bunny-white-back.jpg"],"بيبي بلو":["assets/bunny-blue-combo.jpg","assets/bunny-blue-front.jpg","assets/bunny-blue-back.jpg"],"بيبي بينك":["assets/bunny-pink-combo.jpg","assets/bunny-pink-front.jpg","assets/bunny-pink-back.jpg"]}},
{id:12,name:"سلوبت فرو الدبدوب",subtitle:"سلوبت فرو ناعم بتطريزة الدبدوب",price:280,originalPrice:350,color:"أبيض - بيبي بلو - بيبي بينك",colors:["أبيض","بيبي بلو","بيبي بينك"],sizes:["0-6 شهور","6-12 شهر","12-24 شهر"],images:["assets/teddy-white-combo.jpg","assets/teddy-white-front.jpg","assets/teddy-white-back.jpg"],colorImages:{"أبيض":["assets/teddy-white-combo.jpg","assets/teddy-white-front.jpg","assets/teddy-white-back.jpg"],"بيبي بلو":["assets/teddy-blue-combo.jpg","assets/teddy-blue-front.jpg","assets/teddy-blue-back.jpg"],"بيبي بينك":["assets/teddy-pink-combo.jpg","assets/teddy-pink-front.jpg","assets/teddy-pink-back.jpg"]}}
];
let cart=JSON.parse(localStorage.getItem("khbaby-cart")||"[]").map(item=>({...item, quantity:Math.max(1,Number(item.quantity)||1)})), selectedProduct=null, selectedSize=null, selectedColor=null, selectedQuantity=1;
const shippingRates={"القاهرة":80,"الجيزة":80,"الإسكندرية":95,"القليوبية":95,"المنوفية":95,"الغربية":95,"الدقهلية":95,"كفر الشيخ":95,"الشرقية":95,"البحيرة":95,"دمياط":100,"بورسعيد":100,"الإسماعيلية":100,"السويس":100,"الفيوم":110,"بني سويف":110,"المنيا":110,"أسيوط":110,"سوهاج":110,"قنا":110,"الأقصر":130,"أسوان":130,"الوادي الجديد":150,"الغردقة":130};
let selectedGovernorate=localStorage.getItem("khbaby-governorate")||"";
const $=s=>document.querySelector(s);
function money(n){return n.toLocaleString("ar-EG")+" ج.م"}
function discountPercent(p){return p.originalPrice?Math.round((1-p.price/p.originalPrice)*100):0}
function renderProducts(){
 const grid=$("#productGrid");
 if(!grid) return;
 const collection=document.body.dataset.collection;
 const visibleProducts=collection==="summer" ? products.filter(p=>p.id>=1 && p.id<=4) : collection==="winter" ? products.filter(p=>p.id>=5 && p.id<=12) : products;
 const countLabel=document.querySelector(".count-label");
 if(countLabel && collection) countLabel.textContent=`${visibleProducts.length} منتجات`;
 grid.innerHTML=visibleProducts.map(p=>`<article class="product">
${p.id>=5 && p.originalPrice ? `<span class="sale-badge">خصم ${discountPercent(p)}%</span>` : ""}<img src="${p.images[0]}" alt="${p.name}">
<div class="pbody"><h3>${p.name}</h3><p>${p.subtitle} • ${p.color}</p><div class="pfoot"><span class="price">${p.originalPrice ? `<del>${money(p.originalPrice)}</del> ` : ""}${money(p.price)}</span><button class="view" onclick="openProduct(${p.id})">التفاصيل</button></div></div></article>`).join("");
}
function renderFeaturedProducts(){
 const track=$("#featuredProducts");
 const scroller=$("#featuredScroller");
 if(!track || !scroller) return;
 track.innerHTML=products.map(p=>`<article class="product featured-product">
${p.id>=5 && p.originalPrice ? `<span class="sale-badge">خصم ${discountPercent(p)}%</span>` : ""}<img src="${p.images[0]}" alt="${p.name}" loading="lazy">
<div class="pbody"><h3>${p.name}</h3><p>${p.subtitle} • ${p.color}</p><div class="pfoot"><span class="price">${p.originalPrice ? `<del>${money(p.originalPrice)}</del> ` : ""}${money(p.price)}</span><button class="view" onclick="openProduct(${p.id})">التفاصيل</button></div></div></article>`).join("");
 let autoTimer=null;
 const pause=()=>{if(autoTimer){clearInterval(autoTimer);autoTimer=null;}};
 const resume=()=>{pause();autoTimer=setInterval(()=>{
   const max=scroller.scrollWidth-scroller.clientWidth;
   if(max<=4) return;
   if(scroller.scrollLeft>=max-8) scroller.scrollTo({left:0,behavior:"smooth"});
   else scroller.scrollBy({left:260,behavior:"smooth"});
 },2800);};
 scroller.addEventListener("mouseenter",pause);
 scroller.addEventListener("mouseleave",resume);
 scroller.addEventListener("touchstart",pause,{passive:true});
 scroller.addEventListener("touchend",()=>setTimeout(resume,1800),{passive:true});
 scroller.addEventListener("pointerdown",pause);
 scroller.addEventListener("pointerup",()=>setTimeout(resume,1800));
 resume();
}

function productImagesForColor(product,color){return (product.colorImages && color && product.colorImages[color]) ? product.colorImages[color] : product.images;}
function renderModalGallery(){const imgs=productImagesForColor(selectedProduct,selectedColor);$("#modalGallery").innerHTML=imgs.map((img,i)=>`<img src="${img}" alt="${selectedProduct.name} - صورة ${i+1}">`).join("")}
function openProduct(id){
 selectedProduct=products.find(p=>p.id===id); selectedSize=null; selectedQuantity=1; selectedColor=selectedProduct.colors ? selectedProduct.colors[0] : null;
 if(typeof fbq==="function") fbq('track','ViewContent',{
   content_ids:[String(selectedProduct.id)],
   content_name:selectedProduct.name,
   content_type:'product',
   value:selectedProduct.price*selectedQuantity,
   currency:'EGP'
 });
 renderModalGallery();
 $("#modalName").textContent=selectedProduct.name; $("#modalSub").textContent=selectedProduct.subtitle+" • الألوان "+selectedProduct.color;
 $("#modalColors").innerHTML=selectedProduct.colors ? `<label>اختاري اللون</label><div class="sizes">${selectedProduct.colors.map((c,i)=>`<button class="size color-choice ${i===0?"active":""}" onclick="chooseColor(this,'${c}',${i})">${c}</button>`).join("")}</div>` : "";
 $("#modalPrice").innerHTML=`${selectedProduct.originalPrice ? `<del>${money(selectedProduct.originalPrice)}</del> ` : ""}<strong>${money(selectedProduct.price)}</strong>`;
 $("#modalSizes").innerHTML=selectedProduct.sizes.map(s=>`<button class="size" onclick="chooseSize(this,'${s}')">${s}</button>`).join("");
 let quantityBox=document.getElementById("modalQuantity");
 if(!quantityBox){quantityBox=document.createElement("div");quantityBox.id="modalQuantity";$("#modalSizes").after(quantityBox);}
 quantityBox.innerHTML=`<label>الكمية</label><div class="quantity-control"><button type="button" onclick="changeModalQuantity(-1)">−</button><strong id="selectedQuantity">1</strong><button type="button" onclick="changeModalQuantity(1)">+</button></div>`;
 $("#addFromModal").disabled=!!selectedProduct.soldOut; $("#addFromModal").textContent=selectedProduct.soldOut ? "نفد من المخزون — قريباً" : "أضف للسلة";
 $("#productModal").classList.add("show"); $("#productModal").setAttribute("aria-hidden","false");
}
function changeModalQuantity(delta){selectedQuantity=Math.max(1,selectedQuantity+delta);const el=$("#selectedQuantity");if(el)el.textContent=selectedQuantity}
function changeCartQuantity(index,delta){cart[index].quantity=Math.max(1,(Number(cart[index].quantity)||1)+delta);saveCart()}
function chooseSize(btn,size){selectedSize=size;btn.parentElement.querySelectorAll(".size").forEach(x=>x.classList.remove("active"));btn.classList.add("active")}
function chooseColor(btn,color,index){selectedColor=color;btn.parentElement.querySelectorAll(".size").forEach(x=>x.classList.remove("active"));btn.classList.add("active");renderModalGallery()}
$("#addFromModal").onclick=()=>{if(selectedProduct.soldOut)return;if(!selectedSize)return alert("من فضلك اختار المقاس");cart.push({productId:selectedProduct.id,size:selectedSize,color:selectedColor,quantity:selectedQuantity});
 if(typeof fbq==="function") fbq('track','AddToCart',{
   content_ids:[String(selectedProduct.id)],
   content_name:selectedProduct.name,
   content_type:'product',
   value:selectedProduct.price*selectedQuantity,
   currency:'EGP'
 });
 saveCart();closeProduct();openCart()}
function saveCart(){localStorage.setItem("khbaby-cart",JSON.stringify(cart));renderCart()}
function renderCart(){
 $("#cartCount").textContent=cart.reduce((sum,item)=>sum+(Number(item.quantity)||1),0);
 let subtotal=0;
 if(!cart.length){$("#cartItems").innerHTML='<div style="padding:40px 5px;text-align:center;color:#75818a">السلة فارغة حاليًا 🩵</div>';}
 else {
  $("#cartItems").innerHTML=cart.map((item,i)=>{let p=products.find(x=>x.id===item.productId);const qty=Number(item.quantity)||1;subtotal+=p.price*qty;return `<div class="cart-item"><img src="${(p.colorImages && p.colorImages[item.color] ? p.colorImages[item.color][0] : p.images[0])}" alt=""><div><h4>${p.name}</h4><small>${item.color ? `اللون: ${item.color}<br>` : ""}المقاس: ${item.size}<br>سعر القطعة: ${money(p.price)}<br>الإجمالي: ${money(p.price*qty)}</small><div class="quantity-control cart-quantity"><button type="button" onclick="changeCartQuantity(${i},-1)">−</button><strong>${qty}</strong><button type="button" onclick="changeCartQuantity(${i},1)">+</button></div></div><button class="remove" onclick="removeItem(${i})">حذف</button></div>`}).join("");
 }
 const governorate=$("#shippingGovernorate");
 if(governorate){governorate.value=selectedGovernorate;governorate.onchange=()=>{selectedGovernorate=governorate.value;localStorage.setItem("khbaby-governorate",selectedGovernorate);renderCart();};}
 const shipping=shippingRates[selectedGovernorate]||0;
 if($("#cartSubtotal"))$("#cartSubtotal").textContent=money(subtotal);
 if($("#shippingCost"))$("#shippingCost").textContent=selectedGovernorate?money(shipping):"اختاري المحافظة";
 $("#cartTotal").textContent=money(subtotal+shipping);
}
function removeItem(i){cart.splice(i,1);saveCart()}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").style.display="block";renderCart()}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").style.display="none"}
function closeProduct(){$("#productModal").classList.remove("show");$("#productModal").setAttribute("aria-hidden","true")}
$("#openCart").onclick=openCart;$("#closeCart").onclick=closeCart;$("#overlay").onclick=closeCart;
document.querySelector("[data-close]").onclick=closeProduct;
$("#checkout").onclick=()=>{
 if(!cart.length)return alert("السلة فارغة");
 if(!selectedGovernorate || !shippingRates[selectedGovernorate])return alert("من فضلك اختاري المحافظة لحساب تكلفة الشحن");
 const shipping=shippingRates[selectedGovernorate];
 if(typeof fbq==="function") {
   const checkoutValue=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.productId).price*(Number(item.quantity)||1),0)+shipping;
   fbq('track','InitiateCheckout',{
     content_ids:cart.map(item=>String(item.productId)),
     content_type:'product',
     num_items:cart.reduce((sum,item)=>sum+(Number(item.quantity)||1),0),
     value:checkoutValue,
     currency:'EGP'
   });
 }
 let lines=["مرحبًا KH Baby 👋","أريد تأكيد الطلب:",""];
 cart.forEach((item,i)=>{let p=products.find(x=>x.id===item.productId);lines.push(`${i+1}. ${p.name} — ${item.color ? `اللون ${item.color} — ` : ""}المقاس ${item.size} — الكمية ${Number(item.quantity)||1} — سعر القطعة ${money(p.price)} — الإجمالي ${money(p.price*(Number(item.quantity)||1))}`)});
 let total=cart.reduce((s,item)=>s+products.find(p=>p.id===item.productId).price*(Number(item.quantity)||1),0);
 lines.push("",`سعر المنتجات: ${money(total)}`,`المحافظة: ${selectedGovernorate}`,`الشحن: ${money(shipping)}`,`الإجمالي شامل الشحن: ${money(total+shipping)}`,"","تنبيه: في حالة عدم الاستلام يتحمل العميل مصاريف الشحن + 20 جنيه مصاريف شحن مرتجع.","","الاسم:","العنوان بالتفصيل:","رقم الهاتف:");
 location.href="https://wa.me/201275472977?text="+encodeURIComponent(lines.join("\n"));
};

document.querySelectorAll('a.whatsapp, a.wa-float').forEach(link=>{
 link.addEventListener('click',()=>{
   if(typeof fbq==="function") fbq('track','Contact');
 });
});
renderProducts();renderFeaturedProducts();renderCart();
