import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1758,
  slug: "minimum-changes-to-make-alternating-binary-string",
  title: "Minimum Changes To Make Alternating Binary String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
