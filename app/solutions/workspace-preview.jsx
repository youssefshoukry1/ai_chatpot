import {
  MessageSquare, House, MessageCircle, Bot, Book, ShoppingBag, ChartColumn,
  Bell, Search, Globe, Settings, User, Sparkles, TrendingUp, Clock, ChevronDown,
  RefreshCw, Package, RotateCcw, Truck, Ruler, Percent, CreditCard, Ban, Menu
} from "lucide-react";
import s from "./workspace-preview.module.css";

const nav = [House, MessageCircle, Bot, Book, ShoppingBag, ChartColumn];
const metrics = [MessageCircle, Sparkles, TrendingUp, Clock];
const icons = [Package, RotateCcw, Truck, Ruler, Percent, CreditCard, RefreshCw, Ban, Menu];
const times = ["1.2","0.9","1.4","0.8","1.1","2.1","1.0","1.5","0.7"];
const ids = ["7D14…QxT9","2Lp8…VnR3","X9q7…T5pK","9Rb2…GdW8","1Hz6…PkJ1","Z3a5…LmN4","8Yt9…BcX6","4Np3…HfF2","6Qb1…NtV8"];

export default function WorkspacePreview({ german, record }) {
  const t = (en,de) => german ? de : en;
  const labels = t(["Dashboard","Conversations","AI Agent","Knowledge Base","Orders & Returns","Analytics"],
    ["Dashboard","Gespräche","KI-Agent","Wissensdatenbank","Bestellungen","Analysen"]);
  const stats = t(["Total Conversations","AI Resolved","Escalated to Team","Saved Support Hours"],
    ["Gespräche gesamt","Von KI gelöst","Weitergeleitet","Gesparte Stunden"]);
  const values = t(["1,284","1,176 (91.6%)","2.4%","482 hrs"],["1.284","1.176 (91,6 %)","2,4 %","482 Std."]);
  const topics = [record, ...t(["Return Policy","Shipping Delay","Product Sizing","Discount Code","Payment Issue","Refund Status","Cancel Order","Sizing Guide"],
    ["Rückgaberecht","Lieferverzug","Produktgröße","Rabattcode","Zahlungsproblem","Erstattung","Stornierung","Größentabelle"])];
  const sample = t("Sample data","Beispieldaten");

  function draw(small) {
    const x = small ? 16 : 228;
    const w = small ? 368 : 979;
    return <svg className={small ? s.mobile : s.desktop} viewBox={small ? "0 0 400 560" : "0 0 1230 768"} role="img"
      aria-label={"Shopreply · " + sample + " · " + record}>
      <rect width="100%" height="100%" fill="#0b0b0b"/>
      <MessageSquare x={22} y={24} size={21}/><text x="50" y="41" fontSize="20" fontWeight="bold">Shopreply</text>
      <text x={small ? 380 : 1035} y="40" textAnchor="end" fill="#aaa">{sample}</text>
      {!small && <>
        <path d="M194 26V740 M14 70H168 M222 70H1205" stroke="#292929"/>
        <text x="222" y="40" fontSize="14">{t("All Channels　 Automations　 Integrations　 Settings","Alle Kanäle　 Automationen　 Integrationen　 Einstellungen")}</text>
        {[Bell,Search,Globe,Settings,User].map((Icon,i)=><Icon key={i} x={1050+i*35} y={26} size={17} color="#aaa"/>)}
        <rect x="14" y="140" width="154" height="35" rx="8" fill="#1c1c1c"/>
        {nav.map((Icon,i)=><g key={i} transform={"translate(25 "+(103+i*46)+")"}>
          <Icon size={16} color="#bbb"/><text x="29" y="13" fontSize="13">{labels[i]}</text>
        </g>)}
        <rect x="14" y="592" width="154" height="98" rx="8" fill="#191919" stroke="#292929"/>
        <text x="30" y="625">Shopreply Pro</text>
        <text x="30" y="651" fill="#aaa">{t("AI features","KI-Funktionen")}</text>
        <text x="30" y="674" fill="#aaa">{t("Learn more","Mehr erfahren")} →</text>
        <User x={25} y={714}/><text x="60" y="726">Adrian</text><text x="60" y="742" fill="#aaa">Shopreply Pro</text>
      </>}
      {metrics.map((Icon,i)=>{
        const width = small ? 180 : 234;
        return <g key={i} transform={"translate("+(x+(small ? i%2*188 : i*248))+" "+(small ? 60+Math.floor(i/2)*83 : 94)+")"}>
          <rect width={width} height={small ? 75 : 107} rx="9" stroke="#303030" fill="#151515"/>
          <text x="14" y="27" fill="#bbb" fontSize="11">{stats[i]}</text>
          <rect x={width-40} y="12" width="28" height="28" rx="6" fill="#252525"/>
          <Icon x={width-33} y={19} size={14}/>
          <text x="14" y={small ? 57 : 75} fontSize={small ? 17 : 20} fontWeight="bold">{values[i]}</text>
        </g>;
      })}
      <g transform={"translate("+x+" 231)"}>
        <rect width={small ? 368 : 390} height="32" rx="7" fill="#232323"/>
        <rect x="4" y="3" width="70" height="26" rx="6" fill="white"/>
        {t(["All Chats","AI Resolved","Escalated","Returns & Refunds"],["Alle Chats","KI-Antwort","Weitergeleitet","Retouren"]).map((label,i)=>
          <text key={label} x={[10,86,174,265][i]} y="21" fill={i ? "#bbb" : "#111"} fontSize={small ? 11 : 12}>{label}</text>)}
        {!small && <>
          <Search x={494} y={8} size={16}/>
          {t(["All channels","All topics","Status","Last 30 days"],["Alle Kanäle","Themen","Status","Letzte 30 Tage"]).map((label,i)=>
            <g key={label} transform={"translate("+(524+i*107)+" 0)"}>
              <rect width="102" height="31" rx="6" stroke="#303030" fill="none"/>
              <text x="7" y="20" fontSize="11">{label}</text><ChevronDown x={85} y={10} size={12}/>
            </g>)}
          <RefreshCw x={960} y={8} size={16}/>
        </>}
      </g>
      <g transform={"translate("+x+" "+(small ? 268 : 285)+")"}>
        {t(["Topic / Intent","Date","Store / Channel","Response Time","Customer","Status"],["Thema","Datum","Kanal","Antwortzeit","Kunde","Status"]).map((label,i)=>
          (!small || !i || i===5) && <text key={label} x={i===5?w:[0,280,425,575,724][i]} textAnchor={i===5?"end":"start"} y="30" fill="#bbb" fontSize="11">{label}</text>)}
        {icons.slice(0,small?5:9).map((Icon,i)=>{
          const escalated = [2,5,7].includes(i);
          const status = escalated ? t("Escalated","Weitergeleitet") : t("Resolved","Gelöst");
          return <g key={i} transform={"translate(0 "+(42+i*47)+")"}>
            <path d={"M0 0H"+w} stroke="#262626"/>
            <rect y="13" width="21" height="21" rx="5" fill="#202020"/>
            <Icon x={4} y={17} size={13} color="#bbb"/>
            <text x="32" y="28">{topics[i].length>23 ? topics[i].slice(0,22)+"…" : topics[i]}{!small && topics[i].length<19 && " — "+(escalated?status:t("Auto-replied","KI-Antwort"))}</text>
            {!small && <>
              <text x="280" y="28">{t(["Oct 3","Oct 2","Oct 1","Sep 30","Sep 28","Sep 27"],["3. Okt.","2. Okt.","1. Okt.","30. Sep.","28. Sep.","27. Sep."])[Math.max(Math.floor(i/2),i-3)]} 2025</text>
              <text x="425" y="28">{i%3 ? "WooCommerce" : "Shopify Web"}</text>
              <text x="575" y="28">{german ? times[i].replace(".",",") : times[i]}s</text>
              <text x="724" y="28">{ids[i]}</text>
            </>}
            <rect x={w-84} y="13" width="84" height="21" rx="5" stroke="#303030" fill={escalated?"none":"#282828"}/>
            <text x={w-42} textAnchor="middle" y="27" fontSize="11">{status}</text>
          </g>;
        })}
      </g>
    </svg>;
  }

  return <div className={s.capture}>{draw(false)}{draw(true)}</div>;
}
