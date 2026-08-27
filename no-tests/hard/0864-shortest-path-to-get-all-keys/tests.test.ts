import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 864,
  slug: "shortest-path-to-get-all-keys",
  title: "Shortest Path to Get All Keys",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-path-to-get-all-keys/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
