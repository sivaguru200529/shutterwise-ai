import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  APERTURE_OPTIONS,
  ISO_OPTIONS,
  SHUTTER_SPEED_OPTIONS,
  calculateEV100,
  calculateExposureDifference,
  calculateISOAdjustedEV,
  calculateStopDifference,
  getExposureExplanation,
  getReciprocalEquivalents,
} from "../src/lib/calculator.ts";

describe("ShutterWise Exposure Calculator Engine", () => {
  it("provides the required full-stop ISO, aperture, and shutter scales", () => {
    assert.deepEqual(
      ISO_OPTIONS.map((o) => o.value),
      [100, 200, 400, 800, 1600, 3200, 6400]
    );
    assert.deepEqual(
      APERTURE_OPTIONS.map((o) => o.value),
      [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22]
    );
    assert.equal(SHUTTER_SPEED_OPTIONS.length, 19);
    assert.equal(SHUTTER_SPEED_OPTIONS[0].label, "1/8000s");
    assert.equal(SHUTTER_SPEED_OPTIONS[SHUTTER_SPEED_OPTIONS.length - 1].label, "30 seconds");
  });

  it("computes deterministic EV100 values accurately", () => {
    // EV100(f/1, 1s) = 0
    assert.equal(calculateEV100(1, 1), 0);

    // EV100(f/2, 0.25s) = log2(4 / 0.25) = log2(16) = 4
    assert.equal(calculateEV100(2, 0.25), 4);

    // Sunny 16: f/16, 1/125s => log2(256 * 125) ~= 14.9658
    const sunny16 = calculateEV100(16, 1 / 125);
    assert.ok(Math.abs(sunny16 - Math.log2(32000)) < 1e-9);

    // f/8, 1/250s => log2(64 * 250) = log2(16000) ~= 13.9658
    const f8Fast = calculateEV100(8, 1 / 250);
    assert.ok(Math.abs(f8Fast - Math.log2(16000)) < 1e-9);
  });

  it("computes ISO-adjusted EV distinctly from EV100", () => {
    const ev100 = calculateEV100(4, 1 / 250);
    assert.equal(calculateISOAdjustedEV(ev100, 100), ev100);
    assert.ok(Math.abs(calculateISOAdjustedEV(ev100, 400) - (ev100 - 2)) < 1e-9);
    assert.ok(Math.abs(calculateISOAdjustedEV(ev100, 6400) - (ev100 - 6)) < 1e-9);
  });

  it("computes positive and negative exposure stop differences accurately", () => {
    const ref = { aperture: 4, shutterSpeedSec: 1 / 125, iso: 100 };

    // Case 1: Changing f/4 to f/2 at identical shutter speed and ISO (+2.00 stops brighter)
    const apertureOpened = { aperture: 2, shutterSpeedSec: 1 / 125, iso: 100 };
    assert.ok(Math.abs(calculateStopDifference(ref, apertureOpened) - 2) < 1e-6);

    // Case 2: Changing ISO 100 to ISO 400 (+2.00 stops brighter)
    const isoRaised = { aperture: 4, shutterSpeedSec: 1 / 125, iso: 400 };
    assert.ok(Math.abs(calculateStopDifference(ref, isoRaised) - 2) < 1e-6);

    // Case 3: Changing shutter speed from 1/125 to 1/30 (~+2.0589 stops brighter)
    const shutterSlowed = { aperture: 4, shutterSpeedSec: 1 / 30, iso: 100 };
    const shutterDelta = calculateStopDifference(ref, shutterSlowed);
    assert.ok(Math.abs(shutterDelta - Math.log2(125 / 30)) < 1e-6);
    assert.ok(shutterDelta > 2.0 && shutterDelta < 2.1);

    // Case 4: Combined net multi-dial changes (+aperture, +shutter, +ISO = ~+6.06 stops)
    const combinedBrighter = { aperture: 2, shutterSpeedSec: 1 / 30, iso: 400 };
    const netCombined = calculateStopDifference(ref, combinedBrighter);
    assert.ok(Math.abs(netCombined - (2 + Math.log2(125 / 30) + 2)) < 1e-6);

    // Stopping down & fastening shutter & lowering ISO yields negative stops (darker)
    const darkBase = { aperture: 4, shutterSpeedSec: 1 / 60, iso: 800 };
    const darkTarget = { aperture: 8, shutterSpeedSec: 1 / 240, iso: 200 };
    // Aperture -2 stops, Shutter -2 stops, ISO -2 stops => -6.00 stops darker
    const darkDiff = calculateExposureDifference(darkBase, darkTarget);
    assert.ok(darkDiff !== null);
    assert.equal(darkDiff.direction, "darker");
    assert.ok(Math.abs(darkDiff.totalStops + 6) < 1e-6);
  });

  it("identifies mathematically equivalent and nominal reciprocal exposures", () => {
    const base = { aperture: 4, shutterSpeedSec: 1 / 125, iso: 100 };

    // Exact reciprocal via aperture + shutter: f/2 @ 1/500s, ISO 100 => exact 0 stops
    const exactReciprocal = { aperture: 2, shutterSpeedSec: 1 / 500, iso: 100 };
    const exactDiff = calculateExposureDifference(base, exactReciprocal);
    assert.ok(exactDiff !== null);
    assert.equal(exactDiff.direction, "equivalent");
    assert.ok(Math.abs(exactDiff.totalStops) < 1e-6);

    // Exact reciprocal trading aperture for ISO: f/8 (-2 stops) + ISO 400 (+2 stops)
    const isoReciprocal = { aperture: 8, shutterSpeedSec: 1 / 125, iso: 400 };
    const isoDiff = calculateExposureDifference(base, isoReciprocal);
    assert.ok(isoDiff !== null);
    assert.equal(isoDiff.direction, "equivalent");
    assert.ok(Math.abs(isoDiff.totalStops) < 1e-6);

    // Nominal stop combination: f/2.8 @ 1/250s vs f/4 @ 1/125s (~+0.029 stops)
    const nominalReciprocal = { aperture: 2.8, shutterSpeedSec: 1 / 250, iso: 100 };
    const nominalDiff = calculateExposureDifference(base, nominalReciprocal);
    assert.ok(nominalDiff !== null);
    assert.equal(nominalDiff.direction, "equivalent");
  });

  it("handles missing reference settings and invalid inputs safely", () => {
    const valid = { aperture: 5.6, shutterSpeedSec: 1 / 125, iso: 200 };

    // Missing reference returns null cleanly instead of crashing
    assert.equal(calculateExposureDifference(null, valid), null);
    assert.equal(calculateExposureDifference(undefined, valid), null);

    // Zero or negative aperture / shutter / ISO throw descriptive Errors
    assert.throws(() => calculateEV100(0, 1 / 125), /aperture/i);
    assert.throws(() => calculateEV100(-2.8, 1 / 125), /aperture/i);
    assert.throws(() => calculateEV100(2.8, 0), /shutter/i);
    assert.throws(() => calculateEV100(2.8, -0.5), /shutter/i);
    assert.throws(() => calculateEV100(NaN, 1), /aperture/i);
    assert.throws(() => calculateISOAdjustedEV(10, 0), /ISO/i);
    assert.throws(() => calculateISOAdjustedEV(10, -100), /ISO/i);
    assert.throws(
      () =>
        calculateStopDifference(
          { aperture: 2.8, shutterSpeedSec: 0, iso: 100 },
          valid
        ),
      /shutter/i
    );
  });

  it("generates educational explanations and reciprocal options", () => {
    const settings = { aperture: 2.8, shutterSpeedSec: 1 / 500, iso: 100 };
    const explanation = getExposureExplanation(settings, null);

    assert.equal(explanation.aperture.title, "f/2.8");
    assert.match(explanation.aperture.openingRule, /Smaller f-number = larger aperture opening/i);
    assert.equal(explanation.iso.title, "ISO 100");
    assert.equal(explanation.shutterSpeed.title, "1/500s");

    const reciprocals = getReciprocalEquivalents(settings);
    assert.ok(reciprocals.length >= 4);
    const matchedF28 = reciprocals.find((r) => r.aperture === 2.8);
    assert.ok(matchedF28);
    assert.equal(matchedF28.shutterLabel, "1/500s");
  });
});
