"use client";
import {useEffect,useMemo,useState} from "react";
import {supabaseBrowser} from "@/lib/supabase";
type Product={id:string;name:string;slug:string;category:string;description:string;image_url:string|null;affiliate_url:string|null;featured:boolean};
export default function Home(){
 type Locale=string;
 const languages=[["en","English"],["zh-CN","中文（简体）"],["es","Español"],["hi","हिन्दी"],["ar","العربية"],["fr","Français"],["bn","বাংলা"],["pt","Português"],["ru","Русский"],["ur","اردو"],["id","Bahasa Indonesia"],["de","Deutsch"],["ja","日本語"],["pa","ਪੰਜਾਬੀ"],["mr","मराठी"],["te","తెలుగు"],["tr","Türkçe"],["ta","தமிழ்"],["vi","Tiếng Việt"],["ko","한국어"],["it","Italiano"],["th","ไทย"],["fa","فارسی"],["sw","Kiswahili"],["ha","Hausa"],["jv","Basa Jawa"],["fil","Filipino"],["nl","Nederlands"],["pl","Polski"],["uk","Українська"],["ms","Bahasa Melayu"],["gu","ગુજરાતી"],["kn","ಕನ್ನಡ"],["yo","Yorùbá"],["he","עברית"]] as const;
 const [locale,setLocale]=useState<Locale>("en");
 const [helpOpen,setHelpOpen]=useState(false);
 const [chatMessages,setChatMessages]=useState<{role:"user"|"model";text:string}[]>([{role:"model",text:"Hi! I’m Smart Finds AI. Ask me about products, shopping links, or how Smart Finds works."}]);
 const [chatInput,setChatInput]=useState("");
 const [chatBusy,setChatBusy]=useState(false);
 const [chatError,setChatError]=useState("");
 const copy:Record<string,Record<string,string>>={
  en:{discover:"Discover",about:"About",account:"Account",join:"Join free",kicker:"SMART PICKS FOR EVERYDAY LIFE",headline:"Discover better things for everyday life.",intro:"Useful products, clever gadgets and practical ideas — thoughtfully collected to help you find your next everyday favourite.",explore:"Explore finds",create:"Create a free account",collection:"THE COLLECTION",finds:"Finds worth discovering.",search:"Search finds...",loading:"Loading products…",empty:"No published finds yet. We are preparing the first collection.",aboutTitle:"Discover useful finds",aboutText:"Browse practical products and clever ideas for daily life.",smartTitle:"Make smarter choices",smartText:"Read clear descriptions to understand what each find offers.",saveTitle:"Keep your favourites",saveText:"Create an account and save products to revisit later.",accountTitle:"Good finds are better saved.",accountText:"Join the community to save useful discoveries and return to your favourites whenever you like.",footer:"Smart picks for everyday life."},
  ur:{discover:"دریافت کریں",about:"ہمارے بارے میں",account:"اکاؤنٹ",join:"مفت شامل ہوں",kicker:"روزمرہ زندگی کے لیے بہترین انتخاب",headline:"روزمرہ زندگی کے لیے بہتر چیزیں دریافت کریں۔",intro:"مفید مصنوعات، جدید گیجٹس اور عملی آئیڈیاز — آپ کے لیے منتخب کیے گئے۔",explore:"مصنوعات دیکھیں",create:"مفت اکاؤنٹ بنائیں",collection:"مصنوعات کا مجموعہ",finds:"دریافت کرنے کے قابل چیزیں",search:"مصنوعات تلاش کریں...",loading:"مصنوعات لوڈ ہو رہی ہیں…",empty:"ابھی کوئی پروڈکٹ شائع نہیں ہوئی۔",aboutTitle:"مفید چیزیں دریافت کریں",aboutText:"روزمرہ زندگی کے لیے عملی مصنوعات اور آئیڈیاز دیکھیں۔",smartTitle:"بہتر انتخاب کریں",smartText:"ہر پروڈکٹ کی تفصیل پڑھیں۔",saveTitle:"پسندیدہ چیزیں محفوظ کریں",saveText:"اکاؤنٹ بنائیں اور پسندیدہ مصنوعات محفوظ کریں۔",accountTitle:"اچھی چیزیں محفوظ رکھیں۔",accountText:"مفید دریافتیں محفوظ کرنے کے لیے شامل ہوں۔",footer:"روزمرہ زندگی کے لیے بہترین انتخاب۔"},
  es:{discover:"Descubrir",about:"Acerca de",account:"Cuenta",join:"Únete gratis",kicker:"IDEAS ÚTILES PARA CADA DÍA",headline:"Descubre mejores productos para tu día a día.",intro:"Productos útiles, gadgets ingeniosos e ideas prácticas seleccionadas para ti.",explore:"Explorar productos",create:"Crear cuenta gratis",collection:"LA COLECCIÓN",finds:"Descubrimientos que merecen la pena.",search:"Buscar productos...",loading:"Cargando productos…",empty:"Todavía no hay productos publicados.",aboutTitle:"Descubre productos útiles",aboutText:"Explora productos prácticos e ideas para cada día.",smartTitle:"Elige mejor",smartText:"Lee descripciones claras de cada producto.",saveTitle:"Guarda tus favoritos",saveText:"Crea una cuenta y guarda tus productos favoritos.",accountTitle:"Guarda tus mejores hallazgos.",accountText:"Únete para guardar descubrimientos y volver a tus favoritos.",footer:"Ideas útiles para cada día."},
  ru:{discover:"Обзор",about:"О нас",account:"Аккаунт",join:"Регистрация",kicker:"ПОЛЕЗНЫЕ НАХОДКИ НА КАЖДЫЙ ДЕНЬ",headline:"Открывайте полезные товары для повседневной жизни.",intro:"Полезные товары, умные гаджеты и практичные идеи, собранные для вас.",explore:"Смотреть находки",create:"Создать аккаунт",collection:"КОЛЛЕКЦИЯ",finds:"Находки, которые стоит открыть.",search:"Поиск товаров...",loading:"Загрузка товаров…",empty:"Пока нет опубликованных товаров.",aboutTitle:"Находите полезные товары",aboutText:"Практичные товары и идеи на каждый день.",smartTitle:"Выбирайте осознанно",smartText:"Читайте понятные описания товаров.",saveTitle:"Сохраняйте избранное",saveText:"Создайте аккаунт, чтобы сохранять понравившиеся товары.",accountTitle:"Сохраняйте полезные находки.",accountText:"Присоединяйтесь, чтобы сохранять интересные товары.",footer:"Полезные находки на каждый день."},
  ar:{discover:"اكتشف",about:"من نحن",account:"الحساب",join:"انضم مجاناً",kicker:"اختيارات ذكية للحياة اليومية",headline:"اكتشف منتجات أفضل لحياتك اليومية.",intro:"منتجات مفيدة وأجهزة ذكية وأفكار عملية اخترناها لك.",explore:"استكشف المنتجات",create:"إنشاء حساب مجاني",collection:"المجموعة",finds:"اكتشافات تستحق التجربة.",search:"ابحث عن المنتجات...",loading:"جارٍ تحميل المنتجات…",empty:"لا توجد منتجات منشورة حالياً.",aboutTitle:"اكتشف منتجات مفيدة",aboutText:"تصفح منتجات وأفكاراً عملية للحياة اليومية.",smartTitle:"اتخذ خيارات أذكى",smartText:"اقرأ أوصافاً واضحة لكل منتج.",saveTitle:"احفظ المفضلة",saveText:"أنشئ حساباً لحفظ المنتجات التي تعجبك.",accountTitle:"احتفظ باكتشافاتك المفضلة.",accountText:"انضم لحفظ المنتجات والعودة إليها لاحقاً.",footer:"اختيارات ذكية للحياة اليومية."}
 };
 const t=(key:string)=>copy[locale][key]??copy.en[key]??key;
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=["ur","ar","fa","he"].includes(locale)?"rtl":"ltr";},[locale]);
 const [products,setProducts]=useState<Product[]>([]);
 const [productsLoading,setProductsLoading]=useState(true);
 const [productsError,setProductsError]=useState("");
 const [productsRetry,setProductsRetry]=useState(0);
 const [query,setQuery]=useState(""); const [category,setCategory]=useState("All");
 const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [mode,setMode]=useState<"signup"|"login">("signup");
 const [user,setUser]=useState<string|null>(null); const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 useEffect(()=>{
  let active=true;
  async function loadProducts(){
   setProductsLoading(true);
   setProductsError("");
   try{
    const sb=supabaseBrowser();
    const {data,error}=await sb.from("products")
     .select("id,name,slug,category,description,image_url,affiliate_url,featured")
     .eq("published",true)
     .order("created_at",{ascending:false});
    if(error) throw error;
    if(active) setProducts((data??[]) as Product[]);
   }catch(err){
    console.error("Smart Finds product catalogue failed to load:",err);
    if(active){
     setProducts([]);
     setProductsError(err instanceof Error?err.message:"An unexpected error occurred while loading products.");
    }
   }finally{
    if(active) setProductsLoading(false);
   }
  }
  void loadProducts();
  return ()=>{active=false;};
 },[productsRetry]);
 useEffect(()=>{
  let active=true;
  let subscription:{unsubscribe:()=>void}|undefined;
  try{
   const sb=supabaseBrowser();
   void sb.auth.getUser().then(({data,error})=>{
    if(active&&!error) setUser(data.user?.email??null);
   }).catch(err=>console.error("Smart Finds auth check failed:",err));
   const result=sb.auth.onAuthStateChange((_e,s)=>{if(active)setUser(s?.user.email??null);});
   subscription=result.data.subscription;
  }catch(err){
   console.error("Smart Finds auth client could not start:",err);
  }
  return ()=>{active=false;subscription?.unsubscribe();};
 },[]);
 const categories=useMemo(()=>["All",...Array.from(new Set(products.map(p=>p.category)))],[products]);
 const filtered=products.filter(p=>(category==="All"||p.category===category)&&(`${p.name} ${p.description} ${p.category}`).toLowerCase().includes(query.toLowerCase()));
 async function auth(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const sb=supabaseBrowser();const r=mode==="signup"?await sb.auth.signUp({email,password}):await sb.auth.signInWithPassword({email,password});if(r.error)throw r.error;setMessage(mode==="signup"&&!r.data.session?"Account created. Check your email to confirm it.":"You are signed in.");}catch(err){setMessage(err instanceof Error?err.message:"Could not complete request.");}finally{setBusy(false);}}
 async function logout(){const {error}=await supabaseBrowser().auth.signOut();setMessage(error?.message??"Signed out.");}
 async function save(id:string){if(!user){setMessage("Please create an account or log in to save finds.");document.getElementById("account")?.scrollIntoView({behavior:"smooth"});return;}const sb=supabaseBrowser();const {data:u}=await sb.auth.getUser();if(!u.user)return;const {error}=await sb.from("saved_products").upsert({user_id:u.user.id,product_id:id},{onConflict:"user_id,product_id",ignoreDuplicates:true});setMessage(error?error.message:"Saved to your account.");}
 async function sendChat(e:React.FormEvent){e.preventDefault();const question=chatInput.trim();if(!question||chatBusy)return;const previous=chatMessages;setChatMessages([...previous,{role:"user",text:question}]);setChatInput("");setChatBusy(true);setChatError("");try{const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:question,history:previous.slice(-8),products:products.map(p=>({name:p.name,category:p.category,description:p.description,hasAffiliateLink:Boolean(p.affiliate_url)}))})});const data=await response.json();if(!response.ok)throw new Error(data.error??"The assistant could not reply.");setChatMessages(v=>[...v,{role:"model",text:data.answer}]);}catch(err){setChatError(err instanceof Error?err.message:"Please try again.");}finally{setChatBusy(false);}}
 return <main>
  <header className="top"><a className="logo" href="#"><span>✦</span> SMART FINDS</a><nav><a href="#discover">{t("discover")}</a><a href="#about">{t("about")}</a><a href="#account">{t("account")}</a></nav><select aria-label="Choose language" value={locale} onChange={e=>setLocale(e.target.value)} style={{background:"#111827",color:"#f7f9fc",border:"1px solid #263246",borderRadius:20,padding:"9px",maxWidth:170}}>{languages.map(([code,name])=><option key={code} value={code}>{name}</option>)}</select><span title="Full homepage translations currently available in English, Urdu, Spanish, Russian and Arabic" style={{fontSize:10,color:"#94a3b8",maxWidth:90,lineHeight:1.2}}>5 full translations; more coming</span><a className="smallBtn" href="#account">{user?"My account":"Join free"}</a></header>
  <section className="hero"><div className="heroText"><div className="kicker"><i/> {t("kicker")}</div><h1>{t("headline")}</h1><p>{t("intro")}</p><div className="heroActions"><a className="primary" href="#discover">{t("explore")} <b>↗</b></a><a className="secondary" href="#account">{t("create")}</a></div><div className="trust">Curated discoveries <span>·</span> Useful ideas <span>·</span> Free to join</div></div><div className="heroVisual"><div className="glow"></div><div className="orbit"></div><div className="showcase"><span className="star">✧</span><div className="bigIcon">✦</div><small>THE SMARTER WAY TO DISCOVER</small><strong>SMART<br/><em>FINDS.</em></strong><div className="showFoot">GOOD FINDS. EVERYDAY WINS.</div></div><div className="float f1">✧ Useful finds</div><div className="float f2">✦ Fresh ideas</div></div></section>
  <section className="benefits" id="about"><article><b>01 / EXPLORE</b><h3>{t("aboutTitle")}</h3><p>{t("aboutText")}</p></article><article><b>02 / GET INSPIRED</b><h3>{t("smartTitle")}</h3><p>{t("smartText")}</p></article><article><b>03 / SAVE</b><h3>{t("saveTitle")}</h3><p>{t("saveText")}</p></article></section>
  <section className="discover" id="discover"><div className="sectionHead"><div><div className="kicker">{t("collection")}</div><h2>{t("finds")}</h2><p>Useful picks for the things you do every day.</p></div><div className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("search")}/></div></div>
  <div className="filters">{categories.map(c=><button key={c} className={category===c?"chosen":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
  <div className="products">{productsLoading?<div className="empty" role="status">{t("loading")}</div>:productsError?<div className="empty" role="alert"><strong>We couldn't load the product collection.</strong><p>{productsError}</p><button onClick={()=>setProductsRetry(v=>v+1)}>Try again</button></div>:filtered.length?filtered.map(p=><article className="product" key={p.id}><div className="productImage">{p.image_url?<img src={p.image_url} alt={p.name}/>:<span aria-label="Product image coming soon">✦</span>}{p.featured&&<label>FEATURED</label>}</div><div className="productBody"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p><div className="productActions"><button onClick={()=>save(p.id)}>♡ Save</button>{p.affiliate_url?<a href={p.affiliate_url} target="_blank" rel="noopener noreferrer sponsored">View find ↗</a>:<span className="soon">Link coming soon</span>}</div></div></article>):products.length===0?<div className="empty">No published finds yet. We're preparing the first collection.</div>:<div className="empty">No finds match your search. Try another keyword or category.</div>}</div>
  <p className="disclosure"><strong>Affiliate disclosure:</strong> Some product links are paid/affiliate links. We may earn a commission if you make a qualifying purchase, at no extra cost to you. This does not affect the price you pay. <a href="/affiliate-disclosure">Learn more</a>.</p></section>
  <section className="account" id="account"><div><div className="kicker">YOUR SMART FINDS ACCOUNT</div><h2>{t("accountTitle")}</h2><p>{t("accountText")}</p><div className="secure">🔒 Secure sign-in powered by Supabase. Your password is handled by the authentication provider.</div></div><div className="authCard">{user?<><div className="avatar">✓</div><h3>Welcome back!</h3><p className="muted">{user}</p><a className="primary full" href="/account">Open my saved finds →</a><button className="textButton" onClick={logout}>Sign out</button></>:<><div className="tabs"><button className={mode==="signup"?"active":""} onClick={()=>{setMode("signup");setMessage("");}}>Create account</button><button className={mode==="login"?"active":""} onClick={()=>{setMode("login");setMessage("");}}>Log in</button></div><h3>{mode==="signup"?"Join Smart Finds":"Welcome back"}</h3><p className="muted">{mode==="signup"?"Create your free account.":"Log in to access your saved finds."}</p><form onSubmit={auth}><label>Email address</label><input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><label>Password</label><input type="password" required minLength={mode==="signup"?12:8} autoComplete={mode==="signup"?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==="signup"?"At least 12 characters":"Your password"}/><button className="primary full" disabled={busy}>{busy?"Please wait…":mode==="signup"?"Create my account →":"Log in →"}</button></form></>}{message&&<p className="message" role="status">{message}</p>}<small className="fine">By joining, you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.</small></div></section>
  <footer><a className="logo" href="#"><span>✦</span> SMART FINDS</a><span>{t("footer")}</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/affiliate-disclosure">Affiliate Disclosure</a><a href="/cookies">Cookies</a><a href="/payments">Payments</a><a href="/shipping-returns">Shipping & Returns</a><a href="/contact">Contact</a></div><small>© {new Date().getFullYear()} Smart Finds</small></footer>
  <aside aria-label="Smart Finds AI shopping assistant" style={{position:"fixed",right:20,bottom:20,zIndex:50,fontFamily:"inherit"}}>
   {helpOpen&&<div style={{width:350,maxWidth:"calc(100vw - 32px)",height:470,maxHeight:"70vh",display:"flex",flexDirection:"column",background:"#fff",color:"#111827",border:"1px solid #dbe2ea",borderRadius:18,marginBottom:10,boxShadow:"0 16px 48px #0005",overflow:"hidden"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 16px",background:"#111827",color:"#fff"}}><div><strong>Smart Finds AI</strong><div style={{fontSize:11,color:"#a9bdcc",marginTop:3}}>Shopping help · multilingual</div></div><button aria-label="Close assistant" onClick={()=>setHelpOpen(false)} style={{background:"transparent",color:"#fff",border:0,fontSize:20}}>✕</button></div>
    <div aria-live="polite" style={{padding:13,overflowY:"auto",flex:1,display:"flex",flexDirection:"column",gap:9,background:"#f8fafc"}}>
     {chatMessages.map((m,i)=><div key={i} style={{alignSelf:m.role==="user"?"flex-end":"flex-start",maxWidth:"88%",background:m.role==="user"?"#dff7f7":"#fff",border:"1px solid #e2e8f0",borderRadius:13,padding:"9px 11px",fontSize:13,lineHeight:1.5,whiteSpace:"pre-wrap"}}>{m.text}</div>)}
     {chatBusy&&<div style={{fontSize:12,color:"#64748b"}}>Thinking…</div>}
    </div>
    {chatError&&<p role="alert" style={{margin:"6px 12px",fontSize:11,color:"#b91c1c"}}>{chatError}</p>}
    <form onSubmit={sendChat} style={{display:"flex",gap:7,padding:10,borderTop:"1px solid #e2e8f0"}}>
     <input value={chatInput} onChange={e=>setChatInput(e.target.value)} maxLength={1200} placeholder="Ask about products or shopping…" aria-label="Message the AI assistant" style={{minWidth:0,flex:1,border:"1px solid #cbd5e1",borderRadius:20,padding:"10px 12px",color:"#111827",background:"#fff",fontSize:13}}/>
     <button type="submit" disabled={chatBusy||!chatInput.trim()} style={{border:0,borderRadius:20,padding:"0 14px",background:"#111827",color:"#fff",fontWeight:700,opacity:chatBusy||!chatInput.trim()?.5:1}}>Send</button>
    </form>
   </div>}
   <button onClick={()=>setHelpOpen(v=>!v)} aria-expanded={helpOpen} style={{background:"linear-gradient(100deg,#8ceaf4,#c8a8ff)",color:"#101521",border:0,borderRadius:999,padding:"13px 18px",fontWeight:800,boxShadow:"0 6px 20px #0004",cursor:"pointer"}}>✦ Chat with AI</button>
  </aside>
 </main>
}
