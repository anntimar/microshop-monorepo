import { useState } from 'react'
import { Orders } from '../api'
const userId = 1
export default function Checkout(){
  const [msg,setMsg]=useState('')
  const create = async()=>{ try{ const o=await Orders.create(userId); setMsg(`Pedido #${o.id} — status: ${o.status} — total R$ ${o.total.toFixed(2)}`) }catch(e){ setMsg('Erro: '+e.message) } }
  return (<div className="card card-pad">
    <div className="small kicker">Checkout</div>
    <p className="small">Clique para criar o pedido com base no carrinho.</p>
    <button className="btn" onClick={create}>Criar pedido</button>
    {msg && <div className="alert" style={{marginTop:10}}>{msg}</div>}
  </div>)
}
