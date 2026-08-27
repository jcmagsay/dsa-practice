import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 5,
  slug: "longest-palindromic-substring",
  title: "Longest Palindromic Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-palindromic-substring/",
  solve,
  tests: {
    obvious: [
      { name: "even palindrome", input: ["cbbd"], expected: "bb" },
      { name: "whole string", input: ["racecar"], expected: "racecar" },
      {
        name: "odd palindrome inside a word",
        input: ["banana"],
        expected: "anana",
      },
      {
        name: "palindrome at the beginning",
        input: ["abcbaq"],
        expected: "abcba",
      },
      {
        name: "even whole-string palindrome",
        input: ["abccba"],
        expected: "abccba",
      },
    ],
    edgeCases: [
      { name: "single character", input: ["a"], expected: "a" },
      { name: "palindrome at end", input: ["xyzzy"], expected: "yzzy" },
      { name: "repeated characters", input: ["aaaa"], expected: "aaaa" },
      { name: "two equal characters", input: ["aa"], expected: "aa" },
      {
        name: "long palindrome followed by noise",
        input: ["levelxyz"],
        expected: "level",
      },
    ],
  },
};
DsaSolutions.register(s);
