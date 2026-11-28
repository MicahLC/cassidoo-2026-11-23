import { expect } from "chai";
import { canSeat } from "../src/canSeat.js";

describe("canSeat", () => {
  it("handles email example #1", () => {
    expect(canSeat(["Ang", "Ben", "Cam"], [["Ang", "Ben"], ["Ben", "Cam"]])).to.equal(true);
  });

  it("handles email example #2", () => {
    expect(canSeat(["Ang", "Ben", "Cam"], [
      ["Ang", "Ben"], ["Ben", "Cam"], ["Cam", "Ang"]
    ])).to.equal(false);
  });

  it("handles email example #3", () => {
    expect(canSeat(["Ang", "Ben", "Cam"], [])).to.equal(true);
  });

  it("handles trivial zombie-person scenario", () => {
  });

  it("handles long zig-zag", () => {
  });

  it("handles a cluster of people not touching zombies", () => {
  });
});
