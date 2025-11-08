
import { Product, productsSeed } from '../data/products'
import { User, usersSeed } from '../data/users'
const P_PRODUCTS = 'sf_products_v2'
const P_USERS = 'sf_users_v2'
export function loadProducts(): Product[]{
  const raw = localStorage.getItem(P_PRODUCTS)
  if(!raw){ localStorage.setItem(P_PRODUCTS, JSON.stringify(productsSeed)); return productsSeed }
  return JSON.parse(raw) as Product[]
}
export function saveProducts(list: Product[]){ localStorage.setItem(P_PRODUCTS, JSON.stringify(list)) }
export function loadUsers(): User[]{
  const raw = localStorage.getItem(P_USERS)
  if(!raw){ localStorage.setItem(P_USERS, JSON.stringify(usersSeed)); return usersSeed }
  return JSON.parse(raw) as User[]
}
export function saveUsers(list: User[]){ localStorage.setItem(P_USERS, JSON.stringify(list)) }
