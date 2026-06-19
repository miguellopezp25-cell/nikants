export interface Product {
  id: string
  name: string
  price: number
  origin: string
  distribution: string
  size: string
  color: string
  habitat: string
  diet: string
  temperature: string
  humidity: string
  diapause: string
  behavior: string
  colonySize: string
  characteristics: string
  difficulty: 1 | 2 | 3 | 4 | 5
  image: string
  gallery: string[]
  available: boolean
  label?: string
}

export interface CartItem {
  product: Product
  quantity: number
}
