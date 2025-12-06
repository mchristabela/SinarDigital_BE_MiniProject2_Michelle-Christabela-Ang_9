import { prisma } from "./prisma.config.js";

async function main() {
  const user = await prisma.user.create({ data: { name: "Michelle" } });
  
  const today = new Date();
  
  for (let i = 0; i < 20; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i); 
    
    console.log(`Creating entry ${i + 1} with date: ${date.toDateString()}`);
    
    await prisma.mood.create({
      data: {
        mood: ["Happy", "Sad", "Excited", "Angry"][i % 4],
        note: `Random note ${i + 1}`,
        date: date.toISOString(), 
        userId: user.id,
      },
    });
  }
  
  console.log("Seed completed!");
}

main().finally(() => prisma.$disconnect());