import fs from "fs/promises";
import path from "path";

export const addRepo = async (filePath) => {
  const repoPath = path.resolve(process.cwd(), ".codeHub");
  const stagingPath = path.join(repoPath, "staging");

  try {
    await fs.mkdir(stagingPath, { recursive: true });
    const fileName = path.basename(filePath);

    await fs.copyFile(filePath, path.join(stagingPath, fileName));
    console.log(`File "${fileName}" added to the staging area.`);
  } catch (err) {
    console.error("Error adding files to the staging area:", err);
  }
};
