import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1897,
  slug: "redistribute-characters-to-make-all-strings-equal",
  title: "Redistribute Characters to Make All Strings Equal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
