// The hand-over between the live hero board and the companion knight

export interface LiveKnight {
  /** Where the board's knight is on screen right now, in viewport pixels. */
  spot(): { x: number; y: number; size: number };
  /** Freezes the tour and stops drawing its knight while the companion is out. */
  hold(): void;
  /** Resumes the tour from exactly where it froze. */
  release(): void;
}

export type BoardElement = HTMLElement & { liveKnight?: LiveKnight };

/** Fired on document once the board can answer. */
export const BOARD_READY = "liveknight:ready";
