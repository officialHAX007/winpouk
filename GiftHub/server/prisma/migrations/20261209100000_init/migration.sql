-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "paymentMethod" TEXT NOT NULL DEFAULT 'Cash',
    "notes" TEXT,
    "linkedCardId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
CREATE INDEX "Transaction_date_type_category_idx" ON "Transaction"("date", "type", "category");
CREATE INDEX "Transaction_linkedCardId_idx" ON "Transaction"("linkedCardId");

-- CreateTable
CREATE TABLE "TradingCard" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "playerName" TEXT,
    "imageUrl" TEXT,
    "series" TEXT,
    "cardNumber" TEXT,
    "purchasePrice" REAL NOT NULL,
    "purchaseDate" DATETIME NOT NULL,
    "seller" TEXT,
    "additionalCosts" REAL NOT NULL DEFAULT 0,
    "purchaseNotes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'AVAILABLE',
    "salePrice" REAL,
    "saleDate" DATETIME,
    "buyer" TEXT,
    "sellingFees" REAL NOT NULL DEFAULT 0,
    "shippingExpenses" REAL NOT NULL DEFAULT 0,
    "saleNotes" TEXT,
    "purchaseTransactionId" TEXT,
    "saleTransactionId" TEXT,
    "saleFeesTransactionId" TEXT,
    "saleShippingTransactionId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
CREATE UNIQUE INDEX "TradingCard_purchaseTransactionId_key" ON "TradingCard"("purchaseTransactionId");
CREATE UNIQUE INDEX "TradingCard_saleTransactionId_key" ON "TradingCard"("saleTransactionId");
CREATE UNIQUE INDEX "TradingCard_saleFeesTransactionId_key" ON "TradingCard"("saleFeesTransactionId");
CREATE UNIQUE INDEX "TradingCard_saleShippingTransactionId_key" ON "TradingCard"("saleShippingTransactionId");
CREATE INDEX "TradingCard_status_purchaseDate_saleDate_idx" ON "TradingCard"("status", "purchaseDate", "saleDate");

-- CreateTable
CREATE TABLE "Setting" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "value" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL
);
