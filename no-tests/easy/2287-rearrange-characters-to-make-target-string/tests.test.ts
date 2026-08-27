import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2287,
  slug: "rearrange-characters-to-make-target-string",
  title: "Rearrange Characters to Make Target String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/rearrange-characters-to-make-target-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
