/* AURA catalog. Edit this file to add products, set prices and change status.
   st:  'live' = can be ordered, 'pre' = pre-order on WhatsApp, 'soon' = waitlist only
   pr:  price in rupees (leave 0 for "price on WhatsApp")
   img: optional photo path, e.g. 'assets/my-tee.jpg'. Without it a styled placeholder is shown.
   Row format below: [name, category, icon, genders (m w k e), sizes (a apparel, s shoes), designable (1/0), description, status, price, link] */
(()=>{
const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const SZ={a:['S','M','L','XL','XXL'],k:['2-4Y','4-6Y','6-8Y','8-10Y','10-12Y'],sm:['UK 6','UK 7','UK 8','UK 9','UK 10','UK 11'],sw:['UK 3','UK 4','UK 5','UK 6','UK 7','UK 8'],sk:['UK 10','UK 11','UK 12','UK 13','UK 1','UK 2']};
const GN={m:'men',w:'women',k:'kids',e:'everyone'},PRE={men:"Men's ",women:"Women's ",kids:"Kids' ",everyone:''};
const T=[
['Classic Tee','clothing','tee','mwk','a',1,'An everyday cotton tee. Add your crest or your own design.'],
['Oversized Tee','clothing','tee','e','a',1,'A relaxed, boxy fit with the same print options.'],
['Hoodie','clothing','hoodie','mwk','a',1,'A warm hoodie with your crest on the chest or back.'],
['Sweatshirt','clothing','hoodie','mw','a',1,'A soft crew-neck sweatshirt for every day.'],
['Jacket','clothing','jacket','mw','a',0,'A light jacket with a small metal AURA QR tag.'],
['Shirt','clothing','shirt','mw','a',0,'A clean everyday shirt.'],
['Joggers','clothing','pants','mwk','a',0,'Comfortable joggers for every day.'],
['Shorts','clothing','pants','mwk','a',0,'Easy shorts for warm days.'],
['Dress','clothing','dress','w','a',0,'A simple dress that moves well.'],
['Kurta','clothing','shirt','mw','a',0,'A modern kurta for festive days.'],
['Sneakers','footwear','shoe','mwk','s',0,'Clean everyday sneakers.'],
['Slides','footwear','slide','mwk','s',0,'Soft slides for home and travel.'],
['Sandals','footwear','sandal','mwk','s',0,'Light sandals for summer.'],
['Backpack','bags','bag','e','',0,'A roomy backpack with a lost-and-found QR tag.'],
['Mini Backpack','bags','bag','k','',0,'A small backpack for school and trips.'],
['Tote Bag','bags','tote','e','',1,'A sturdy tote you can personalise with your crest.'],
['Sling Bag','bags','sling','mw','',0,'A compact sling bag for phone, wallet and keys.'],
['Duffel Bag','bags','duffel','e','',0,'A travel duffel with a lost-and-found QR tag.'],
['Laptop Sleeve','bags','sleeve','e','',0,'A padded sleeve to protect your laptop.'],
['Cap','accessories','cap','mwk','',1,'A classic cap with your crest or text.'],
['Beanie','accessories','cap','e','',0,'A soft beanie for cooler days.'],
['Wallet','accessories','wallet','mw','',0,'A slim wallet with a QR plate.'],
['Belt','accessories','belt','mw','',0,'A clean everyday belt.'],
['Dog-tag Pendant','jewellery','pendant','e','',0,'A metal pendant with your QR and your crest.','pre'],
['Bracelet Tag','jewellery','bracelet','e','',0,'A slim QR plate on a strap, made for events and everyday wear.','pre'],
['AURA Keychain','chains','key','e','',0,'Your personal QR on a metal plate, in the crest and colours you choose.','live',1799,'studio.html#create'],
['Bag & Luggage Tag','chains','tag','e','',0,'A lost-and-found QR. Whoever finds your bag scans it and reaches you.','pre'],
['Phone Charm','chains','charm','e','',0,'A small QR charm for your phone or case, always in your hand.','pre'],
['Mug','home','mug','e','',1,'A ceramic mug with your crest or name.'],
['Notebook','home','notebook','e','',1,'A notebook with your crest on the cover.'],
['Phone Case','home','phone','e','',1,'A phone case with your crest or your own design.'],
['Poster','home','poster','e','',1,'A framed-ready poster of your crest.'],
['Couple & Friend Sets','gifts','set','e','',0,'Matching pieces for two or more, linked to each other.','pre'],
['Team & Club Packs','gifts','set','e','',0,'10, 25 or 50 pieces for clubs, fests and teams, with your group name on the plate.','pre',0,'bulk.html'],
['Gift Box','gifts','box','e','',0,'Any AURA piece with a box and a note.','pre'],
['Signature Drinks','drinks','bottle','e','',0,'Our own range of drinks, made to be shared. Launch details soon.'],
['Event Drinks','drinks','bottle','e','',0,'Custom-label drinks with your group QR for fests and meet-ups.']];
const items=[];T.forEach(([n,c,ic,gs,sz,des,d,st,pr,link])=>[...gs].forEach(x=>{const g=GN[x],nm=PRE[g]+n;items.push({id:slug(nm),n:nm,g,c,ic,d,des:!!des,st:st||'soon',pr:pr||0,link:link||'',img:'',sizes:sz==='a'?(g==='kids'?SZ.k:SZ.a):sz==='s'?SZ[{men:'sm',women:'sw',kids:'sk',everyone:'sm'}[g]]:null})}));
window.CATALOG={genders:[['men','Men'],['women','Women'],['kids','Kids'],['everyone','Everyone']],cats:[['clothing','Clothing','tee','#7a1028'],['footwear','Footwear','shoe','#0f4a35'],['bags','Bags','bag','#3b1a52'],['accessories','Accessories','cap','#8a5a12'],['jewellery','Jewellery','pendant','#8a5a12'],['chains','Chains','key','#7a1028'],['home','Home & Desk','mug','#0f4a35'],['gifts','Gifts','box','#8a5a12'],['drinks','Drinks','bottle','#0f4a35']],
colours:['Black','White','Crimson','Emerald','Royal Purple','Gold','Custom colour (private order)'],colourCats:['clothing','footwear','bags','accessories','home'],crests:['The Owl','The Fox','The Sun-Lion'],items};
})();
