import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2390,
  slug: "removing-stars-from-a-string",
  title: "Removing Stars From a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/removing-stars-from-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
