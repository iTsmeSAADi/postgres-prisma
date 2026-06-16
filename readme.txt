1. Initialize prisma schema -> npx prisma init
2. Generate prisma table && migrations -> npx prisma migrate dev --name init [init for first time migration, can be any name afterwards]
:. Automatically run by migrate command-> "Create prisma client -> prisma generate"
3. Create prisma client [configuration settings] to be used by the project -> npx prisma generate