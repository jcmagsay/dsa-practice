import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2794,
  slug: "create-object-from-two-arrays",
  title: "Create Object from Two Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/create-object-from-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
