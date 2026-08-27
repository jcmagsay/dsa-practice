import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3186,
  slug: "maximum-total-damage-with-spell-casting",
  title: "Maximum Total Damage With Spell Casting",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-total-damage-with-spell-casting/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
