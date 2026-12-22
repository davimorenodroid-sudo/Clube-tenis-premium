"use client";
import { useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
let supabase: SupabaseClient | null = null;
if (url && key) supabase = createClient(url, key);

const tabs = ["Início","Jogadores","Ranking","Partidas","Desafios","Torneios","Agenda","Perfil","Administração"];
export default function Home() {
 const [tab,setTab]=useState("Início");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [user,setUser]=useState("");
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!supabase){setMessage("Configure as variáveis do Supabase no ambiente da aplicação.");return;}setBusy(true);setMessage("");const {data,error}=await supabase.auth.signInWithPassword({email,password});setBusy(false);if(error){setMessage(error.message);return;}setUser(data.user?.email||email);}
 async function logout(){await supabase?.auth.signOut();setUser("");setTab("Início");}
 return <main><header className="topbar"><div className="brand"><div className="crest">CT</div><span>CLUBE <b style={{color:"var(--gold)"}}>PREMIUM</b></span></div><span style={{fontSize:12}}>{user||"EXPERIÊNCIA DO ASSOCIADO"}</span></header><div className="layout">{!user?<><section className="hero"><p style={{letterSpacing:3,fontSize:10}}>TRADIÇÃO • ESPORTE • EXCELÊNCIA</p><h1>O clube, em uma nova experiência.</h1><div className="goldline"/><p>Acompanhe partidas, ranking, desafios e atividades do clube em um só lugar.</p></section><section className="panel" style={{maxWidth:460,margin:"24px auto"}}><h2>Acesso do associado</h2><p className="muted">Entre com seu e-mail e senha cadastrados.</p><form onSubmit={login}><div className="field"><label>E-mail</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></div><div className="field"><label>Senha</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></div><button className="btn" disabled={busy}>{busy?"Entrando...":"Entrar"}</button></form>{message&&<p className="muted">{message}</p>}<p className="muted">O cadastro de novos associados depende de convite e aprovação da administração.</p></section></>:<><section className="hero"><p style={{letterSpacing:3,fontSize:10}}>ÁREA DO ASSOCIADO</p><h1>Bem-vindo ao Clube Premium.</h1><div className="goldline"/><p>Uma experiência digital para a comunidade do tênis.</p></section><nav className="nav">{tabs.map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}<button onClick={logout}>Sair</button></nav><section className="panel"><h2>{tab}</h2><p className="muted">{tab==="Início"?"Seu espaço para acompanhar a vida esportiva do clube.":"Esta área será conectada aos dados e permissões do clube durante a validação dos módulos."}</p><div className="grid"><div className="stat"><span className="muted">Ranking</span><strong>—</strong></div><div className="stat"><span className="muted">Partidas</span><strong>—</strong></div><div className="stat"><span className="muted">Desafios</span><strong>—</strong></div></div></section></>}</div></main>;
}