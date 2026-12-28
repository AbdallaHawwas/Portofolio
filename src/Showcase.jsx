import { useState } from "react";
const files = import.meta.glob("./screens/*", {eager:true, import:"default"});
const screen = name => files["./screens/"+name];
const captures = {
  daftar:["Dashboard","Products","Sales","Purchases","Stock by warehouse","Customers and suppliers","Cash and banks","Accounts","Reports","Company settings","Dark theme","Sign in"],
  admin:["Dashboard","Store analytics","Products","Create product","Marketing channels","Contact channels"].flatMap(name=>[name+" · Arabic",name+" · English"]),
  amna:["Checkout","Empty cart","Sign in","Registration","Forgot password","Reset password","Contact"].flatMap(name=>[name+" · Arabic",name+" · English"]),
  blog:["Home","Post list","Post reader","Empty categories","Sign in","Registration","Sign-in prompt","Editor account","Create post","Edit post","Empty post list","Post created","Edit saved"],
  "little-pet":["Home","Services menu","Shared secondary page"],
};
const icons = {
  invoices:"M113 38H207V160L195 150L183 160L171 150L159 160L147 150L135 160L123 150L113 160Z M131 65H189M131 84H166M131 119H189",
  payments:"M85 54H235V146H85Z M85 79H235M108 118H132M148 118H166",
  storefront:"M100 78H220L230 156H90Z M132 98V64A28 28 0 0 1 188 64V98",
  vivamix:"M100 61H220L247 134Q241 159 219 143L193 117H128L101 143Q76 159 73 134Z M117 76V105M103 91H131M194 87H196M213 97H215",
  wadimall:"M81 66L160 33L239 66V134L160 167L81 134Z M81 66L160 101L239 66M160 101V167M122 49L200 82V114",
  wazone:"M83 46H237V133H144L103 161V133H83Z M114 78H206M114 101H179",
  "axis-food":"M160 157Q58 128 97 65Q119 46 160 70Q201 46 223 65Q262 128 160 157ZM160 70Q161 24 203 29Q204 59 160 70",
  "vehicle-renting-system":"M77 130V95L101 91L124 57H192L219 91L243 98V130H224M189 130H133M98 130H77M101 91H219M160 57V91M98 130a17 17 0 1 0 34 0a17 17 0 1 0 -34 0M190 130a17 17 0 1 0 34 0a17 17 0 1 0 -34 0",
  "real-estate-broker":"M75 97L160 32L245 97M100 79V159H220V79M141 159V111H179V159",
};
const garments = ["Everyday abaya","Soft scarf","Prayer isdal"];
const fabrics = {Clay:"#984f3c",Pine:"#295c50",Ink:"#25263d"};
function Fashion({style=0,tone="Clay"}){
  return <svg viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" fill="#ead9c6"/><path d="M77 200V95a83 83 0 0 1 166 0V200" fill="#f7eee5"/>
    <path fill={fabrics[tone]} d={["M144 33Q160 57 176 33L209 49L235 112L206 124L188 87L203 178Q160 190 117 178L132 87L114 124L85 112L111 49Z","M121 31L211 52L181 176L91 155Z","M160 24Q191 24 193 64L224 159Q160 198 96 159L127 64Q129 24 160 24M160 42a16 22 0 1 0 1 0Z"][style]} fillRule="evenodd"/>
    <path d={["M160 46V183M144 40L135 180M176 40L185 180","M119 40L209 61M94 145L183 166M118 47L207 68","M148 90L128 172M172 90L192 172M160 91V178"][style]} stroke="#fff3" strokeWidth="3"/>
  </svg>
}
export function Cover({id}){
  if(id==="amna") return <img loading="lazy" alt="" src={screen("admin2.webp")}/>;
  if(captures[id] || id==="images")return <img loading="lazy" alt="" src={screen(id==="images"?"field.png":(id==="little-pet"?"pet":id)+"0.webp")}/>;
  const [bg,accent]=[["#243c36","#d9ff72"],["#322f44","#efb097"],["#27354c","#a6d9f3"]][Object.keys(icons).indexOf(id)%3];
  return <svg viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" fill={bg}/>
    <g fill="none" stroke={accent}>{[85,109,133,157].map(r=><circle key={r} cx="160" cy="100" r={r} opacity=".2"/>)}
    <path d={icons[id]} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"/></g>
  </svg>
}
function Shop(){
  const [style,setStyle]=useState(0), [tone,setTone]=useState("Clay"), [bag,setBag]=useState({});
  const item=garments[style]+" · "+tone, price=[950,220,780][style];
  function change(key,delta){
    setBag(prev=>({...prev,[key]:{price:prev[key]?.price??price,count:(prev[key]?.count||0)+delta}}));
  }
  return <section className="demo"><Fashion style={style} tone={tone}/>
    <div><h2>AMNA · Shopping bag</h2><p>Portfolio demo · Sample prices</p>
    <label>Style<select value={style} onChange={e=>setStyle(Number(e.target.value))}>{garments.map((g,i)=><option key={g} value={i}>{g}</option>)}</select></label>
    <label>Colour<select value={tone} onChange={e=>setTone(e.target.value)}>{Object.keys(fabrics).map(t=><option key={t}>{t}</option>)}</select></label>
    <button onClick={()=>change(item,1)}>Add to bag · EGP {price}</button>
    {Object.entries(bag).filter(([,v])=>v.count).map(([k,v])=><p key={k}>{k} × {v.count} · EGP {v.count*v.price} <button onClick={()=>change(k,-1)} aria-label={"Remove one "+k}>−</button></p>)}
    <p role="status">Total · EGP {Object.values(bag).reduce((sum,v)=>sum+v.count*v.price,0)}</p></div>
  </section>
}
export default function Showcase({id}){
  const [index,select]=useState(0),[mobile,resize]=useState(false);

  const [collection,setCollection]=useState(id==="amna"?"admin":id);
  const labels=captures[collection];
  if(!labels)return <figure className="poster"><Cover id={id}/><figcaption>{id==="images"?"Local API output · Original test illustration":"Project illustration"}</figcaption></figure>;
  const src=screen((id==="little-pet"?"pet":collection)+index+(mobile?"m":"")+".webp");
  return <><section className="gallery">
    <h2>Local screenshots</h2>
    {id==="amna" && <div role="group" aria-label="AMNA gallery">
      {["admin","amna"].map(key=><button key={key} aria-pressed={key===collection}
        onClick={()=>{setCollection(key);select(0)}}>
        {key==="admin"?"Admin panel":"Storefront"}
      </button>)}
    </div>}
    <p>{({
      admin:"Filament admin panel running locally with fictional products, orders and a demo administrator. No live integrations are connected.",
      amna:"Locally rendered storefront components with simulated checkout data. The surrounding site navigation is omitted.",
      daftar:"Local React frontend with simulated business records and API responses.",
      blog:"Local Vue frontend with simulated API responses and original replacement artwork.",
      "little-pet":"Local PHP templates with original replacement illustrations.",
    })[collection]}</p>
    <label>Screen<select value={index} onChange={e=>select(Number(e.target.value))}>{labels.map((name,i)=><option key={name} value={i}>{name}</option>)}</select></label>
    {["Desktop","Mobile"].map((s,i)=><button key={s} aria-pressed={mobile===!!i} onClick={()=>resize(!!i)}>{s}</button>)}
    <div className="stepper">
      <button onClick={()=>select((index+labels.length-1)%labels.length)}>← Previous</button>
      <button onClick={()=>select((index+1)%labels.length)}>Next →</button>
    </div>
    <figure><figcaption aria-live="polite">{index+1} / {labels.length} · {labels[index]} · <a href={src}>Full size</a></figcaption>
    <img src={src} alt={labels[index]+" on "+(mobile?"mobile":"desktop")}/></figure>
  </section>{id==="amna" && <Shop/>}</>
}
