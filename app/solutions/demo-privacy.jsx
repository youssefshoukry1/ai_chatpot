import Link from "next/link";
import { ArrowUpRight, Globe, BookOpen, MessageSquare, LockKeyhole, ShieldCheck } from "lucide-react";
import s from "./demo-privacy.module.css";

export default function DemoPrivacy({ t }) {
  const nodes = [
    [Globe, t("Public page","Öffentliche Seite")],
    [LockKeyhole, t("No store login","Kein Shop-Login")],
    [MessageSquare, t("Sample reply","Beispielantwort")],
    [BookOpen, t("Source","Quelle")]
  ];
  return <section className={s.section} aria-labelledby="demo-privacy-title">
    <div className={s.wrap}>
      <div className={s.intro}>
        <span><ShieldCheck size={19} aria-hidden="true"/>{t("Security & privacy","Sicherheit & Datenschutz")}</span>
        <h2 id="demo-privacy-title">{t("What happens to the link you share?", "Was passiert mit deinem Link?")}</h2>
        <p>{t("Shopreply reads the public page you submit and shows up to three answers with sources. It can’t access your store account or change orders.", "Shopreply liest die angegebene öffentliche Seite und zeigt bis zu drei Antworten mit Quellen. Die Demo hat keinen Zugriff auf dein Shop-Konto und kann keine Bestellungen ändern.")}</p>
        <Link href="/#security-privacy">{t("How the sample chat and waitlist work","So funktionieren Beispielchat und Warteliste")}<ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
      <div className={s.diagram} aria-hidden="true">
        <svg className={s.lines} viewBox="0 0 600 320" preserveAspectRatio="none">
          {["M75 64 C200 64 172 160 300 160","M300 160 C428 160 400 64 525 64","M300 160 C428 160 400 256 525 256"].map(d =>
            <g key={d}>
              <path d={d}/>
              <path d={d} pathLength="100" className={s.beam}/>
            </g>
          )}
          <path d="M75 256 H150" strokeDasharray="3 6"/>
          <path d="M155 247 V265"/>
        </svg>
        {nodes.map(([Icon,label]) => <div key={label} className={s.node}>
          <Icon size={22} strokeWidth={1.6}/><span>{label}</span>
        </div>)}
        <div className={s.hub}><MessageSquare size={30} strokeWidth={2.5}/><strong>Shopreply</strong></div>
      </div>
    </div>
  </section>;
}
