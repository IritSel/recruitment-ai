"use client";
import Link from "next/link";
import {useSiteLanguage} from "./useSiteLanguage";
export default function CandidateJobsTabs({active}:{active:"for-me"|"all"}){
 const en=useSiteLanguage()==="en";
 return <nav aria-label={en?"Job views":"תצוגות משרות"} style={{display:"flex",gap:8,flexWrap:"wrap",margin:"8px 0 22px",padding:5,background:"#f1edfb",border:"1px solid #e2d9f5",borderRadius:12,width:"fit-content",maxWidth:"100%"}}>
  <Link href="/candidate/jobs" aria-current={active==="for-me"?"page":undefined} style={{padding:"11px 17px",borderRadius:9,fontWeight:700,fontSize:14,background:active==="for-me"?"#4b326d":"transparent",color:active==="for-me"?"white":"#46315e",border:active==="for-me"?"1px solid #4b326d":"1px solid transparent",textDecoration:"none"}}>{en?"For me":"משרות בשבילי"}</Link>
  <Link href="/candidate/jobs/all" aria-current={active==="all"?"page":undefined} style={{padding:"11px 17px",borderRadius:9,fontWeight:700,fontSize:14,background:active==="all"?"#4b326d":"transparent",color:active==="all"?"white":"#46315e",border:active==="all"?"1px solid #4b326d":"1px solid transparent",textDecoration:"none"}}>{en?"All jobs":"כל המשרות"}</Link>
 </nav>
}