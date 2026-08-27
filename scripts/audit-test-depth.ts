import DsaSolutions from "../DsaSolution.ts";
import { catalog } from "../solutions/catalog.ts";

const minimumPerSuite = 5;
const reviewed = catalog.filter((item) => item.reviewedTests);

await Promise.all(
  reviewed.map(
    (item) =>
      import(`../${item.file.replace(/solution\.ts$/, "tests.test.ts")}`),
  ),
);

const shallow: string[] = [];
for (const item of reviewed) {
  const solution = DsaSolutions.find(String(item.id));
  const obvious = solution?.tests.obvious.length ?? 0;
  const edgeCases = solution?.tests.edgeCases.length ?? 0;
  const status = obvious >= minimumPerSuite && edgeCases >= minimumPerSuite;
  console.log(
    `${status ? "✓" : "✗"} ${String(item.id).padStart(4, "0")} ${item.title}: ${obvious} obvious, ${edgeCases} edge`,
  );
  if (!status) shallow.push(`${item.id} (${obvious}/${edgeCases})`);
}

console.log(
  `\n${reviewed.length - shallow.length}/${reviewed.length} reviewed problems meet the ${minimumPerSuite}+${minimumPerSuite} depth contract.`,
);
if (shallow.length) {
  console.log(`Needs expansion: ${shallow.join(", ")}`);
  process.exitCode = 1;
}
