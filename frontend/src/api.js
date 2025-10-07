export async function api(path, options = {}) {
  const res = await fetch(path, { headers:{'Content-Type':'application/json'}, ...options })
  if (!res.ok) {
    let detail = 'erro'
    try{ const j = await res.json(); detail = j.detail || JSON.stringify(j) }catch{}
    throw new Error(detail)
  }
  return res.json()
}
export const Users = { register:(d)=>api('/api/users',{method:'POST',body:JSON.stringify(d)}), login:(d)=>api('/api/auth/login',{method:'POST',body:JSON.stringify(d)}) }
export const Catalog = { list:()=>api('/api/products'), create:(d)=>api('/api/products',{method:'POST',body:JSON.stringify(d)}), get:(id)=>api(`/api/products/${id}`) }
export const CartApi = { get:(uid)=>api(`/api/cart/${uid}`), add:(uid,item)=>api(`/api/cart/${uid}/items`,{method:'POST',body:JSON.stringify(item)}), remove:(uid,pid)=>api(`/api/cart/${uid}/items/${pid}`,{method:'DELETE'}), clear:(uid)=>api(`/api/cart/${uid}`,{method:'DELETE'}) }
export const Orders = { create:(uid)=>api('/api/orders',{method:'POST',body:JSON.stringify({user_id:uid})}) }
