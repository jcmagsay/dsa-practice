import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1687,
  slug: "delivering-boxes-from-storage-to-ports",
  title: "Delivering Boxes from Storage to Ports",
  difficulty: "hard",
  url: "https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
