-- CreateTable
CREATE TABLE "ReleaseCache" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "version" TEXT NOT NULL,
    "downloadUrl" TEXT NOT NULL,
    "changelog" TEXT,
    "sha256" TEXT,
    "platform" TEXT NOT NULL,
    "size" TEXT,
    "releaseDate" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "ReleaseCache_version_key" ON "ReleaseCache"("version");
