import ServiceGuide from "../../service-guide";
﻿import { notFound } from "next/navigation";
import { directory } from "../../directory";
import { SolutionDetail } from "../../solution-menu";
import SolutionExtras from "../../solution-extras";
import FAQ from "../../../faq";
import PublishingIntegrations from "../../publishing-integrations";
import Publishing from "../../publishing";
import Finance from "../../finance";
import Sector from "../../sector";
import Retail from "../../retail";
import { industries } from "../../store-links";
import { retail } from "../../retail-data";

const publishingQuestions = [
  {
    id: "digital-access",
    question: "Does a print subscription include digital access?",
    answer: "That depends on the plan. Check your subscription confirmation for digital access or an e-paper add-on. If the terms are unclear, contact the publisher.",
  },
  {
    id: "locked-edition",
    question: "Why is an issue still locked after I sign in?",
    answer: "Check that you used the email linked to your subscription and that your plan covers the issue date. If it is still locked, tell subscriber support which issue you tried to open.",
  },
  {
    id: "archive",
    question: "Can readers access past issues?",
    answer: "Archive access varies by publisher and plan. A publisher could provide a guide showing which dates each plan covers and where to find back issues.",
  },
  {
    id: "subscriber-records",
    question: "Can Shopreply check or change a subscription?",
    answer: "The current demo cannot access subscriber records, unlock editions or change billing. Use the publisher’s account portal for those requests.",
  },
];

export function generateStaticParams() {
  return [
    ...Object.entries(directory).flatMap(([topic, entries]) => entries.map(({ slug }) => ({ topic, slug }))),
    ...industries.map(({ slug }) => ({ topic: "industries", slug })),
  ];
}

async function resolveEntry(params) {
  const { topic, slug } = await params;
  const industry = topic === "industries" && industries.find(item => item.slug === slug);
  if (industry) return { topic, slug, entry: { en: [industry.label, retail[slug].en.intro] } };
  const entry = Object.hasOwn(directory, topic) && directory[topic].find(item => item.slug === slug);
  if (!entry) notFound();
  return { topic, slug, entry };
}

export async function generateMetadata({ params }) {
  const { entry } = await resolveEntry(params);
  return { title: entry.en[0] + " | Shopreply", description: entry.en[1] };
}

export default async function Page({ params }) {
  const { topic, slug } = await resolveEntry(params);
  if (topic === "industries" && Object.hasOwn(retail, slug)) return <Retail key={slug} slug={slug}/>;
  if (topic === "industries" && slug === "finance-insurance") return <Finance/>;
  if (slug === "damaged-items" || slug === "customer-service") return <ServiceGuide slug={slug}/>;
  if (topic !== "industries") {
    return <><SolutionDetail topic={topic} slug={slug}/><SolutionExtras/></>;
  }
  if (slug !== "media-publishing") return <Sector key={slug} slug={slug}/>;
  return <>
    <Publishing/>
    <PublishingIntegrations/>
    <SolutionExtras/>
    <FAQ compact items={publishingQuestions} defaultOpenId="digital-access"
      subtitle="Subscriptions, digital editions and archive access."/>
  </>;
}
