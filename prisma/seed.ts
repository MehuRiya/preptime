import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

const GUEST_USER_ID = 'guest-user-0000000001'

async function main() {
  // Create the guest user (no password needed - no login)
  await prisma.user.upsert({
    where: { email: 'guest@wordsmart.local' },
    update: {},
    create: {
      id: GUEST_USER_ID,
      email: 'guest@wordsmart.local',
      name: 'WordSmart User',
      password: 'no-auth-required',
      role: 'user',
    },
  })

  console.log('Guest user created with ID:', GUEST_USER_ID)

  // Load words from JSON
  const wordsPath = path.join(__dirname, 'words_data.json')
  const wordsData = JSON.parse(fs.readFileSync(wordsPath, 'utf-8'))

  console.log(`Seeding ${wordsData.length} words...`)

  for (const wordData of wordsData) {
    await prisma.word.upsert({
      where: { word: wordData.word },
      update: {
        pronunciation: wordData.pronunciation,
        partOfSpeech: wordData.partOfSpeech,
        definition: wordData.definition,
        example: wordData.example,
      },
      create: {
        word: wordData.word,
        pronunciation: wordData.pronunciation,
        partOfSpeech: wordData.partOfSpeech,
        definition: wordData.definition,
        example: wordData.example,
        difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)],
      },
    })
  }

  console.log('Seeding complete!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
