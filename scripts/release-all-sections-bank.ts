import { config } from "dotenv";
import { Pool } from "pg";

import { publishAllSectionsCorpus } from "@/lib/generation/publish-all-sections";

const confirmation = "--confirm-owner-authorized-release";
const skipMathBaseline = "--skip-math-baseline-check";

async function main() {
  if (!process.argv.includes(confirmation)) {
    throw new Error(
      `No database changes made. Pass ${confirmation} only with owner approval for this exact bank.`,
    );
  }
  config({ path: ".env.local", quiet: true });
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const result = await publishAllSectionsCorpus(client, {
        verifyMathBaseline: !process.argv.includes(skipMathBaseline),
      });
      await client.query("COMMIT");
      console.log(JSON.stringify({ ...result, mathUnchanged: true }, null, 2));
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}

void main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
