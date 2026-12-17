// Shared helpers for the three easter eggs and the boarding pass

export type EggName = 'f12' | 'egg' | 'atari';

// Ask the server for the code of an easter egg; returns null when that fails
export async function fetchEggCode(egg: EggName): Promise<string | null> {
  try {
    const response = await fetch(`/egg.php?egg=${egg}`);
    if (!response.ok) return null;

    const data = await response.json();
    return typeof data.code === 'string' ? data.code : null;
  } catch {
    return null; // e.g. no PHP during local development
  }
}

export type CheckResult = {
  results: Record<EggName, boolean>;
  allCorrect: boolean;
  greeting: string | null; // personal greeting, only when all codes are correct
};

// Let the server check the codes on a boarding pass; returns null when that fails
export async function checkBoardingPass(
  codes: Record<EggName, string>,
  passenger: string,
): Promise<CheckResult | null> {
  try {
    const response = await fetch('/egg.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codes, passenger }),
    });
    if (!response.ok) return null;

    return (await response.json()) as CheckResult;
  } catch {
    return null;
  }
}
