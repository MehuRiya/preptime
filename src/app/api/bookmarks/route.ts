export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { GUEST_USER_ID } from '@/lib/guest'

export async function GET() {
  const userId = GUEST_USER_ID
  const bookmarks = await prisma.bookmark.findMany({
    where: { userId },
    include: { word: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(bookmarks)
}

export async function POST(req: NextRequest) {
  const userId = GUEST_USER_ID
  const { wordId } = await req.json()

  const existing = await prisma.bookmark.findUnique({
    where: { userId_wordId: { userId, wordId } },
  })

  if (existing) {
    await prisma.bookmark.delete({ where: { id: existing.id } })
    return NextResponse.json({ bookmarked: false })
  }

  await prisma.bookmark.create({ data: { userId, wordId } })
  return NextResponse.json({ bookmarked: true })
}
