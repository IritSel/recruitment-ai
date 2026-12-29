"use client";
import Link from "next/link";
import QaDemoBanner from "../../../components/QaDemoBanner";
import CandidateJobsTabs from "../../../components/CandidateJobsTabs";
import JobsBoard from "../../../components/JobsBoard";
import {useSiteLanguage} from "../../../components/useSiteLanguage";

export default function CandidateAllJobs(){
 const en=useSiteLanguage()==="en";
 return <main className="shell" dir={en?"ltr":"rtl"}>
  <QaDemoBanner/>
  <nav className="nav">
   <Link className="brand" href="/">HOW?</Link>
   <div className="navlinks candidateTabs">
    <b>{en?"Jobs":"משרות"}</b>
    <Link href="/candidate/applications">{en?"My applications":"המועמדויות שלי"}</Link>
    <Link href="/candidate/profile">{en?"My profile":"הפרופיל שלי"}</Link>
   </div>
  </nav>
  <CandidateJobsTabs active="all"/><JobsBoard candidateContext/>
 </main>;
}