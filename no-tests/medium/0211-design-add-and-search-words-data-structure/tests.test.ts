import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 211,
  slug: "design-add-and-search-words-data-structure",
  title: "Design Add and Search Words Data Structure",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
