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

  it("handles order switched of email #1", () => {
    expect(canSeat(["Ang", "Ben", "Cam"], [["Ang", "Ben"], ["Cam", "Ben"]])).to.equal(true);
  });

  it("handles order switched of email #2", () => {
    expect(canSeat(["Ang", "Ben", "Cam"], [
      ["Ang", "Ben"], ["Ben", "Cam"], ["Ang", "Cam"]
    ])).to.equal(false);
  });

  it("handles 4 person", () => {
    expect(canSeat(["Ang", "Ben", "Cam", "Delilah"], [
      ["Ang", "Ben"], ["Delilah", "Cam"], ["Ang", "Delilah"]
    ])).to.equal(true);
  });

  it("handles 4 person order switched", () => {
    expect(canSeat(["Ang", "Ben", "Cam", "Delilah"], [
      ["Ang", "Ben"], ["Cam", "Delilah"], ["Ang", "Delilah"]
    ])).to.equal(true);
  });

  // it("handles a cluster of people not touching zombies", () => {  });
});
