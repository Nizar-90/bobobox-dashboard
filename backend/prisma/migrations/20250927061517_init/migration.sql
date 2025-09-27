-- CreateEnum
CREATE TYPE "public"."UnitType" AS ENUM ('CAPSULE', 'CABIN');

-- CreateEnum
CREATE TYPE "public"."UnitStatus" AS ENUM ('AVAILABLE', 'OCCUPIED', 'CLEANING_IN_PROGRESS', 'MAINTENANCE_NEEDED');

-- CreateTable
CREATE TABLE "public"."Unit" (
    "id" TEXT NOT NULL,
    "type" "public"."UnitType" NOT NULL,
    "name" TEXT NOT NULL,
    "status" "public"."UnitStatus" NOT NULL DEFAULT 'AVAILABLE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastUpdated" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Unit_pkey" PRIMARY KEY ("id")
);
