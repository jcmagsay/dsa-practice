import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2150,
  slug: "find-all-lonely-numbers-in-the-array",
  title: "Find All Lonely Numbers in the Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
