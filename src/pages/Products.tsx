
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Product } from '../data/products'
import { loadProducts, saveProducts } from '../utils/storage'

function calcFinal(preco:number, d?:number|null){ 
  if(!d||d<=0) return preco; 
  return +(preco*(1-d/100)).toFixed(2) 
}

export default function Products(){
  const [list,setList]=useState<Product[]>([])
  const [show,setShow]=useState(false)
  const [edit,setEdit]=useState<Product|null>(null)
  const navigate = useNavigate()

  // 🔒 Protege a rota (se não estiver logado, volta pro login)
  useEffect(() => {
    const logado = localStorage.getItem('logado')
    if (!logado) navigate('/')
  }, [navigate])

  // 🚪 Função para sair do painel
  function sair() {
    localStorage.removeItem('logado')
    navigate('/')
  }

  useEffect(()=>setList(loadProducts()),[])

  function openNew(){ 
    setEdit(null); 
    setShow(true) 
  }

  function save(item:Product){
    let arr=[...list]
    if(item.id===0){ 
      item.id=Date.now(); 
      arr.push(item) 
    } else {
      arr=arr.map(p=> p.id===item.id?item:p)
    }
    setList(arr); 
    saveProducts(arr); 
    setShow(false)
  }

  function remove(id:number){ 
    if(!confirm('Remover?')) return; 
    const n=list.filter(p=>p.id!==id); 
    setList(n); 
    saveProducts(n) 
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Produtos</h2>
        <div className="flex items-center gap-3">
          <button onClick={openNew} className="btn-primary">Adicionar produto</button>
          <button onClick={sair} className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100">Sair</button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p=>{
          const final = calcFinal(p.preco, p.descontoPercent)
          return (
            <div key={p.id} className="card p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm text-gray-400">{p.tipo}</div>
                  <h3 className="text-lg font-semibold text-gray-800">{p.nome}</h3>
                </div>
                <div className="text-right">
                  {p.descontoPercent? (
                    <>
                      <div className="text-sm line-through text-gray-400">R$ {p.preco.toFixed(2)}</div>
                      <div className="text-lg font-bold text-[color:var(--primary)]">R$ {final.toFixed(2)}</div>
                      <div className="text-xs text-green-500">{p.descontoPercent}% off</div>
                    </>
                  ) : (
                    <div className="text-lg font-bold text-gray-800">R$ {p.preco.toFixed(2)}</div>
                  )}
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-500">{p.descricao}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={()=>{ setEdit(p); setShow(true) }} className="px-3 py-1 border rounded">Editar</button>
                <button onClick={()=>remove(p.id)} className="px-3 py-1 border rounded text-red-600">Remover</button>
              </div>
            </div>
          )
        })}
      </div>

      {show && <ProductModal item={edit} onClose={()=>setShow(false)} onSave={save} />}
    </div>
  )
}

function ProductModal({item, onClose, onSave}:{item:Product|null; onClose:()=>void; onSave:(p:Product)=>void}){
  const [form, setForm] = useState<Product>( item ?? { id:0, nome:'', preco:0, descontoPercent:null, tipo:'', descricao:'', validade:'' })

  function submit(e:React.FormEvent){ 
    e.preventDefault(); 
    if(!form.nome) return alert('Nome obrigatório'); 
    if(form.preco<=0) return alert('Preço > 0'); 
    onSave(form) 
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4" style={{background:'rgba(5,7,12,0.4)'}}>

      <div className="bg-[color:var(--card)] rounded-xl p-6 w-full max-w-lg">

        <h3 className="text-lg font-semibold mb-4">{form.id?'Editar':'Novo'} produto</h3>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Nome" value={form.nome} onChange={e=>setForm({...form, nome:e.target.value})} />

          <div className="grid grid-cols-3 gap-3">
            <input type="number" step="0.01" className="border rounded-lg px-3 py-2" placeholder="Preço" value={form.preco} onChange={e=>setForm({...form, preco: parseFloat(e.target.value||'0')})} />
            <input type="number" step="0.01" className="border rounded-lg px-3 py-2" placeholder="Desconto (%)" value={form.descontoPercent ?? ''} onChange={e=>setForm({...form, descontoPercent: e.target.value===''?null:parseFloat(e.target.value)})} />
            <input className="border rounded-lg px-3 py-2" placeholder="Tipo" value={form.tipo} onChange={e=>setForm({...form, tipo:e.target.value})} />

          </div>

          <textarea className="w-full border rounded-lg px-4 py-2" placeholder="Descrição" value={form.descricao} onChange={e=>setForm({...form, descricao:e.target.value})} />
            
          <div className="flex justify-end gap-2 mt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancelar</button>
            <button className="btn-primary" type="submit">{form.id?'Salvar':'Criar'}</button>

          </div>
        </form>
      </div>
    </div>
  )
}
