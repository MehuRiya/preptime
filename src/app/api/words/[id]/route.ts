export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const word = await prisma.word.findUnique({ where: { id: parseInt(id) } })
  if (!word) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(word)
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await req.json()
  const word = await prisma.word.update({ where: { id: parseInt(id) }, data })
  return NextResponse.json(word)
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await prisma.word.delete({ where: { id: parseInt(id) } })
  return NextResponse.json({ success: true })
}
