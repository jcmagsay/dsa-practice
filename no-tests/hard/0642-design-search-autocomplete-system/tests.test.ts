import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 642,
  slug: "design-search-autocomplete-system",
  title: "Design Search Autocomplete System",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-search-autocomplete-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
