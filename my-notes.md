cd ~/workspace/masters-dev/next.js-fundamentals
docker start nextjs-fundamentals-postgres
docker exec nextjs-fundamentals-postgres pg_isready -U postgres   # should say "accepting connections"
npm run dev


docker stop nextjs-fundamentals-postgres
