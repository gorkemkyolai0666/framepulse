-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('owner', 'manager', 'designer');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('quoted', 'sourcing', 'preparing', 'arranging', 'ready', 'delivered', 'cancelled');

-- CreateEnum
CREATE TYPE "OrderType" AS ENUM ('wedding', 'funeral', 'corporate', 'retail', 'subscription', 'seasonal');

-- CreateEnum
CREATE TYPE "ArtworkCondition" AS ENUM ('fresh', 'conditioning', 'arranged', 'wilted', 'discarded');

-- CreateEnum
CREATE TYPE "ArtworkStatus" AS ENUM ('in_stock', 'reserved', 'sold', 'expired');

-- CreateEnum
CREATE TYPE "InstallationStatus" AS ENUM ('scheduled', 'loading', 'en_route', 'delivered', 'cancelled');

-- CreateEnum
CREATE TYPE "InstallationType" AS ENUM ('wedding', 'event', 'wholesale', 'subscription', 'rush');

-- CreateEnum
CREATE TYPE "AssemblyStatus" AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled', 'full');

-- CreateEnum
CREATE TYPE "MouldingCategory" AS ENUM ('rose', 'tropical', 'foliage', 'seasonal', 'dried', 'other');

-- CreateEnum
CREATE TYPE "MouldingStatus" AS ENUM ('active', 'seasonal', 'discontinued');

-- CreateTable
CREATE TABLE "firms" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "address" TEXT,
    "city" TEXT,
    "state" TEXT,
    "zip_code" TEXT,
    "total_cold_rooms" INTEGER NOT NULL DEFAULT 2,
    "timezone" TEXT NOT NULL DEFAULT 'Europe/Istanbul',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "firms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'owner',
    "firm_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "framing_orders" (
    "id" TEXT NOT NULL,
    "firm_id" TEXT NOT NULL,
    "order_number" TEXT NOT NULL,
    "client_name" TEXT NOT NULL,
    "order_type" "OrderType" NOT NULL DEFAULT 'wedding',
    "stem_count" INTEGER NOT NULL DEFAULT 1,
    "status" "OrderStatus" NOT NULL DEFAULT 'quoted',
    "due_date" DATE,
    "cold_room_name" TEXT,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "framing_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "artwork_pieces" (
    "id" TEXT NOT NULL,
    "firm_id" TEXT NOT NULL,
    "order_id" TEXT,
    "lot_name" TEXT NOT NULL,
    "flower_type" TEXT,
    "condition" "ArtworkCondition" NOT NULL DEFAULT 'fresh',
    "status" "ArtworkStatus" NOT NULL DEFAULT 'in_stock',
    "bunch_count" DOUBLE PRECISION,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "artwork_pieces_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "installation_jobs" (
    "id" TEXT NOT NULL,
    "firm_id" TEXT NOT NULL,
    "order_id" TEXT NOT NULL,
    "delivery_name" TEXT NOT NULL,
    "delivery_type" "InstallationType" NOT NULL DEFAULT 'wedding',
    "cold_room_name" TEXT,
    "route_km" INTEGER,
    "vehicle_load" DOUBLE PRECISION,
    "scheduled_at" TIMESTAMP(3) NOT NULL,
    "status" "InstallationStatus" NOT NULL DEFAULT 'scheduled',
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "installation_jobs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "frame_assemblies" (
    "id" TEXT NOT NULL,
    "firm_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "instructor" TEXT,
    "scheduled_at" TIMESTAMP(3) NOT NULL,
    "max_students" INTEGER NOT NULL DEFAULT 8,
    "enrolled" INTEGER NOT NULL DEFAULT 0,
    "status" "AssemblyStatus" NOT NULL DEFAULT 'scheduled',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "frame_assemblies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "moulding_profiles" (
    "id" TEXT NOT NULL,
    "firm_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "variety_category" "MouldingCategory" NOT NULL DEFAULT 'rose',
    "status" "MouldingStatus" NOT NULL DEFAULT 'active',
    "shelf_life_days" INTEGER,
    "price_per_bunch" DOUBLE PRECISION NOT NULL,
    "lead_days" DOUBLE PRECISION,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "moulding_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "framing_orders_firm_id_order_number_key" ON "framing_orders"("firm_id", "order_number");

-- CreateIndex
CREATE INDEX "framing_orders_firm_id_status_idx" ON "framing_orders"("firm_id", "status");

-- CreateIndex
CREATE INDEX "artwork_pieces_firm_id_condition_idx" ON "artwork_pieces"("firm_id", "condition");

-- CreateIndex
CREATE INDEX "installation_jobs_firm_id_status_idx" ON "installation_jobs"("firm_id", "status");

-- CreateIndex
CREATE INDEX "installation_jobs_firm_id_scheduled_at_idx" ON "installation_jobs"("firm_id", "scheduled_at");

-- CreateIndex
CREATE INDEX "frame_assemblies_firm_id_scheduled_at_idx" ON "frame_assemblies"("firm_id", "scheduled_at");

-- CreateIndex
CREATE INDEX "moulding_profiles_firm_id_variety_category_idx" ON "moulding_profiles"("firm_id", "variety_category");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_firm_id_fkey" FOREIGN KEY ("firm_id") REFERENCES "firms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "framing_orders" ADD CONSTRAINT "framing_orders_firm_id_fkey" FOREIGN KEY ("firm_id") REFERENCES "firms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "artwork_pieces" ADD CONSTRAINT "artwork_pieces_firm_id_fkey" FOREIGN KEY ("firm_id") REFERENCES "firms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "artwork_pieces" ADD CONSTRAINT "artwork_pieces_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "framing_orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "installation_jobs" ADD CONSTRAINT "installation_jobs_firm_id_fkey" FOREIGN KEY ("firm_id") REFERENCES "firms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "installation_jobs" ADD CONSTRAINT "installation_jobs_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "framing_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "frame_assemblies" ADD CONSTRAINT "frame_assemblies_firm_id_fkey" FOREIGN KEY ("firm_id") REFERENCES "firms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "moulding_profiles" ADD CONSTRAINT "moulding_profiles_firm_id_fkey" FOREIGN KEY ("firm_id") REFERENCES "firms"("id") ON DELETE CASCADE ON UPDATE CASCADE;
