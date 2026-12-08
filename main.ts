// Prediction: Solana's Lowest Price in the Next 24 Hours
//
// Tape at build time (2026-12-08 ~15:13 UTC): SOL $59.10, down 3.9% on
// the day, pinned to its 24h low of $58.98 after sliding from $62.80.
// A price sitting on its low with a Fed decision inside the window is
// not defended, it is parked on top of the stops. This program writes
// the one-line call that follows from that read.
// (If the bid were real, it would have shown up before the low did.)

import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

interface CallSheet {
  lowPrintUsd: number;
  shelfUsd: number;
  triggerUsd: number;
  eventLabel: string;
  destination: string;
  characterCap: number;
}

const sheet: CallSheet = {
  lowPrintUsd: 54.85,
  shelfUsd: 58.98,
  triggerUsd: 58,
  eventLabel: "tomorrow's Fed call",
  destination: "/output/entry.txt",
  characterCap: 180,
};

function money(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

function assembleLine(call: CallSheet): string {
  const parts = [
    `${money(call.lowPrintUsd)}: SOL sits on its 24h low (${money(call.shelfUsd)})`,
    `with no bid beneath it; a stop-run through $${call.triggerUsd}`,
    `before ${call.eventLabel} flushes leveraged longs to the $55 shelf.`,
  ];
  return parts.join(" ");
}

function validate(candidate: string, cap: number): string[] {
  const faults: string[] = [];
  if (candidate.trim().length === 0) faults.push("line is blank");
  if (candidate.length > cap) {
    faults.push(`line runs ${candidate.length} characters, cap is ${cap}`);
  }
  if (/[\r\n]/.test(candidate)) faults.push("line must stay on one line");
  if (!/\$\d+\.\d{2}/.test(candidate)) faults.push("no exact dollar figure");
  return faults;
}

function emit(text: string, destination: string): void {
  nodeFs.mkdirSync(nodePath.dirname(destination), { recursive: true });
  nodeFs.writeFileSync(destination, text, "utf8");
}

function main(): void {
  const line = assembleLine(sheet);
  const faults = validate(line, sheet.characterCap);
  if (faults.length > 0) {
    for (const fault of faults) console.error(`refusing to write: ${fault}`);
    process.exitCode = 1;
    return;
  }
  emit(line, sheet.destination);
  console.log(`wrote ${line.length} characters to ${sheet.destination}`);
}

main();
