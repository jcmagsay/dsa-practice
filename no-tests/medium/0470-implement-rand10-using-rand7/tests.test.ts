import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 470,
  slug: "implement-rand10-using-rand7",
  title: "Implement Rand10() Using Rand7()",
  difficulty: "medium",
  url: "https://leetcode.com/problems/implement-rand10-using-rand7/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
