"use client";
import Link from "next/link";
import QaDemoBanner from "../../../components/QaDemoBanner";
import JobsBoard from "../../../components/JobsBoard";
import {useSiteLanguage} from "../../../components/useSiteLanguage";

export default function CandidateAllJobs(){
 const en=useSiteLanguage()==="en";
 return <main className="shell" dir={en?"ltr":"rtl"}>
  <QaDemoBanner/>
  <nav className="nav">
   <Link className="brand" href="/">HOW?</Link>
   <div className="navlinks candidateTabs">
    <Link href="/candidate/jobs">{en?"For me":"משרות בשבילי"}</Link>
    <b>{en?"All jobs":"כל המשרות"}</b>
    <Link href="/candidate/applications">{en?"My applications":"המועמדויות שלי"}</Link>
    <Link href="/candidate/profile">{en?"My profile":"הפרופיל שלי"}</Link>
   </div>
  </nav>
  <JobsBoard candidateContext/>
 </main>;
}