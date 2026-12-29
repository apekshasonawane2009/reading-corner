const books = [
 {id:1,title:"The Midnight Library",author:"Matt Haig",category:"Fiction",price:399,isbn:"9780525559474",bg:"#d9e7e1",color:"#526d68"},
 {id:2,title:"Atomic Habits",author:"James Clear",category:"Self-help",price:449,isbn:"9780735211292",bg:"#f3dfc4",color:"#b87955"},
 {id:3,title:"The Silent Patient",author:"Alex Michaelides",category:"Mystery",price:375,isbn:"9781250301697",bg:"#dce4ed",color:"#344d5a"},
 {id:4,title:"It Ends with Us",author:"Colleen Hoover",category:"Romance",price:329,isbn:"9781501110368",bg:"#f5dfe0",color:"#b86e76"},
 {id:5,title:"The Hobbit",author:"J.R.R. Tolkien",category:"Fantasy",price:499,isbn:"9780547928227",bg:"#e7edda",color:"#6b7951"},
 {id:6,title:"Ikigai",author:"Héctor García",category:"Self-help",price:299,isbn:"9780143130727",bg:"#f5e6c8",color:"#d0a56f"},
 {id:7,title:"A Good Girl's Guide to Murder",author:"Holly Jackson",category:"Mystery",price:425,isbn:"9781984896391",bg:"#e9e8d9",color:"#53685c"},
 {id:8,title:"Pride and Prejudice",author:"Jane Austen",category:"Romance",price:279,isbn:"9780141439518",bg:"#e3eadf",color:"#8d9a83"},
 {id:9,title:"Harry Potter and the Philosopher's Stone",author:"J.K. Rowling",category:"Fantasy",price:399,isbn:"9780590353427",bg:"#e9dfc8",color:"#8c633d"},
 {id:10,title:"The Alchemist",author:"Paulo Coelho",category:"Fiction",price:299,isbn:"9780062315007",bg:"#f1dfb6",color:"#b88b42"},
 {id:11,title:"The Book Thief",author:"Markus Zusak",category:"Fiction",price:349,isbn:"9780375842207",bg:"#e9d8d3",color:"#8b5148"},
 {id:12,title:"The Fault in Our Stars",author:"John Green",category:"Romance",price:319,isbn:"9780142424179",bg:"#dce9ed",color:"#57899a"},
 {id:13,title:"The Psychology of Money",author:"Morgan Housel",category:"Self-help",price:399,isbn:"9780857197689",bg:"#e4e0f0",color:"#766b9d"},
 {id:14,title:"The Housemaid",author:"Freida McFadden",category:"Mystery",price:429,isbn:"9781538742570",bg:"#e2e8df",color:"#536b56"},
 {id:15,title:"The Love Hypothesis",author:"Ali Hazelwood",category:"Romance",price:399,isbn:"9780593336823",bg:"#f5d9d9",color:"#bd7580"},
 {id:16,title:"The Very Secret Society of Irregular Witches",author:"Sangu Mandanna",category:"Fantasy",price:449,isbn:"9780593439357",bg:"#e7ddf1",color:"#80618f"}
];
let cart=[];let activeCategory="All";
const grid=document.getElementById("bookGrid"),searchInput=document.getElementById("searchInput"),categorySelect=document.getElementById("categorySelect"),emptyState=document.getElementById("emptyState"),cartDrawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function coverFallback(book){return `<div class="cover-fallback" style="background:${book.color}"><small>READING CORNER · EDITION</small><strong>${book.title}</strong><span>${book.author}</span></div>`;}
function renderBooks(){
 const term=searchInput.value.trim().toLowerCase();
 const filtered=books.filter(b=>(activeCategory==="All"||b.category===activeCategory)&&(b.title.toLowerCase().includes(term)||b.author.toLowerCase().includes(term)||b.category.toLowerCase().includes(term)));
 grid.innerHTML=filtered.map(b=>`<article class="book-card"><div class="cover-wrap" style="--cover-bg:${b.bg}">
   <img class="cover-image" src="https://covers.openlibrary.org/b/isbn/${b.isbn}-L.jpg?default=false" alt="Cover of ${b.title}" loading="lazy" onerror="this.outerHTML=coverFallback(books.find(book=>book.id===${b.id}))">
  </div><div class="card-info"><span class="card-category">${b.category}</span><h3 class="card-title">${b.title}</h3><p class="card-author">by ${b.author}</p>
  <div class="card-bottom"><span class="price">₹${b.price}</span><button class="add-button" data-add="${b.id}">+ Add to cart</button></div></div></article>`).join("");
 emptyState.hidden=filtered.length!==0;
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();showToast("Added to your book bag");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 const items=document.getElementById("cartItems");
 if(!cart.length)items.innerHTML='<p class="cart-empty">Your cart is waiting for a story.</p>';
 else items.innerHTML=cart.map(x=>{const b=books.find(v=>v.id===x.id);return `<div class="cart-row"><div><strong>${b.title}</strong><small>₹${b.price} each · ₹${b.price*x.qty}</small></div><div class="quantity"><button data-qty="${b.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${b.id}" data-delta="1">+</button></div></div>`;}).join("");
 document.getElementById("cartTotal").textContent="₹"+cart.reduce((s,x)=>s+books.find(b=>b.id===x.id).price*x.qty,0);
}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");}
let toastTimer;function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200);}
function syncPills(){document.querySelectorAll(".pill").forEach(p=>p.classList.toggle("active",p.dataset.category===activeCategory));}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta));});
searchInput.addEventListener("input",renderBooks);categorySelect.addEventListener("change",()=>{activeCategory=categorySelect.value;syncPills();renderBooks();});
document.getElementById("categoryPills").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;categorySelect.value=activeCategory;syncPills();renderBooks();});
document.getElementById("cartToggle").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
document.getElementById("checkoutButton").addEventListener("click",()=>showToast(cart.length?"Demo checkout only — no real payment is collected.":"Add a book before continuing"));
renderBooks();renderCart();
