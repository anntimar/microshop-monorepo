import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Catalog, CartApi } from '../api'
const userId = 1
export default function Product(){
  const { id } = useParams()
  const [p,setP]=useState(null)
  const [msg,setMsg]=useState('')
  const load = async()=> setP(await Catalog.get(id))
  const add = async()=>{ await CartApi.add(userId,{product_id:Number(id),quantity:1}); setMsg('Adicionado ao carrinho'); setTimeout(()=>setMsg(''),1500) }
  useEffect(()=>{ load() },[id])
  if(!p) return <p>Carregando...</p>
  return (<div className="card card-pad">
    {msg && <div className="alert" style={{marginBottom:10}}>{msg}</div>}
    <div className="small kicker">Produto</div>
    <h2 style={{margin:'6px 0'}}>{p.name}</h2>
    <div className="small">{p.description}</div>
    <div className="price" style={{margin:'12px 0'}}>R$ {p.price.toFixed(2)}</div>
    <button className="btn" onClick={add}>Adicionar ao carrinho</button>
  </div>)
}
