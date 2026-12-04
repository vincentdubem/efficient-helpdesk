import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, Headphones, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { DemoNotice, Field } from '../shared/SharedUI';

export function LoginPage(){
 const [email,setEmail] = useState('');const [password,setPassword] = useState('');const [visible,setVisible] = useState(false);const [attempted,setAttempted] = useState(false);
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setAttempted(true);}
 return <main id="main-content" className="eh-auth-page"><div className="eh-auth-container eh-container">
  <section className="eh-auth-story"><div className="eh-auth-story__content"><div className="eh-auth-story__eyebrow"><Headphones size={17}/> LPG GAS STATION SUPPORT</div><h1>Report Issues,<br/><span>Get Quick Support.</span></h1><p>One place to report LPG service concerns, follow updates, and see how each issue is handled.</p><div className="eh-auth-story__trust"><ShieldCheck size={19}/> Reliable tracking. Clear communication.</div></div><img src={`${import.meta.env.BASE_URL}images/auth-station-side.webp`} alt="Illustration of a modern LPG refill station" /></section>
  <section className="eh-auth-card eh-panel" aria-labelledby="login-heading"><span className="eh-auth-avatar"><LockKeyhole size={31}/></span><h2 id="login-heading">Welcome back</h2><p className="eh-auth-lead">Log in to your Efficient Helpdesk account to track your complaints.</p><DemoNotice>Authentication is not yet connected. This form validates its fields but does not sign in.</DemoNotice>
  <form className="eh-auth-form" onSubmit={submit}><Field label="Email Address" htmlFor="login-email" required><div className="eh-auth-input-wrap"><Mail size={18}/><input id="login-email" type="email" className="eh-input" placeholder="Enter your email address" required autoComplete="email" value={email} onChange={e=>{setEmail(e.target.value);setAttempted(false)}}/></div></Field><Field label="Password" htmlFor="login-password" required><div className="eh-auth-input-wrap"><LockKeyhole size={18}/><input id="login-password" type={visible?'text':'password'} className="eh-input" placeholder="Enter your password" required autoComplete="current-password" value={password} onChange={e=>{setPassword(e.target.value);setAttempted(false)}}/><button className="eh-eye" type="button" aria-label={visible?'Hide password':'Show password'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={19}/>:<Eye size={19}/>}</button></div></Field><div className="eh-auth-options"><label><input type="checkbox"/> Remember me</label><span className="eh-muted">Password reset coming later</span></div><button className="eh-btn eh-btn--teal eh-btn--block" type="submit">Log In <ArrowRight size={18}/></button></form>
  {attempted&&<div className="eh-auth-feedback" role="status">Demo only — no credentials have been sent or checked. The authentication API is a later project phase.</div>}
  <div className="eh-auth-switch">Don't have an account? <a href="#/register">Create one</a></div><div className="eh-auth-divider">or explore the prototype</div><div className="eh-auth-demo-links"><a href="#/customer">Customer dashboard <ArrowRight size={15}/></a><a href="#/admin">Admin dashboard <ArrowRight size={15}/></a></div>
  </section>
 </div></main>;
}
