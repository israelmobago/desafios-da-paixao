-- CreateEnum
CREATE TYPE "ReciprocityInitiator" AS ENUM ('ELA', 'ELE');

-- CreateEnum
CREATE TYPE "ReciprocityQuality" AS ENUM ('POSITIVA', 'NEUTRA', 'NEGATIVA');

-- CreateTable
CREATE TABLE "ReciprocityEntry" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "occurredOn" DATE NOT NULL,
    "initiator" "ReciprocityInitiator" NOT NULL,
    "quality" "ReciprocityQuality" NOT NULL,
    "nota" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReciprocityEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SevenDayProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "day" INTEGER NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SevenDayProgress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ReciprocityEntry_userId_occurredOn_idx" ON "ReciprocityEntry"("userId", "occurredOn");

-- CreateIndex
CREATE INDEX "SevenDayProgress_userId_idx" ON "SevenDayProgress"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "SevenDayProgress_userId_day_key" ON "SevenDayProgress"("userId", "day");

