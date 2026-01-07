/*
  Warnings:

  - You are about to drop the column `currentYear` on the `JobApplication` table. All the data in the column will be lost.
  - You are about to drop the column `githubUrl` on the `JobApplication` table. All the data in the column will be lost.
  - You are about to drop the column `linkedinUrl` on the `JobApplication` table. All the data in the column will be lost.
  - You are about to drop the column `major` on the `JobApplication` table. All the data in the column will be lost.
  - You are about to drop the column `portfolioUrl` on the `JobApplication` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_JobApplication" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "uniqueId" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "education" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "jobOpeningId" INTEGER,
    "coverLetter" TEXT NOT NULL,
    "resume" TEXT NOT NULL,
    "skills" TEXT,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "appliedDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "certificateIssued" BOOLEAN NOT NULL DEFAULT false,
    "certificateIssueDate" DATETIME,
    "internshipDuration" TEXT,
    "performanceScore" REAL,
    "skillsLearned" TEXT,
    "projectsCompleted" TEXT,
    CONSTRAINT "JobApplication_jobOpeningId_fkey" FOREIGN KEY ("jobOpeningId") REFERENCES "JobOpening" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_JobApplication" ("appliedDate", "certificateIssueDate", "certificateIssued", "coverLetter", "education", "email", "firstName", "id", "institution", "internshipDuration", "jobOpeningId", "lastName", "performanceScore", "phone", "projectsCompleted", "resume", "skills", "skillsLearned", "status", "uniqueId") SELECT "appliedDate", "certificateIssueDate", "certificateIssued", "coverLetter", "education", "email", "firstName", "id", "institution", "internshipDuration", "jobOpeningId", "lastName", "performanceScore", "phone", "projectsCompleted", "resume", "skills", "skillsLearned", "status", "uniqueId" FROM "JobApplication";
DROP TABLE "JobApplication";
ALTER TABLE "new_JobApplication" RENAME TO "JobApplication";
CREATE UNIQUE INDEX "JobApplication_uniqueId_key" ON "JobApplication"("uniqueId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
