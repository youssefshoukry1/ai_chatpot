import {
  MessageSquare, House, MessageCircle, Bot, Book, ShoppingBag, ChartColumn,
  Bell, Search, Globe, Settings, User
} from "lucide-react";
import s from "./workspace-preview.module.css";

const nav = [House, MessageCircle, Bot, Book, ShoppingBag, ChartColumn];
export default function WorkspacePreview({ german, record, scene, rows }) {
  const t = (en,de) => german ? de : en;
  const labels = t(["Dashboard","Conversations","AI Agent","Knowledge Base","Orders & Returns","Analytics"],
    ["Dashboard","Gespräche","KI-Agent","Wissensdatenbank","Bestellungen","Analysen"]);
  const sample = t("Sample data","Beispieldaten");

  function draw(small) {
    const x = small ? 16 : 228;
    const w = small ? 368 : 979;
    return <svg className={small ? s.mobile : s.desktop} viewBox={small ? "0 0 400 450" : "0 0 1230 768"} role="img"
      aria-label={"Shopreply · " + sample + " · " + record}>
      <rect width="100%" height="100%" fill="#0b0b0b"/>
      <MessageSquare x={22} y={24} size={21}/><text x="50" y="41" fontSize="20" fontWeight="bold">Shopreply</text>
      <text x={small ? 380 : 1035} y="40" textAnchor="end" fill="#aaa">{sample}</text>
      {!small && <>
        <path d="M194 26V740 M14 70H168 M222 70H1205" stroke="#292929"/>
        <text x="222" y="40" fontSize="14">{t("All Channels　 Automations　 Integrations　 Settings","Alle Kanäle　 Automationen　 Integrationen　 Einstellungen")}</text>
        {[Bell,Search,Globe,Settings,User].map((Icon,i)=><Icon key={i} x={1050+i*35} y={26} size={17} color="#aaa"/>)}
        <rect x="14" y="232" width="154" height="35" rx="8" fill="#1c1c1c"/>
        {nav.map((Icon,i)=><g key={i} transform={"translate(25 "+(103+i*46)+")"}>
          <Icon size={16} color="#bbb"/><text x="29" y="13" fontSize="13">{labels[i]}</text>
        </g>)}
        <rect x="14" y="592" width="154" height="98" rx="8" fill="#191919" stroke="#292929"/>
        <text x="30" y="625">Shopreply Pro</text>
        <text x="30" y="651" fill="#aaa">{t("AI features","KI-Funktionen")}</text>
        <text x="30" y="674" fill="#aaa">{t("Learn more","Mehr erfahren")} →</text>
        <User x={25} y={714}/><text x="60" y="726">Adrian</text><text x="60" y="742" fill="#aaa">Shopreply Pro</text>
      </>}
      <g transform={"translate("+x+" "+(small ? 66 : 100)+")"}>
        <rect width={w} height={small ? 140 : 334} rx="14" fill="#191919"/>
        <image href={"/solution-scenes/"+scene+".webp"} x={small ? 10 : 16} y={small ? 10 : 16}
          width={small ? 120 : 302} height={small ? 120 : 302}/>
        <g transform={small ? "translate(145 48)" : "translate(355 116)"}>
          <Book size={small ? 18 : 28} color="#ccc"/>
          <text x={small ? 26 : 40} y={small ? 14 : 22} fill="#bbb" fontSize={small ? 12 : 20}>{labels[3]}</text>
          <text y={small ? 48 : 85} fontWeight="bold" fontSize={small ? 14 : 32}>{record}</text>
        </g>
      </g>
      <g transform={"translate("+x+" "+(small ? 235 : 488)+")"}>
        <text fill="#aaa" fontSize={small ? 12 : 20}>{t("Topic","Thema")}</text>
        <text x={w} textAnchor="end" fill="#aaa" fontSize={small ? 12 : 20}>{t("Store information","Shop-Informationen")}</text>
        {rows.map(([label,value],i)=>
          <g key={label} transform={"translate(0 "+(16+i*(small?60:76))+")"}>
            <path d={"M0 0H"+w} stroke="#343434"/>
            <text y={small ? 35 : 47} fill="#ccc" fontSize={small ? 13 : 22}>{label}</text>
            <text y={small ? 35 : 47} x={w} textAnchor="end" fontSize={small ? 13 : 22}>{value}</text>
          </g>)}
      </g>
    </svg>;
  }

  return <div className={s.capture}>{draw(false)}{draw(true)}</div>;
}
