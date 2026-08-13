import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";

export type DriveInfo = {
  letter: string;
  path: string;
};

const PROBE_TIMEOUT_MS = 800;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("timeout")), ms),
    ),
  ]);
}

/**
 * Probes drive letters C–Z on Windows by attempting fs_read_dir on each.
 * Returns the list of accessible drives. Non-Windows platforms get an empty
 * array and the hook is a no-op.
 */
export function useDriveList(isWindows: boolean): {
  drives: DriveInfo[];
  loading: boolean;
} {
  const [drives, setDrives] = useState<DriveInfo[]>([]);
  const [loading, setLoading] = useState(isWindows);

  useEffect(() => {
    if (!isWindows) return;

    let cancelled = false;
    setLoading(true);

    (async () => {
      const results: DriveInfo[] = [];
      const letters = "CDEFGHIJKLMNOPQRSTUVWXYZ".split("");

      await Promise.all(
        letters.map(async (letter) => {
          try {
            await withTimeout(
              invoke("fs_read_dir", {
                path: `${letter}:/`,
                showHidden: false,
                gitDecorations: false,
                workspace: null,
              }),
              PROBE_TIMEOUT_MS,
            );
            if (!cancelled) {
              results.push({ letter, path: `${letter}:/` });
            }
          } catch {
            // Drive not accessible or timed out — skip.
          }
        }),
      );

      if (!cancelled) {
        results.sort((a, b) => a.letter.localeCompare(b.letter));
        setDrives(results);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isWindows]);

  return { drives, loading };
}
