import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1410,
  slug: "html-entity-parser",
  title: "HTML Entity Parser",
  difficulty: "medium",
  url: "https://leetcode.com/problems/html-entity-parser/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
