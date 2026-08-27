import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1311,
  slug: "get-watched-videos-by-your-friends",
  title: "Get Watched Videos by Your Friends",
  difficulty: "medium",
  url: "https://leetcode.com/problems/get-watched-videos-by-your-friends/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
