import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1924,
  slug: "erect-the-fence-ii",
  title: "Erect the Fence II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/erect-the-fence-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
