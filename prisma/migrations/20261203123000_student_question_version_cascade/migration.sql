-- Versions with attempts are already protected by Attempt_testVersionId_fkey (RESTRICT). RESTRICT here as well blocked
-- the Test -> TestVersion cascade.
-- DropForeignKey
ALTER TABLE "StudentQuestion" DROP CONSTRAINT "StudentQuestion_testVersionId_fkey";

-- AddForeignKey
ALTER TABLE "StudentQuestion" ADD CONSTRAINT "StudentQuestion_testVersionId_fkey" FOREIGN KEY ("testVersionId") REFERENCES "TestVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;
