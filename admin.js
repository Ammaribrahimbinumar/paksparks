(() => {
  const cfg=window.PAKSPARK_SUPABASE||{};
  const $=id=>document.getElementById(id);
  const configured=cfg.url&&cfg.anonKey&&!cfg.url.includes("YOUR-PROJECT")&&!cfg.anonKey.includes("YOUR_");
  let db=null,view="overview",cache={requests:[],projects:[],products:[],orders:[]};
  const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money=n=>"PKR "+Number(n||0).toLocaleString("en-PK");
  function message(s){$("loginMessage").textContent=s}
  function notice(s){$("notice").hidden=!s;$("notice").textContent=s||""}
  function setConnected(ok){$("connectionLabel").textContent=ok?"Database connected":"Not connected";$("dbStatus").textContent=ok?"Supabase connected":"Configuration required"}
  function showDashboard(user){$("loginPanel").hidden=true;$("dashboard").hidden=false;$("signOut").hidden=false;document.querySelector(".live-pill").innerHTML='<i></i> '+escapeHtml(user.email||"AUTHENTICATED");loadData()}
  async function ensureAdvancedProjects(){
    const listings=[
      {slug:"ai-face-attendance",title:"AI-Powered Face Recognition Attendance System",category:"AI & Computing",summary:"Build a consent-based attendance kiosk using face recognition, timestamped records and a local dashboard.",description:"Create a Raspberry Pi or PC-based attendance prototype that detects and recognizes enrolled participants, records timestamps and displays attendance on a local dashboard. Use informed consent for enrolment, provide a non-biometric attendance alternative, restrict access to records, and define secure retention and deletion procedures.",specifications:{platform:"Raspberry Pi 4/5 or laptop",vision:"Face detection and matching for enrolled users",attendance:"Timestamped attendance records and local dashboard",privacy:"Informed opt-in, non-biometric alternative, access controls and retention/deletion policy",extensions:"Liveness checks and CSV export"},bom:["Raspberry Pi 4/5 or laptop","Camera module or USB webcam","Display","Optional buzzer","Local database and storage","Regulated power supply"],difficulty:"Advanced",estimated_days:42,currency:"PKR",featured:true,published:true,image_path:"assets/catalog/rfid.svg"},
      {slug:"smart-dustbin",title:"Smart Dustbin with Automatic Lid & Fill-Level Monitoring",category:"Smart Cities & Automation",summary:"Build a touch-free dustbin with automatic lid operation and fill-level monitoring.",description:"Use an ultrasonic sensor to detect a nearby hand and open the lid with a servo. A second sensor measures the waste level; an ESP32 can optionally send a full-bin alert to a local or mobile dashboard.",specifications:{lid:"Touch-free automatic opening and closing",sensing:"Ultrasonic hand detection and fill-level measurement",controller:"Arduino Uno or ESP32",extensions:"OLED status, buzzer alert and IoT dashboard"},bom:["Arduino Uno or ESP32","Two ultrasonic sensors","SG90 servo or suitable geared actuator","Small bin with hinged lid","Optional OLED display or buzzer"],difficulty:"Beginner",estimated_days:14,currency:"PKR",featured:true,published:true,image_path:"assets/catalog/hc.svg"}
    ];
    const slugs=listings.map(x=>x.slug);
    const {data:existing,error:readError}=await db.from("projects").select("slug").in("slug",slugs);
    if(readError)throw readError;
    const present=new Set((existing||[]).map(x=>x.slug));
    const missing=listings.filter(x=>!present.has(x.slug));
    if(!missing.length)return;
    const {error:insertError}=await db.from("projects").insert(missing);
    if(insertError)throw insertError;
    notice("Added the two missing built-in projects to the database. You can now manage them below.");
  }
  async function loadData(){
    if(!db)return;
    notice("");
    try{await ensureAdvancedProjects()}catch(err){notice("Could not add the two missing projects: "+(err.message||"Check database permissions and run the advanced-projects SQL migration."));}

    const [r,p,c,o,l]=await Promise.all([
      db.from("project_requests").select("id,reference,customer_name,email,phone,country,institution,title,category,requirements,budget,requested_delivery,status,created_at").order("created_at",{ascending:false}).limit(100),
      db.from("projects").select("id,title,category,published,image_path,created_at").order("created_at",{ascending:false}).limit(100),
      db.from("products").select("id,title,category,price_amount,active,stock_quantity,image_path").order("created_at",{ascending:false}).limit(100),
      db.from("orders").select("id,order_number,customer_name,email,phone,country,city,province,address,postal_code,shipping_charge,total,currency,payment_status,status,created_at").order("created_at",{ascending:false}).limit(100),
      db.from("order_lines").select("id,order_id,description,quantity,unit_price,line_total").order("id",{ascending:true})
    ]);
    const err=[r.error,p.error,c.error,o.error].find(Boolean);
    if(err){notice("Database query failed: "+err.message+" — check that schema.sql is applied and this account is listed in admin_members.");return}
    cache={requests:r.data||[],projects:p.data||[],products:c.data||[],orders:o.data||[],orderLines:l.data||[]};
    $("requestBadge").textContent=cache.requests.filter(x=>x.status==="new").length;
    $("metrics").innerHTML=[["OPEN ENQUIRIES",cache.requests.filter(x=>!["rejected","converted"].includes(x.status)).length],["PROJECT LISTINGS",cache.projects.length],["ACTIVE COMPONENTS",cache.products.filter(x=>x.active).length],["LOW STOCK",cache.products.filter(x=>Number(x.stock_quantity||0)<5).length],["ORDERS",cache.orders.length]].map(x=>'<div class="metric"><small>'+x[0]+'</small><strong>'+x[1]+'</strong></div>').join("");
    renderView();
  }
  function renderView(){
    const titles={overview:"Overview",requests:"Project enquiries",projects:"Project catalogue",products:"Component catalogue",orders:"Orders"};
    $("viewTitle").textContent=titles[view];$("tableTitle").textContent={overview:"Recent project enquiries",requests:"All project enquiries",projects:"Manage project listings",products:"Manage components",orders:"Manage customer orders"}[view];
    let html="";
    if(view==="overview"||view==="requests"){
      const rows=cache.requests.slice(0,view==="overview"?8:100);
      html=rows.length?'<table><thead><tr><th>REFERENCE</th><th>CUSTOMER / PROJECT</th><th>CATEGORY</th><th>RECEIVED</th><th>STATUS</th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+escapeHtml(x.reference)+'</b></td><td>'+escapeHtml(x.customer_name)+'<small>'+escapeHtml(x.title)+' · '+escapeHtml(x.email)+'</small></td><td>'+escapeHtml(x.category)+'</td><td>'+new Date(x.created_at).toLocaleDateString()+'</td><td><select class="status-select" data-request="'+x.id+'">'+["new","reviewing","quoted","revision_requested","approved","rejected","converted"].map(s=>'<option '+(s===x.status?"selected":"")+'>'+s+'</option>').join("")+'</select></td></tr>').join("")+'</tbody></table>':'<div class="empty">No enquiries yet. New customer requests will appear here.</div>';
    }else if(view==="orders"){
      const rows=cache.orders;
      html=rows.length?'<table><thead><tr><th>ORDER</th><th>CUSTOMER / CONTACT</th><th>DELIVERY</th><th>TOTAL</th><th>PAYMENT</th><th>FULFILMENT</th><th>DATE</th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+escapeHtml(x.order_number)+'</b></td><td>'+escapeHtml(x.customer_name)+'<small>'+escapeHtml(x.email)+' · '+escapeHtml(x.phone)+'</small></td><td>'+escapeHtml(x.city)+', '+escapeHtml(x.country)+'<small>'+escapeHtml(x.address)+'</small></td><td>'+money(x.total)+'</td><td>'+escapeHtml(x.payment_status==='cash_on_delivery'?'Cash on Delivery':x.payment_status)+'</td><td><select class="order-status" data-order="'+x.id+'">'+["pending_payment","advance_paid","in_development","testing","quality_control","ready_for_dispatch","shipped","delivered","completed","cancelled"].map(s=>'<option '+(s===x.status?"selected":"")+'>'+s+'</option>').join("")+'</select></td><td>'+new Date(x.created_at).toLocaleDateString()+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No customer orders yet.</div>';
    }else{
      const arr=view==="projects"?cache.projects:cache.products;
      html=arr.length?'<table><thead><tr><th>IMAGE</th><th>NAME</th><th>CATEGORY</th><th>'+(view==="projects"?"PUBLISHED":"PRICE / STOCK")+'</th><th>VISIBILITY</th></tr></thead><tbody>'+arr.map(x=>'<tr><td><img class="catalog-thumb" src="'+escapeHtml(x.image_path||"assets/image-placeholder.svg")+'" alt="" onerror="this.src=\'assets/image-placeholder.svg\'"><label class="row-image-upload">Change image<input type="file" accept="image/png,image/jpeg,image/webp,image/avif" data-image-upload="'+view+'" data-id="'+x.id+'"></label></td><td><b>'+escapeHtml(x.title)+'</b></td><td>'+escapeHtml(x.category)+'</td><td>'+(view==="projects"?"—":money(x.price_amount)+"<small>Stock: "+Number(x.stock_quantity||0)+"</small>")+'</td><td><label style="display:flex;align-items:center;gap:8px;margin:0"><input style="width:auto" type="checkbox" data-toggle="'+view+'" data-id="'+x.id+'" '+((view==="projects"?x.published:x.active)?"checked":"")+'> '+((view==="projects"?x.published:x.active)?"Visible":"Hidden")+'</label></td></tr>').join("")+'</tbody></table>':'<div class="empty">No records yet. Add your first listing using the form above.</div>';
    }
    if(view==="products")html='<form id="catalogCreate" class="catalog-create"><b>ADD COMPONENT</b><input name="sku" required placeholder="SKU (e.g. esp32)"><input name="title" required placeholder="Product name"><input name="category" required placeholder="Category"><input name="price_amount" type="number" min="0" step="0.01" required placeholder="PKR price"><input name="stock_quantity" type="number" min="0" step="1" required placeholder="Stock"><input name="description" placeholder="Short description"><label class="upload-field">PRODUCT IMAGE<input name="image_file" type="file" accept="image/png,image/jpeg,image/webp,image/avif" required></label><button type="submit" class="primary-btn">Upload & add component</button></form>'+html;
    if(view==="projects")html='<form id="catalogCreate" class="catalog-create"><b>ADD PROJECT</b><input name="slug" required placeholder="URL slug"><input name="title" required placeholder="Project title"><input name="category" required placeholder="Category"><input name="summary" required placeholder="Short summary"><input name="difficulty" placeholder="Difficulty (Beginner)"><input name="estimated_days" type="number" min="1" placeholder="Estimated days"><label class="upload-field">PROJECT IMAGE<input name="image_file" type="file" accept="image/png,image/jpeg,image/webp,image/avif" required></label><button type="submit" class="primary-btn">Upload & add project</button></form>'+html;
    $("tableArea").innerHTML=html;
    if(view==="orders"||view==="overview"||view==="requests"){
      const records=view==="orders"?cache.orders:cache.requests.slice(0,view==="overview"?8:100);
      const rows=[...$("tableArea").querySelectorAll("table tbody tr")].filter((_,i)=>i%1===0);
      let rowIndex=0;
      rows.forEach(row=>{
        if(row.classList.contains("detail-row"))return;
        const record=records[rowIndex++];if(!record)return;
        const cell=document.createElement("td");
        const button=document.createElement("button");button.type="button";button.className="expand-toggle";button.textContent="View details +";button.setAttribute("aria-expanded","false");
        cell.appendChild(button);row.appendChild(cell);
        const detail=document.createElement("tr");detail.className="detail-row";detail.hidden=true;
        const content=document.createElement("td");content.colSpan=view==="orders"?8:6;
        const panel=document.createElement("div");panel.className="record-details";
        const add=(label,value,wide=false)=>{const box=document.createElement("div");if(wide)box.className="detail-wide";const small=document.createElement("small");small.textContent=label;const strong=document.createElement(wide?"p":"b");strong.textContent=value||"Not provided";box.append(small,strong);panel.appendChild(box)};
        if(view==="orders"){
          add("EMAIL",record.email);add("PHONE",record.phone);add("COUNTRY / PROVINCE / CITY",(record.country||"")+" / "+(record.province||"")+" / "+(record.city||""));add("FULL DELIVERY ADDRESS",record.address,true);add("POSTAL CODE",record.postal_code);
          const box=document.createElement("div");box.className="detail-wide";const label=document.createElement("small");label.textContent="ORDER ITEMS";box.appendChild(label);
          const items=cache.orderLines.filter(item=>item.order_id===record.id);
          if(items.length){items.forEach(item=>{const line=document.createElement("div");line.className="order-item-line";line.textContent=item.description+" × "+item.quantity+" — "+money(item.line_total);box.appendChild(line)})}else{const p=document.createElement("p");p.textContent="No item details available.";box.appendChild(p)}panel.appendChild(box);add("DELIVERY CHARGE",money(record.shipping_charge));add("DELIVERY CHARGE",money(record.shipping_charge));add("ORDER TOTAL",money(record.total));
        }else{add("PHONE",record.phone);add("INSTITUTION",record.institution);add("COUNTRY",record.country);add("BUDGET",record.budget);add("REQUESTED DELIVERY",record.requested_delivery);add("PROJECT REQUIREMENTS",record.requirements,true)}
        content.appendChild(panel);detail.appendChild(content);row.after(detail);
        button.onclick=()=>{detail.hidden=!detail.hidden;const open=!detail.hidden;button.textContent=open?"Hide details −":"View details +";button.setAttribute("aria-expanded",String(open))};
      });
    }
    const createForm=$("catalogCreate");
    if(createForm)createForm.onsubmit=async e=>{e.preventDefault();const submit=createForm.querySelector('button[type="submit"]');submit.disabled=true;submit.textContent="Uploading image…";const values=Object.fromEntries(new FormData(createForm).entries()),file=createForm.querySelector('[name="image_file"]').files[0];let table,payload,kind=view==="products"?"products":"projects";try{const safeName=file.name.toLowerCase().replace(/[^a-z0-9._-]+/g,"-"),path=kind+"/"+Date.now()+"-"+safeName;const {error:uploadError}=await db.storage.from("catalog-images").upload(path,file,{upsert:false,contentType:file.type,cacheControl:"3600"});if(uploadError)throw uploadError;const {data:urlData}=db.storage.from("catalog-images").getPublicUrl(path);const image_path=urlData.publicUrl;if(kind==="products"){table="products";payload={sku:values.sku,title:values.title,category:values.category,description:values.description,price_amount:Number(values.price_amount),stock_quantity:Number(values.stock_quantity),currency:"PKR",active:true,image_path}}else{table="projects";payload={slug:values.slug,title:values.title,category:values.category,summary:values.summary,difficulty:values.difficulty||"Beginner",estimated_days:values.estimated_days?Number(values.estimated_days):null,published:true,image_path}}const {error}=await db.from(table).insert(payload);if(error)throw error;notice("Listing and image uploaded successfully.");createForm.reset();await loadData()}catch(err){notice("Could not add listing: "+(err.message||"Check the Storage setup and try again."))}finally{submit.disabled=false;submit.textContent=kind==="products"?"Upload & add component":"Upload & add project"}};
    document.querySelectorAll(".order-status").forEach(el=>el.onchange=async()=>{const {error}=await db.from("orders").update({status:el.value}).eq("id",el.dataset.order);if(error){notice(error.message);return}notice("Order status updated.");loadData()});
    document.querySelectorAll("[data-request]").forEach(el=>el.onchange=async()=>{const {error}=await db.from("project_requests").update({status:el.value}).eq("id",el.dataset.request);if(error){notice(error.message);return}notice("Enquiry status updated.");loadData()});
    document.querySelectorAll("[data-toggle]").forEach(el=>el.onchange=async()=>{const table=el.dataset.toggle==="projects"?"projects":"products",field=el.dataset.toggle==="projects"?"published":"active";const {error}=await db.from(table).update({[field]:el.checked}).eq("id",el.dataset.id);if(error){notice(error.message);el.checked=!el.checked;return}loadData()});
    document.querySelectorAll("[data-image-upload]").forEach(el=>el.onchange=async()=>{const file=el.files[0];if(!file)return;const kind=el.dataset.imageUpload,table=kind==="projects"?"projects":"products",safeName=file.name.toLowerCase().replace(/[^a-z0-9._-]+/g,"-"),path=kind+"/"+el.dataset.id+"-"+Date.now()+"-"+safeName;el.disabled=true;try{const {error:uploadError}=await db.storage.from("catalog-images").upload(path,file,{upsert:false,contentType:file.type,cacheControl:"3600"});if(uploadError)throw uploadError;const {data:urlData}=db.storage.from("catalog-images").getPublicUrl(path);const {error}=await db.from(table).update({image_path:urlData.publicUrl}).eq("id",el.dataset.id);if(error)throw error;notice("Image updated successfully.");await loadData()}catch(err){notice("Image upload failed: "+(err.message||"Check Storage setup."));el.disabled=false}});
  }
  document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{view=b.dataset.view;document.querySelectorAll("[data-view]").forEach(x=>x.classList.toggle("active",x===b));renderView()});
  $("refresh").onclick=loadData;
  const splash=$("brandLoader");if(splash){const dismiss=()=>{splash.classList.add("loader-out");setTimeout(()=>splash.remove(),650)};window.addEventListener("load",()=>setTimeout(dismiss,650),{once:true});setTimeout(dismiss,4500);}
  $("loginForm").onsubmit=async e=>{e.preventDefault();if(!db){message("Supabase is not configured. Follow the setup instructions in README.md.");return}const f=new FormData(e.target);const {data,error}=await db.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});if(error){message(error.message);return}const {data:allowed,error:roleError}=await db.from("admin_members").select("role").eq("user_id",data.user.id).maybeSingle();if(roleError||!allowed){await db.auth.signOut();message("This account is not authorised for the admin workspace.");return}showDashboard(data.user)};
  $("signOut").onclick=async()=>{await db.auth.signOut();location.reload()};
  $("adminLink");
  if(!configured){setConnected(false);message("Admin backend not configured yet.");notice("Setup required: create supabase-config.js from supabase-config.example.js, apply the SQL schema and bootstrap your first admin. No insecure local password is provided.");$("loginPanel").hidden=false}
  else if(!window.supabase){message("Supabase client failed to load. Check your connection.");setConnected(false)}
  else{db=window.supabase.createClient(cfg.url,cfg.anonKey);setConnected(true);db.auth.getSession().then(async({data})=>{if(data.session){const {data:role}=await db.from("admin_members").select("role").eq("user_id",data.session.user.id).maybeSingle();if(role)showDashboard(data.session.user);else await db.auth.signOut()}})}
})();