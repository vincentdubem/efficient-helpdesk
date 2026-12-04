import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, BadgeCheck, ClipboardList, LockKeyhole, Search, ShieldCheck } from 'lucide-react';
import { DemoNotice, PageIntro, SafetyNotice, StatusBadge } from '../shared/SharedUI';
import { formatDate, isSafetyIssue } from '../shared/tickets';
import type { Ticket } from '../shared/tickets';

type Props = { tickets: Ticket[] };
export function TrackPage({tickets}: Props) {
  const [query,setQuery] = useState('');
  const [lookup,setLookup] = useState('');
  const result = lookup ? tickets.find(t=>t.id.toLowerCase() === lookup.toLowerCase()) : undefined;
  function search(e:FormEvent<HTMLFormElement>){e.preventDefault();setLookup(query.trim().toUpperCase());}
  return <main className="eh-page eh-track-page" id="main-content"><div className="eh-container">
    <PageIntro eyebrow="COMPLAINT TRACKING" title="Know where your complaint stands" description="In the finished platform, customers will securely sign in to view their complaints and station responses."/>
    <div className="eh-track-grid">
      <div className="eh-track-hero"><span className="eh-track-hero__icon"><ClipboardList size={35}/></span><h2>Every update, in one place.</h2><p>See the progress of your complaint from submission through review to resolution. No more chasing updates across different channels.</p><div className="eh-track-steps"><span><BadgeCheck size={19}/> Submitted</span><span><Search size={19}/> In progress</span><span><ShieldCheck size={19}/> Resolved</span></div><a className="eh-btn eh-btn--outline" href="#/login">Log in to track complaints <ArrowRight size={16}/></a></div>
      <section className="eh-panel eh-track-card" aria-labelledby="track-title"><span className="eh-track-card__icon"><Search size={27}/></span><h2 id="track-title">Preview ticket lookup</h2><p>Try a sample ticket to see the planned tracking experience.</p><DemoNotice>The lookup below searches synthetic tickets only. Production tracking will require secure authentication.</DemoNotice><form onSubmit={search}><label className="eh-track-label" htmlFor="ticket-number">Ticket reference</label><input className="eh-input" id="ticket-number" placeholder="e.g. LPG-0002" value={query} onChange={e=>setQuery(e.target.value)} required/><button className="eh-btn eh-btn--teal eh-btn--block" type="submit"><Search size={17}/> Find sample ticket</button></form>
        <p className="eh-track-samples">Sample references: <button type="button" onClick={()=>{setQuery('LPG-0001');setLookup('LPG-0001')}}>LPG-0001</button> · <button type="button" onClick={()=>{setQuery('LPG-0002');setLookup('LPG-0002')}}>LPG-0002</button></p>
        {lookup && <div className="eh-track-result" aria-live="polite">{result ? <><div className="eh-track-result__row"><strong>{result.id}</strong><StatusBadge status={result.status}/></div><div className="eh-muted">{result.category} · {formatDate(result.createdAt)}</div><p>{result.description}</p>{isSafetyIssue(result.category) && <SafetyNotice/>}<a className="eh-link" href={`#/ticket/${encodeURIComponent(result.id)}`}>View complaint details →</a></> : <p>No matching sample ticket. Try LPG-0001 or LPG-0002.</p>}</div>}
      </section>
    </div><div className="eh-track-privacy"><LockKeyhole size={17}/> Real complaint details must be protected by authenticated customer access and server-side authorization.</div>
  </div></main>;
}
