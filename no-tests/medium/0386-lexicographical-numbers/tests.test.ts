import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 386,
  slug: "lexicographical-numbers",
  title: "Lexicographical Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/lexicographical-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
