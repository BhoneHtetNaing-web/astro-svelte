-- CreateTable
CREATE TABLE "AppSettings" (
    "id" TEXT NOT NULL,
    "stripeSecretKey" TEXT NOT NULL,

    CONSTRAINT "AppSettings_pkey" PRIMARY KEY ("id")
);
