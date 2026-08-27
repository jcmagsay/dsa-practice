import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1258,
  slug: "synonymous-sentences",
  title: "Synonymous Sentences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/synonymous-sentences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
