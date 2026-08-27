import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1488,
  slug: "avoid-flood-in-the-city",
  title: "Avoid Flood in The City",
  difficulty: "medium",
  url: "https://leetcode.com/problems/avoid-flood-in-the-city/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
