
import { useEffect, useState } from 'react'
import { User } from '../data/users'
import { loadUsers, saveUsers } from '../utils/storage'
import { Link } from 'react-router-dom'
export default function Users(){
  const [list,setList]=useState<User[]>([]); const [show,setShow]=useState(false); const [edit,setEdit]=useState<User|null>(null)
  useEffect(()=>setList(loadUsers()),[])
  function openNew(){ setEdit(null); setShow(true) }
  function save(u:User){ let arr=[...list]; if(u.id===0){ u.id=Date.now(); arr.push(u) } else arr=arr.map(x=> x.id===u.id?u:x); setList(arr); saveUsers(arr); setShow(false) }
  function remove(id:number){ if(!confirm('Remover?')) return; const n=list.filter(x=>x.id!==id); setList(n); saveUsers(n) }
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h2 className="text-2xl font-semibold text-gray-800">Usuários</h2><button onClick={openNew} className="btn-primary">Novo</button></div>
      <div className="card p-4"><table className="w-full"><thead className="text-xs text-gray-500"><tr><th>Nome</th><th>Email</th><th>CPF</th><th></th></tr></thead><tbody>{list.map(u=> (<tr key={u.id} className="border-b"><td className="py-2">{u.nome}</td><td>{u.email}</td><td>{u.cpf}</td><td className="text-right"><Link to={`/usuarios/${u.id}`} className="px-3 py-1 border rounded">Detalhes</Link><button onClick={()=>remove(u.id)} className="ml-2 px-3 py-1 border rounded text-red-600">Remover</button></td></tr>))}</tbody></table></div>
      {show && <UserModal item={edit} onClose={()=>setShow(false)} onSave={save} />}
    </div>
  )
}

function UserModal({item,onClose,onSave}:{item:User|null; onClose:()=>void; onSave:(u:User)=>void}){
  const [form,setForm]=useState<User>( item ?? { id:0, nome:'', email:'', cpf:'', senha:'', idade:0, tempoCliente:'' } )
  function submit(e:React.FormEvent){ e.preventDefault(); if(!form.nome) return alert('Nome obrigatório'); if(!form.email) return alert('Email obrigatório'); onSave(form) }
  return (
    <div className="fixed inset-0 flex items-center justify-center p-4" style={{background:'rgba(5,7,12,0.4)'}}>
      <div className="bg-[color:var(--card)] rounded-xl p-6 w-full max-w-lg">
        <h3 className="text-lg font-semibold mb-4">{form.id?'Editar':'Novo'} usuário</h3>
        <form onSubmit={submit} className="space-y-3">
          <input value={form.nome} onChange={e=>setForm({...form,nome:e.target.value})} className="w-full border rounded-lg px-3 py-2" placeholder="Nome" />
          <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full border rounded-lg px-3 py-2" placeholder="Email" />
          <div className="grid grid-cols-2 gap-3"><input value={form.cpf} onChange={e=>setForm({...form,cpf:e.target.value})} className="border rounded-lg px-3 py-2" placeholder="CPF" /><input value={form.senha} onChange={e=>setForm({...form,senha:e.target.value})} className="border rounded-lg px-3 py-2" placeholder="Senha" /></div>
          <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancelar</button><button className="btn-primary" type="submit">Salvar</button></div>
        </form>
      </div>
    </div>
  )
}
