import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1598,
  slug: "crawler-log-folder",
  title: "Crawler Log Folder",
  difficulty: "easy",
  url: "https://leetcode.com/problems/crawler-log-folder/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
