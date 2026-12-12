import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { chromium } from "@playwright/test";
import { compile } from "@tailwindcss/node";
import sharp from "sharp";
import { TripSummaryCard } from "../../Drivewise/src/components/TripSummaryCard";
import { processTelemetryTrip } from "../../Drivewise/src/services/telemetryEngine";
import { OneRepMaxEstimator } from "../../Pulse-fitness-tracker/src/components/OneRepMaxEstimator";
import { WorkoutSessionSummary } from "../../Pulse-fitness-tracker/src/components/WorkoutSessionSummary";
import { processWorkoutSession } from "../../Pulse-fitness-tracker/src/services/analyticsEngine";

async function capture() {
  const drive = createRequire(path.resolve("../Drivewise/package.json"));
  const pulse = createRequire(path.resolve("../Pulse-fitness-tracker/package.json"));
  const driveView = drive("react");
  const pulseView = pulse("react");
  const tripStart = Date.UTC(2026, 11, 12, 12);
  const trip = processTelemetryTrip("c89bec0e-a1bc-4aeb-b0bc-987b92bc7fff", "sample-driver", "sample-vehicle", [
    { id: "001", timestamp: tripStart, speedKmh: 40, speedLimitKmh: 50, accelerationMps2: .4, lateralGForce: .02, coordinates: { latitude: 46.0564, longitude: 14.5058 } },
    { id: "002", timestamp: tripStart + 180_000, speedKmh: 45, speedLimitKmh: 50, accelerationMps2: -3.8, lateralGForce: .1, coordinates: { latitude: 46.062, longitude: 14.527 } },
    { id: "003", timestamp: tripStart + 420_000, speedKmh: 39, speedLimitKmh: 50, accelerationMps2: .1, lateralGForce: .07, coordinates: { latitude: 46.085, longitude: 14.545 } },
  ]);
  const workout = processWorkoutSession("a8a01caa-f260-46da-88b6-6b282b1aa39b", "sample-lifter", "Strength session", tripStart, tripStart + 2_280_000, [
    { exerciseId: "squat", exerciseName: "Barbell squat", category: "LEGS", sets: [{ setNumber: 1, weightKg: 90, completed: true, reps: 6 }, { setNumber: 2, weightKg: 95, completed: true, reps: 5 }] },
    { exerciseId: "row", exerciseName: "Barbell row", category: "BACK", sets: [{ setNumber: 1, weightKg: 60, completed: true, reps: 10 }] },
  ]);

  const driveMarkup = drive("react-dom/server").renderToStaticMarkup(driveView.createElement(TripSummaryCard, { trip }));
  const pulseMarkup = pulse("react-dom/server").renderToStaticMarkup(
    pulseView.createElement(pulseView.Fragment, null,
      pulseView.createElement(OneRepMaxEstimator),
      pulseView.createElement(WorkoutSessionSummary, { session: workout }),
    ),
  );
  const stylesheet = await compile('@import "tailwindcss";', { base: process.cwd(), onDependency() {} });
  const browser = await chromium.launch();
  try {
    for (const [slug, label, content] of [["drivewise", "DriveWise", driveMarkup], ["pulse", "Pulse", pulseMarkup]]) {
      const classes = Array.from(content.matchAll(/class="([^"]*)"/g)).flatMap((match) => match[1].split(/\s+/));
      const css = stylesheet.build(classes);
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
      await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>${css}
        body { margin: 0; background: #e9e7e2; color: #141414; }
        main { padding: 48px; }
        h1 { margin: 0 0 30px; font-size: 41px; font-family: Georgia,serif; }
        .fixture { margin-bottom: 4px; font: 14px/1.5 monospace; color: #55534f; text-transform: uppercase; }
        .grid-layout { display: grid; gap: 20px; }
        .pulse { grid-template-columns: 1.2fr 1fr; align-items: start; }
        </style><main><p class="fixture">Component example · Sample data</p><h1>${label}</h1>
        <div class="grid-layout ${slug}">${content}</div></main></html>`);
      const image = await page.locator("main").screenshot({ animations: "disabled" });
      const folder = path.join("public", "projects", slug);
      await mkdir(folder, { recursive: true });
      await sharp(image).webp({ quality: 87 }).toFile(path.join(folder, "component-example.webp"));
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

capture().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
