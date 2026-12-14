import {
  auditMultiSectionCorpus,
  generateMultiSectionCorpus,
} from "@/lib/generation/multi-section-corpus";

try {
  const report = auditMultiSectionCorpus(generateMultiSectionCorpus());
  console.log(JSON.stringify(report, null, 2));
  if (!report.valid) process.exitCode = 1;
} catch (error) {
  console.log(
    JSON.stringify({ valid: false, errors: [String(error)] }, null, 2),
  );
  process.exitCode = 1;
}
