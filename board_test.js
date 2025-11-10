import { assertEquals, assertThrows } from "https://deno.land/std@0.171.0/testing/asserts.ts";
import { Board } from "./board.js";


Deno.test("isValidMove: valid move in initial position returns true", () => {
  const b = new Board();
  assertEquals(b.isValidMove(1, 2, 3), true);
});

Deno.test("isValidMove: invalid player throws RangeError", () => {
  const b = new Board();
  assertThrows(() => {
    b.isValidMove(0, 2, 3);
  }, RangeError);
});

Deno.test("isValidMove: out of bounds coords throw RangeError", () => {
  const b = new Board();
  assertThrows(() => {
    b.isValidMove(1, -1, 0);
  }, RangeError);
  assertThrows(() => {
    b.isValidMove(1, 0, 8);
  }, RangeError);
});

Deno.test("result.tied true for a finished tied board", () => {
  const fields = [];
  for (let r = 0; r < 8; r++) {
    const row = [];
    for (let c = 0; c < 8; c++) {
      row.push((r + c) % 2 === 0 ? 1 : 2);
    }
    fields.push(row);
  }
  const b = Board.of(fields);
  const res = b.result();
  assertEquals(res.finished, true);
  assertEquals(res.tied, true);
});

Deno.test("result.tied false for not finished board", () => {
  const b = new Board();
  const res = b.result();
  assertEquals(res.finished, false);
  assertEquals(res.tied, false);
});

Deno.test("result.tied false when player one wins (no ties)", () => {
  const fields = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => 1));
  const b = Board.of(fields);
  const res = b.result();
  assertEquals(res.finished, true);
  assertEquals(res.tied, false);
});

Deno.test("result.tied false when player two wins (no ties)", () => {
  const fields = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => 2));
  const b = Board.of(fields);
  const res = b.result();
  assertEquals(res.finished, true);
  assertEquals(res.tied, false);
});
