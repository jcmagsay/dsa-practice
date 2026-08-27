import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 920,
  slug: "number-of-music-playlists",
  title: "Number of Music Playlists",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-music-playlists/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
