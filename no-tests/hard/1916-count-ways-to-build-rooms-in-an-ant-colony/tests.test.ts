import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1916,
  slug: "count-ways-to-build-rooms-in-an-ant-colony",
  title: "Count Ways to Build Rooms in an Ant Colony",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
