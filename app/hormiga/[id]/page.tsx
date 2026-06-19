import { notFound } from "next/navigation"
import Link from "next/link"
import { products } from "@/app/data/products"
import { getDetailContent } from "@/app/data/detalles"
import DetailClient from "./DetailClient"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  if (!product) return {}
  return {
    title: `${product.name} — Nikants`,
    description: `${product.name} — ${product.origin}. ${product.characteristics} Dificultad ${product.difficulty}/5.`,
  }
}

export default async function HormigaPage({ params }: Props) {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  if (!product) notFound()

  const detail = getDetailContent(id)

  return <DetailClient product={product} detail={detail} />
}
