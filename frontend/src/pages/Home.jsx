import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Catalog, CartApi } from '../api'
const userId = 1
export default function Home(){
  const [products,setProducts]=useState([])
  const [msg,setMsg]=useState('')
  const load = async()=> setProducts(await Catalog.list())
  const seed = async()=>{ 
    await Catalog.create({ name:'Blusa Rosa', description:'Conforto macio', price:129.9, stock:12 })
    await Catalog.create({ name:'Tênis Pink', description:'Leve e estiloso', price:249.9, stock:8 })
    await Catalog.create({ name:'Bolsa Candy', description:'Couro ecológico', price:199.9, stock:5 })
    await load(); setMsg('Loja populada com exemplos 💖'); setTimeout(()=>setMsg(''),2200)
  }
  const add = async(pid)=>{ await CartApi.add(userId,{product_id:pid,quantity:1}); setMsg('Adicionado ao carrinho'); setTimeout(()=>setMsg(''),1500) }
  useEffect(()=>{ load() },[])
  return (<div>
    <section className="hero"><div className="hero-inner container">
      <div><div className="badge">Nova Coleção</div>
        <h1 className="title">Sua loja rosa, do jeito que você desenhou</h1>
        <p className="small">Funciona com microserviços: usuários, catálogo, carrinho, pedidos e pagamentos.</p>
        <div style={{display:'flex',gap:10,marginTop:12}}>
          <button className="btn" onClick={seed}>Popular exemplos</button>
          <button className="btn outline" onClick={load}>Atualizar</button>
        </div>
        {msg && <div className="alert" style={{marginTop:10}}>{msg}</div>}
      </div>
      <div className="card card-pad" style={{minWidth:280}}>
        <div className="kicker">Dica</div>
        <div className="small">Se estiver vazio, clique em “Popular exemplos”.</div>
      </div>
    </div></section>
    <section style={{marginTop:20}}>
      <div className="grid">
        {products.map(p=>(
          <div key={p.id} className="card card-pad">
            <div className="small kicker">Estoque: {p.stock}</div>
            <h3 style={{margin:'6px 0'}}>{p.name}</h3>
            <div className="small" style={{minHeight:32}}>{p.description}</div>
            <div className="price" style={{margin:'10px 0'}}>R$ {p.price.toFixed(2)}</div>
            <div style={{display:'flex',gap:10}}>
              <Link to={`/product/${p.id}`}><button className="btn outline">Ver</button></Link>
              <button className="btn" onClick={()=>add(p.id)}>Adicionar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>)
}
