import { useEffect, useState } from 'react'
import { CartApi, Catalog } from '../api'
const userId = 1
async function enrich(itemsObj){ const entries=Object.entries(itemsObj||{}); const out=[]; for(const [pid,qty] of entries){ const p=await Catalog.get(pid); out.push({...p,quantity:qty,subtotal:p.price*qty}) } return out }
export default function Cart(){
  const [items,setItems]=useState([])
  const load = async()=>{ const c=await CartApi.get(userId); setItems(await enrich(c.items)) }
  const removeOne = async(pid)=>{ await CartApi.remove(userId,pid); await load() }
  const clear = async()=>{ await CartApi.clear(userId); await load() }
  useEffect(()=>{ load() },[])
  const total = items.reduce((a,i)=>a+i.subtotal,0)
  return (<div className="card card-pad">
    <div className="small kicker">Seu carrinho</div>
    {items.length===0 ? <p className="small">Vazio. Adicione itens na Home.</p> : (
      <table className="table">
        <thead><tr><th align="left">Produto</th><th>Qtd</th><th>Preço</th><th>Subtotal</th><th></th></tr></thead>
        <tbody>{items.map(i=>(<tr key={i.id}><td>{i.name}</td><td align="center">{i.quantity}</td><td align="right">R$ {i.price.toFixed(2)}</td><td align="right">R$ {i.subtotal.toFixed(2)}</td><td align="right"><button className="btn outline" onClick={()=>removeOne(i.id)}>Remover</button></td></tr>))}</tbody>
        <tfoot><tr><td colSpan="3" align="right"><b>Total</b></td><td align="right"><b>R$ {total.toFixed(2)}</b></td><td></td></tr></tfoot>
      </table>
    )}
    <div style={{marginTop:12,display:'flex',gap:10}}>
      <button className="btn outline" onClick={clear}>Limpar carrinho</button>
    </div>
  </div>)
}
