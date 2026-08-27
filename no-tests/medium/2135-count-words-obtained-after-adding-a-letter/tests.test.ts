import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2135,
  slug: "count-words-obtained-after-adding-a-letter",
  title: "Count Words Obtained After Adding a Letter",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
