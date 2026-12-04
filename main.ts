import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = [
  "Seven-Day Desk-Break Plan: 5 minutes a day, no equipment.",
  "Day 1, 9:30 - Neck rolls, 5 each way; sit tall, shoulder shrugs, hold 5s x5; eyes: gaze far away 20s; breathe in 4s, out 6s x4.",
  "Day 2, 11:00 - Seated twist, hold 15s a side; wrist circles, 10 each way; eyes: blink slowly x10; breathe in 4s, out 6s x4.",
  "Day 3, 13:00 - Shoulder squeeze, hold 5s x5; chin tucks for posture, hold 5s x5; eyes: closed rest 20s; breathe in 4s, out 6s x4.",
  "Day 4, 15:00 - Side bends, hold 10s a side; calf raises x10, slow; eyes: far then near x5; breathe in 4s, out 6s x4.",
  "Day 5, 9:30 - Chest opener, hold 10s x3; neck stretch, hold 15s a side; eyes: gaze far away 20s; breathe in 4s, out 6s x4.",
  "Day 6, 14:00 - Hamstring stretch, hold 20s a leg; ankle circles, 10 each way; eyes: blink slowly x10; breathe in 4s, out 6s x4.",
  "Day 7, 16:00 - Full reset: neck rolls 3 a way, shrugs x5, twist 15s a side; eyes: closed rest 30s; breathe in 4s, out 6s x6.",
  "Stop if it hurts; move gently, never force a stretch.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
