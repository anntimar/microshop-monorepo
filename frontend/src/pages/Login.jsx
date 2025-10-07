import { useState } from 'react'
import { Users } from '../api'
export default function Login(){
  const [name,setName]=useState('maria')
  const [email,setEmail]=useState('maria@gmail.com')
  const [password,setPassword]=useState('123')
  const [msg,setMsg]=useState('')
  const register = async()=>{ try{ await Users.register({name,email,password}); setMsg('Cadastro ok. Agora faça login. ✅') }catch(e){ setMsg('Erro: '+e.message) } }
  const login = async()=>{ try{ const r=await Users.login({email,password}); localStorage.setItem('token', r.token); localStorage.setItem('user', JSON.stringify(r.user)); setMsg('Login ok!') }catch(e){ setMsg('Erro: '+e.message) } }
  return (<div className="card card-pad" style={{maxWidth:480}}>
    <div className="small kicker">Cadastro</div>
    <div style={{display:'grid',gap:10,marginTop:8}}>
      <input className="input" placeholder="Nome" value={name} onChange={e=>setName(e.target.value)}/>
      <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
      <input className="input" type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)}/>
    </div>
    <div style={{display:'flex',gap:10,marginTop:12}}>
      <button className="btn" onClick={register}>Cadastrar</button>
      <button className="btn outline" onClick={login}>Login</button>
    </div>
    {msg && <div className="alert" style={{marginTop:10}}>{msg}</div>}
  </div>)
}
