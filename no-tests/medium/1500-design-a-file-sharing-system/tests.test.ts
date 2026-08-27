import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1500,
  slug: "design-a-file-sharing-system",
  title: "Design a File Sharing System",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-a-file-sharing-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
