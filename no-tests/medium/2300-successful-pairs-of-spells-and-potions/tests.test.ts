import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2300,
  slug: "successful-pairs-of-spells-and-potions",
  title: "Successful Pairs of Spells and Potions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/successful-pairs-of-spells-and-potions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
