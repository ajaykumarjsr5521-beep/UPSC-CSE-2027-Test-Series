-- CreateEnum
CREATE TYPE "QuestionOutcome" AS ENUM ('CORRECT', 'INCORRECT', 'SKIPPED');

-- AlterTable
ALTER TABLE "Attempt" ADD COLUMN     "notebookSyncedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "StudentQuestion" (
    "userId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "testVersionId" TEXT NOT NULL,
    "lastOutcome" "QuestionOutcome" NOT NULL,
    "lastSubmittedAt" TIMESTAMP(3) NOT NULL,
    "bookmarkedAt" TIMESTAMP(3),
    "masteredAt" TIMESTAMP(3),

    CONSTRAINT "StudentQuestion_pkey" PRIMARY KEY ("userId","questionId")
);

-- CreateIndex
CREATE INDEX "StudentQuestion_userId_lastSubmittedAt_idx" ON "StudentQuestion"("userId", "lastSubmittedAt");

-- AddForeignKey
ALTER TABLE "StudentQuestion" ADD CONSTRAINT "StudentQuestion_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudentQuestion" ADD CONSTRAINT "StudentQuestion_testVersionId_fkey" FOREIGN KEY ("testVersionId") REFERENCES "TestVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
