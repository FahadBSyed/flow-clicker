declare const Phaser: any;
declare const FLOW_CLICKER_BUNDLED_LEVELS: SavedLevelRecord[] | undefined;
declare const FLOW_CLICKER_CLOCKWORK_HEARTS_MIDI_NOTES: Array<[number, number, number]> | undefined;

const WIDTH = 800;
const HEIGHT = 600;
const PLAYER_CURSOR_RADIUS = 18;
const PLAYER_CURSOR_WARP_MAX_SPEED_PX_PER_SEC = 1500;
const PLAYER_CURSOR_WARP_MAX_STRETCH = 1.38;
const PLAYER_CURSOR_WARP_MIN_SQUASH = 0.72;
const PLAYER_CURSOR_WARP_SMOOTHING = 0.28;
const RESUME_ALIGNMENT_TOLERANCE = 18;
const EDITOR_TIMELINE_MIN_VIEW_MS = 5 * 1000;
const EDITOR_TOP_BAR_HEIGHT = 56;
const EDITOR_TIMELINE_HEIGHT = 148;
const EDITOR_PADDING = 18;
const EDITOR_LEVEL_STORAGE_KEY = "flow-clicker.editor-level";
const CLOCKWORK_HEARTS_SAVED_LEVEL_CLEANUP_KEY = "flow-clicker.cleanup.clockwork-hearts-saved-level.v1";
const CLOCKWORK_HEARTS_LEVEL_ID = "lvl-clockwork-hearts";
const CLOCKWORK_HEARTS_AUDIO_SRC = "./clockwork-hearts.mp3";
const CLOCKWORK_HEARTS_TAP_WINDOW_MS = 20 * 1000;
const CLOCKWORK_HEARTS_TARGET_BPM = 86;
const CLOCKWORK_HEARTS_DEFAULT_ANCHOR_MS = 993;
const CLOCKWORK_HEARTS_TAP_CALIBRATION_KEY = "flow-clicker.clockwork-hearts.tap-calibration.v1";
const CLOCKWORK_HEARTS_OFFSET_STORAGE_KEY = "flow-clicker.clockwork-hearts.manual-offset-ms.v1";
const FALLING_TRAIL_TEXTURE_KEY = "falling-orb-trail-particle";
const OFFSCREEN_ORB_MARGIN = 72;
const DEFAULT_FALL_GRAVITY_PX_PER_SEC2 = 490;
const FALLING_ACCELERATION_SCALE = 0.6;
const ORB_EXPIRY_CLICK_GRACE_MS = 90;
const SWIPE_POINT_INTERVAL_MS = 35;
const SWIPE_CUT_LOOKBACK_POINTS = 6;
const SWIPE_HITBOX_EXPANSION_PX = 12;
const CLICK_HITBOX_EXPANSION_PX = 8;
const SWIPE_MAX_TURN_ANGLE_DEG = 55;
const SWIPE_MIN_SEGMENT_LENGTH_RATIO = 0.5;
const SWIPE_TRAIL_FADE_MS = 1000;
const SWIPE_TRAIL_MIN_WIDTH_PX = 1.5;
const SWIPE_TRAIL_MAX_WIDTH_PX = 14;
const SWIPE_TRAIL_DRAW_DELAY_MS = 100;
const SWIPE_SWOOSH_MIN_SEGMENT_PX = 26;
const SWIPE_SWOOSH_COOLDOWN_MS = 180;
const CLICK_RIPPLE_DELAY_MS = 45;
const RANDOM_TEST_MIN_SPAWN_COUNT = 1;
const RANDOM_TEST_MAX_SPAWN_COUNT = 7;
const RANDOM_TEST_SPAWN_POSITION_ATTEMPTS = 24;
const RANDOM_TEST_WAVES_PER_BURST_INCREASE = 3;
const RANDOM_TEST_SERIES_CHANCE = 0.4;
const RANDOM_TEST_MAX_SERIES_LENGTH = 4;
const SERIES_LINK_BASE_ALPHA = 0.7;
const SERIES_LINK_BASE_WIDTH_PX = 4;
const SERIES_LINK_HOP_ALPHA_MULTIPLIERS = [0.5, 0.1, 0.05, 0.01] as const;
const SERIES_LINK_HOP_WIDTH_MULTIPLIERS = [1, 0.5, 0.1, 0.01] as const;
const SERIES_LINK_JIGGLE_AMPLITUDE_PX = 5;
const SERIES_LINK_HIT_SHAKE_AMPLITUDE_PX = 20;
const SERIES_LINK_HIT_SHAKE_DECAY_MS = 220;
const GAME_SPEED_OPTIONS = [0.25, 0.5, 0.75, 1, 1.25] as const;
const CUT_HALF_MIN_LIFETIME_MS = 360;
const CUT_HALF_MAX_LIFETIME_MS = 640;
const COLORS = {
  black: "#000000",
  panel: "#111111",
  text: "#f8fafc",
  accent: "#38bdf8",
  accentHover: "#7dd3fc",
  swipeOrb: "#facc15",
  noClickOrb: "#ef4444",
  playerFill: Phaser.Display.Color.HexStringToColor("#38bdf8").color,
  playerFlash: Phaser.Display.Color.HexStringToColor("#ffffff").color,
  playerStroke: 0x7dd3fc,
};

type OrbType = "static" | "drifting" | "falling" | "sine-falling";
type OrbInteractionType = "click" | "swipe" | "no-click";
type RandomInteractionMode =
  | "click"
  | "swipe"
  | "click+no-click"
  | "swipe+no-click"
  | "no-click";
const RANDOM_TEST_ORB_TYPES: OrbType[] = ["static", "drifting", "falling", "sine-falling"];
const RANDOM_INTERACTION_MODES: RandomInteractionMode[] = [
  "click",
  "swipe",
  "click+no-click",
  "swipe+no-click",
  "no-click",
];

type OrbConfig = {
  type: OrbType;
  interactionType?: OrbInteractionType;
  seriesGroupId?: string;
  seriesIndex?: number;
  x: number;
  y: number;
  radius: number;
  color: number;
  fadeInMs: number;
  durationMs: number;
  fadeOutMs: number;
  pulseScale: number;
  pulseDurationMs: number;
  fragmentCount: number;
  warningFlashMs: number;
  driftSpeedPxPerSec?: number;
  fallGravityPxPerSec2?: number;
  travelStartX?: number;
  travelStartY?: number;
  travelEndX?: number;
  travelEndY?: number;
  fallInitialSpeedPxPerSec?: number;
  fallSineAmplitudePx?: number;
  fallSineFrequencyHz?: number;
};

type OrbEventValues = TimelineDefaults["orb"] & {
  x: number;
  y: number;
  orbType: OrbType;
  interactionType: OrbInteractionType;
  seriesGroupId: string;
  seriesIndex: number;
  fallGravityPxPerSec2: number;
  travelStartX: number;
  travelStartY: number;
  travelEndX: number;
  travelEndY: number;
  fallInitialSpeedPxPerSec: number;
  fallSineAmplitudePx: number;
  fallSineFrequencyHz: number;
};

type TimelineDefaults = {
  orb: {
    radius: number;
    color: string;
    fadeInMs: number;
    durationMs: number;
    fadeOutMs: number;
    pulseScale: number;
    pulseDurationMs: number;
    fragmentCount: number;
    warningFlashMs: number;
  };
};

type TimelineEvent =
  | {
      id: string;
      type: "orb.spawn";
      targetId: string;
      values: Partial<OrbEventValues>;
    }
  | {
      id: string;
      type: "orb.delete";
      targetId: string;
    };

type TimelineKeyframe = {
  id: string;
  timeMs: number;
  label?: string;
  events: TimelineEvent[];
};

type TimelineData = {
  id: string;
  name: string;
  durationMs: number;
  defaults: TimelineDefaults;
  keyframes: TimelineKeyframe[];
};

type LegacySavedLevelPayload = {
  version: 1;
  timeline: TimelineData;
};

type LevelAudioConfig = {
  src: string;
  offsetMs?: number;
};

type ClockworkHeartsTapCalibration = {
  bpm: number;
  anchorMs: number;
  tapTimesMs: number[];
  recordedAt: string;
};

type SavedLevelRecord = {
  id: string;
  title: string;
  savedAt: string;
  timeline: TimelineData;
  audio?: LevelAudioConfig;
};

type PlayableLevelRecord = {
  id: string;
  title: string;
  savedAt: string;
  timeline: TimelineData;
  audio?: LevelAudioConfig;
  source: "bundled" | "saved";
};

type SavedLevelsPayload = {
  version: 2;
  levels: SavedLevelRecord[];
  activeLevelId?: string;
};

type GameMode = "random-test" | "editor-level";

type GameSceneData = {
  mode?: GameMode;
  timeline?: TimelineData;
  audio?: LevelAudioConfig;
  levelId?: string;
  gameSpeedIndex?: number;
};

type ResolvedTimelineOrb = {
  targetId: string;
  orbType: OrbType;
  interactionType: OrbInteractionType;
  seriesGroupId?: string;
  seriesIndex?: number;
  spawnTimeMs: number;
  deleteTimeMs?: number;
  durationMs: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  travelStartX?: number;
  travelStartY?: number;
  travelEndX?: number;
  travelEndY?: number;
};

const DEFAULT_TIMELINE_DURATION_MS = 5 * 60 * 1000;
const DEFAULT_TIMELINE_DEFAULTS: TimelineDefaults = {
  orb: {
    radius: 22,
    color: "#34d399",
    fadeInMs: 220,
    durationMs: 2200,
    fadeOutMs: 260,
    pulseScale: 1.12,
    pulseDurationMs: 480,
    fragmentCount: 12,
    warningFlashMs: 120,
  },
};

function createEditorTimeline(): TimelineData {
  return {
    id: "timeline-001",
    name: "Untitled Timeline",
    durationMs: DEFAULT_TIMELINE_DURATION_MS,
    defaults: DEFAULT_TIMELINE_DEFAULTS,
    keyframes: [],
  };
}

function cloneTimeline(timeline: TimelineData): TimelineData {
  return JSON.parse(JSON.stringify(timeline)) as TimelineData;
}

function normalizeLevelTitle(title: string) {
  const trimmed = title.trim();
  return trimmed.length > 0 ? trimmed : "Untitled Timeline";
}

function cloneLevelAudio(audio?: LevelAudioConfig) {
  return audio ? { ...audio } : undefined;
}

function getClockworkHeartsDefaultBeatMs() {
  return 60000 / CLOCKWORK_HEARTS_TARGET_BPM;
}

function loadClockworkHeartsTapCalibration() {
  const rawValue = window.localStorage.getItem(CLOCKWORK_HEARTS_TAP_CALIBRATION_KEY);
  if (!rawValue) {
    return undefined;
  }

  try {
    const parsed = JSON.parse(rawValue) as ClockworkHeartsTapCalibration;
    if (
      typeof parsed.bpm !== "number" ||
      !Number.isFinite(parsed.bpm) ||
      parsed.bpm <= 0 ||
      typeof parsed.anchorMs !== "number" ||
      !Number.isFinite(parsed.anchorMs)
    ) {
      return undefined;
    }

    return {
      bpm: parsed.bpm,
      anchorMs: parsed.anchorMs,
      tapTimesMs: Array.isArray(parsed.tapTimesMs) ? parsed.tapTimesMs.filter((value) => typeof value === "number") : [],
      recordedAt: typeof parsed.recordedAt === "string" ? parsed.recordedAt : "",
    };
  } catch {
    return undefined;
  }
}

function saveClockworkHeartsTapCalibration(calibration: ClockworkHeartsTapCalibration) {
  window.localStorage.setItem(CLOCKWORK_HEARTS_TAP_CALIBRATION_KEY, JSON.stringify(calibration));
}

function loadClockworkHeartsManualOffsetMs() {
  const rawValue = window.localStorage.getItem(CLOCKWORK_HEARTS_OFFSET_STORAGE_KEY);
  if (rawValue === null) {
    return CLOCKWORK_HEARTS_DEFAULT_ANCHOR_MS;
  }

  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed)) {
    return CLOCKWORK_HEARTS_DEFAULT_ANCHOR_MS;
  }

  return Phaser.Math.Clamp(Math.round(parsed), 0, 2000);
}

function saveClockworkHeartsManualOffsetMs(offsetMs: number) {
  window.localStorage.setItem(
    CLOCKWORK_HEARTS_OFFSET_STORAGE_KEY,
    String(Phaser.Math.Clamp(Math.round(offsetMs), 0, 2000)),
  );
}

function generateClockworkHeartsTimeline(baseTimeline: TimelineData) {
  const beatMs = 60000 / CLOCKWORK_HEARTS_TARGET_BPM;
  const halfBeatMs = beatMs / 2;
  const anchorMs = loadClockworkHeartsManualOffsetMs();
  const positions = [
    { x: 180, y: 270 },
    { x: 260, y: 206 },
    { x: 400, y: 186 },
    { x: 540, y: 206 },
    { x: 620, y: 270 },
    { x: 540, y: 362 },
    { x: 400, y: 392 },
    { x: 260, y: 362 },
    { x: 220, y: 310 },
    { x: 580, y: 310 },
    { x: 320, y: 258 },
    { x: 480, y: 258 },
  ] as const;
  const keyframes: TimelineKeyframe[] = [];
  let keyframeCount = 0;
  let eventCount = 0;
  let orbCount = 0;

  const sections = [
    { startMs: 0, endMs: 22_000, stepMs: beatMs },
    { startMs: 22_000, endMs: 66_000, stepMs: beatMs },
    { startMs: 66_000, endMs: 112_000, stepMs: halfBeatMs },
    { startMs: 112_000, endMs: 157_000, stepMs: halfBeatMs },
  ] as const;

  const nextGridTime = (startMs: number, stepMs: number) => {
    const beatOffset = Math.ceil((startMs - anchorMs) / stepMs);
    return anchorMs + Math.max(beatOffset, 0) * stepMs;
  };

  const getPosition = (index: number, offset = 0) => positions[(index + offset + positions.length * 8) % positions.length];
  const lineCenters = [
    { x: 220, y: 230 },
    { x: 580, y: 230 },
    { x: 400, y: 210 },
    { x: 250, y: 350 },
    { x: 550, y: 350 },
    { x: 400, y: 330 },
  ] as const;
  const lineDirections = [
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: 0.82, y: 0.58 },
    { x: -0.82, y: 0.58 },
  ] as const;

  const getLinePositions = (index: number, spacing: number) => {
    const center = lineCenters[index % lineCenters.length];
    const direction = lineDirections[index % lineDirections.length];
    return [-1, 0, 1].map((step) => ({
      x: Math.round(Phaser.Math.Clamp(center.x + direction.x * spacing * step, 120, WIDTH - 120)),
      y: Math.round(Phaser.Math.Clamp(center.y + direction.y * spacing * step, 120, HEIGHT - 120)),
    }));
  };

  const buildValues = (
    position: { x: number; y: number },
    orbType: OrbType,
    interactionType: OrbInteractionType,
    durationMs: number | undefined,
    radius: number,
  ): Partial<OrbEventValues> => {
    const isTravelOrb = orbType === "falling" || orbType === "sine-falling";
    return {
      x: position.x,
      y: position.y,
      orbType,
      interactionType,
      radius,
      durationMs,
      fadeInMs: 140,
      fadeOutMs: 180,
      warningFlashMs: 90,
      pulseScale: 1.08,
      pulseDurationMs: 320,
      fragmentCount: 10,
      fallGravityPxPerSec2: isTravelOrb ? 490 : undefined,
      travelStartX: isTravelOrb ? position.x : undefined,
      travelStartY: isTravelOrb ? position.y : undefined,
      travelEndX: isTravelOrb ? position.x : undefined,
      travelEndY: isTravelOrb ? HEIGHT + OFFSCREEN_ORB_MARGIN : undefined,
      fallInitialSpeedPxPerSec: isTravelOrb ? 60 : undefined,
      fallSineAmplitudePx: orbType === "sine-falling" ? 42 : undefined,
      fallSineFrequencyHz: orbType === "sine-falling" ? 0.62 : undefined,
    };
  };

  const pushKeyframe = (timeMs: number, events: TimelineEvent[]) => {
    if (events.length === 0 || timeMs > baseTimeline.durationMs - 450) {
      return;
    }

    keyframeCount += 1;
    keyframes.push({
      id: `kf-${String(keyframeCount).padStart(4, "0")}`,
      timeMs: Math.round(timeMs),
      events,
    });
  };

  const createEvent = (
    _timeIndex: number,
    _slotIndex: number,
    position: { x: number; y: number },
    orbType: OrbType,
    interactionType: OrbInteractionType,
    durationMs?: number,
    radius = 20,
  ): TimelineEvent => {
    eventCount += 1;
    orbCount += 1;
    return {
      id: `ev-${String(eventCount).padStart(4, "0")}`,
      type: "orb.spawn",
      targetId: `orb-${String(orbCount).padStart(4, "0")}`,
      values: buildValues(position, orbType, interactionType, durationMs, radius),
    };
  };

  let timeIndex = 0;

  for (let timeMs = nextGridTime(sections[0].startMs, sections[0].stepMs); timeMs < sections[0].endMs; timeMs += sections[0].stepMs) {
    const sectionBeat = timeIndex;
    const events: TimelineEvent[] = [
      createEvent(timeIndex, 0, getPosition(sectionBeat), "static", "click", undefined, 20),
    ];

    pushKeyframe(timeMs, events);
    timeIndex += 1;
  }

  for (let timeMs = nextGridTime(sections[1].startMs, sections[1].stepMs); timeMs < sections[1].endMs; timeMs += sections[1].stepMs) {
    const sectionBeat = timeIndex;
    const linePositions = getLinePositions(sectionBeat, 72);
    const events: TimelineEvent[] = linePositions.map((position, index) =>
      createEvent(timeIndex, index, position, "static", "swipe", undefined, 19),
    );

    pushKeyframe(timeMs, events);
    timeIndex += 1;
  }

  for (let timeMs = nextGridTime(sections[2].startMs, sections[2].stepMs); timeMs < sections[2].endMs; timeMs += sections[2].stepMs) {
    const sectionPulse = timeIndex;
    const events: TimelineEvent[] = [
      createEvent(
        timeIndex,
        0,
        getPosition(sectionPulse),
        "static",
        sectionPulse % 2 === 0 ? "click" : "swipe",
        undefined,
        18,
      ),
    ];

    pushKeyframe(timeMs, events);
    timeIndex += 1;
  }

  for (let timeMs = nextGridTime(sections[3].startMs, sections[3].stepMs); timeMs < sections[3].endMs; timeMs += sections[3].stepMs) {
    const sectionPulse = timeIndex;
    const linePositions = getLinePositions(sectionPulse, 60);
    const events: TimelineEvent[] = linePositions.map((position, index) =>
      createEvent(timeIndex, index, position, "static", "swipe", undefined, 17),
    );

    pushKeyframe(timeMs, events);
    timeIndex += 1;
  }

  return {
    ...cloneTimeline(baseTimeline),
    durationMs: baseTimeline.durationMs,
    defaults: {
      orb: {
        radius: 22,
        color: "#34d399",
        fadeInMs: 180,
        durationMs: 1450,
        fadeOutMs: 220,
        pulseScale: 1.1,
        pulseDurationMs: 360,
        fragmentCount: 12,
        warningFlashMs: 100,
      },
    },
    keyframes,
  } satisfies TimelineData;
}

function applyClockworkHeartsTapCalibration(level: SavedLevelRecord) {
  if (level.id !== CLOCKWORK_HEARTS_LEVEL_ID) {
    return level;
  }

  return {
    ...level,
    timeline: generateClockworkHeartsTimeline(level.timeline),
  };
}

function saveSavedLevelsToStorage(payload: SavedLevelsPayload) {
  window.localStorage.setItem(EDITOR_LEVEL_STORAGE_KEY, JSON.stringify(payload));
}

function runClockworkHeartsSavedLevelCleanup(payload: SavedLevelsPayload) {
  if (window.localStorage.getItem(CLOCKWORK_HEARTS_SAVED_LEVEL_CLEANUP_KEY) === "done") {
    return payload;
  }

  const filteredLevels = payload.levels.filter(
    (level) => normalizeLevelTitle(level.title) !== "Clockwork Hearts",
  );

  let nextActiveLevelId = payload.activeLevelId;
  if (nextActiveLevelId && !filteredLevels.some((level) => level.id === nextActiveLevelId)) {
    nextActiveLevelId = filteredLevels[0]?.id;
  }

  const nextPayload: SavedLevelsPayload = {
    version: 2,
    activeLevelId: nextActiveLevelId,
    levels: filteredLevels,
  };

  if (filteredLevels.length !== payload.levels.length) {
    saveSavedLevelsToStorage(nextPayload);
  }

  window.localStorage.setItem(CLOCKWORK_HEARTS_SAVED_LEVEL_CLEANUP_KEY, "done");
  return nextPayload;
}

function loadSavedLevelsFromStorage(): SavedLevelsPayload {
  const rawValue = window.localStorage.getItem(EDITOR_LEVEL_STORAGE_KEY);
  if (!rawValue) {
    return {
      version: 2,
      levels: [],
    };
  }

  try {
    const parsed = JSON.parse(rawValue) as SavedLevelsPayload | LegacySavedLevelPayload;

    if (parsed.version === 2 && Array.isArray((parsed as SavedLevelsPayload).levels)) {
      const payload = parsed as SavedLevelsPayload;
      return runClockworkHeartsSavedLevelCleanup({
        version: 2,
        activeLevelId: payload.activeLevelId,
        levels: payload.levels.map((level) => ({
          id: level.id,
          title: normalizeLevelTitle(level.title),
          savedAt: level.savedAt,
          timeline: cloneTimeline(level.timeline),
          audio: cloneLevelAudio(level.audio),
        })),
      });
    }

    if (parsed.version === 1 && (parsed as LegacySavedLevelPayload).timeline) {
      const timeline = cloneTimeline((parsed as LegacySavedLevelPayload).timeline);
      const migratedLevel: SavedLevelRecord = {
        id: `lvl-${Math.random().toString(36).slice(2, 9)}`,
        title: normalizeLevelTitle(timeline.name),
        savedAt: new Date().toISOString(),
        timeline,
      };
      const migratedPayload: SavedLevelsPayload = {
        version: 2,
        activeLevelId: migratedLevel.id,
        levels: [migratedLevel],
      };
      saveSavedLevelsToStorage(migratedPayload);
      return migratedPayload;
    }
  } catch {
    return {
      version: 2,
      levels: [],
    };
  }

  return {
    version: 2,
    levels: [],
  };
}

function getSavedLevels() {
  return loadSavedLevelsFromStorage().levels
    .map((level) => ({
      id: level.id,
      title: level.title,
      savedAt: level.savedAt,
      timeline: cloneTimeline(level.timeline),
      audio: cloneLevelAudio(level.audio),
    }))
    .sort((left, right) => right.savedAt.localeCompare(left.savedAt));
}

function getBundledLevels() {
  return (FLOW_CLICKER_BUNDLED_LEVELS ?? []).map((level) =>
    applyClockworkHeartsTapCalibration({
      id: level.id,
      title: normalizeLevelTitle(level.title),
      savedAt: level.savedAt,
      timeline: cloneTimeline(level.timeline),
      audio: cloneLevelAudio(level.audio),
    }),
  );
}

function getPlayableLevels(): PlayableLevelRecord[] {
  const bundledLevels = getBundledLevels().map((level) => ({
    ...level,
    source: "bundled" as const,
  }));
  const savedLevels = getSavedLevels().map((level) => ({
    ...level,
    source: "saved" as const,
  }));
  return [...bundledLevels, ...savedLevels];
}

function getSavedLevelById(levelId: string) {
  return getSavedLevels().find((level) => level.id === levelId);
}

function getActiveSavedLevel() {
  const payload = loadSavedLevelsFromStorage();
  const activeLevel = payload.activeLevelId
    ? payload.levels.find((level) => level.id === payload.activeLevelId)
    : undefined;

  return activeLevel ?? payload.levels[0];
}

function saveEditorLevelToStorage(timeline: TimelineData, title: string, existingLevelId?: string) {
  const payload = loadSavedLevelsFromStorage();
  const levelId = existingLevelId ?? `lvl-${Math.random().toString(36).slice(2, 9)}`;
  const normalizedTitle = normalizeLevelTitle(title);
  const nextTimeline = cloneTimeline(timeline);
  nextTimeline.name = normalizedTitle;
  const existingRecord = payload.levels.find((level) => level.id === levelId);

  const nextRecord: SavedLevelRecord = {
    id: levelId,
    title: normalizedTitle,
    savedAt: new Date().toISOString(),
    timeline: nextTimeline,
    audio: cloneLevelAudio(existingRecord?.audio),
  };

  const existingIndex = payload.levels.findIndex((level) => level.id === levelId);
  if (existingIndex >= 0) {
    payload.levels[existingIndex] = nextRecord;
  } else {
    payload.levels.push(nextRecord);
  }

  payload.activeLevelId = nextRecord.id;
  saveSavedLevelsToStorage(payload);
  return {
    ...nextRecord,
    timeline: cloneTimeline(nextRecord.timeline),
    audio: cloneLevelAudio(nextRecord.audio),
  };
}

function loadEditorLevelFromStorage() {
  const activeLevel = getActiveSavedLevel();
  return activeLevel ? cloneTimeline(activeLevel.timeline) : undefined;
}

function applyTimelineData(target: TimelineData, source: TimelineData) {
  target.id = source.id;
  target.name = source.name;
  target.durationMs = source.durationMs;
  target.defaults = cloneTimeline(source).defaults;
  target.keyframes = cloneTimeline(source).keyframes;
}

function sortTimelineKeyframes(timeline: TimelineData) {
  timeline.keyframes.sort((left, right) => left.timeMs - right.timeMs);
}

function getOrCreateTimelineKeyframe(timeline: TimelineData, timeMs: number) {
  const existing = timeline.keyframes.find((keyframe) => keyframe.timeMs === timeMs);

  if (existing) {
    return existing;
  }

  const keyframe: TimelineKeyframe = {
    id: `kf-${Math.random().toString(36).slice(2, 9)}`,
    timeMs,
    events: [],
  };

  timeline.keyframes.push(keyframe);
  sortTimelineKeyframes(timeline);
  return keyframe;
}

function getTravelEndpointForOrb(
  orbType: OrbType,
  startX: number,
  startY: number,
  values?: Partial<OrbEventValues>,
) {
  if (orbType !== "falling" && orbType !== "sine-falling") {
    return undefined;
  }

  const normalized = normalizeTopDownTravelEndpoints({
    startX: values?.travelStartX ?? startX,
    startY: values?.travelStartY ?? startY,
    endX: values?.travelEndX ?? startX,
    endY: values?.travelEndY ?? HEIGHT + 64,
  });

  return {
    startX: normalized.startX,
    startY: normalized.startY,
    endX: normalized.endX,
    endY: normalized.endY,
  };
}

function projectOffscreenPoint(side: "left" | "right" | "top" | "bottom", along: number) {
  if (side === "left") {
    return { x: -OFFSCREEN_ORB_MARGIN, y: Phaser.Math.Clamp(along, -OFFSCREEN_ORB_MARGIN, HEIGHT + OFFSCREEN_ORB_MARGIN) };
  }

  if (side === "right") {
    return { x: WIDTH + OFFSCREEN_ORB_MARGIN, y: Phaser.Math.Clamp(along, -OFFSCREEN_ORB_MARGIN, HEIGHT + OFFSCREEN_ORB_MARGIN) };
  }

  if (side === "top") {
    return { x: Phaser.Math.Clamp(along, -OFFSCREEN_ORB_MARGIN, WIDTH + OFFSCREEN_ORB_MARGIN), y: -OFFSCREEN_ORB_MARGIN };
  }

  return { x: Phaser.Math.Clamp(along, -OFFSCREEN_ORB_MARGIN, WIDTH + OFFSCREEN_ORB_MARGIN), y: HEIGHT + OFFSCREEN_ORB_MARGIN };
}

function normalizeTopDownTravelEndpoints(points: {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}) {
  const x = Phaser.Math.Clamp((points.startX + points.endX) / 2, 48, WIDTH - 48);
  const startPoint = projectOffscreenPoint("top", x);
  const endPoint = projectOffscreenPoint("bottom", x);
  return {
    startX: startPoint.x,
    startY: startPoint.y,
    endX: endPoint.x,
    endY: endPoint.y,
  };
}

function createDefaultOffscreenTravelPath(anchorX: number, anchorY: number) {
  return normalizeTopDownTravelEndpoints({
    startX: anchorX,
    startY: anchorY,
    endX: anchorX,
    endY: HEIGHT + OFFSCREEN_ORB_MARGIN,
  });
}

function getScaledFallGravity(rawGravity = DEFAULT_FALL_GRAVITY_PX_PER_SEC2) {
  return rawGravity * FALLING_ACCELERATION_SCALE;
}

function getFallingTravelProgress(elapsedMs: number, durationMs: number, rawGravity = DEFAULT_FALL_GRAVITY_PX_PER_SEC2) {
  const safeDurationMs = Math.max(durationMs, 1);
  const linearProgress = Phaser.Math.Clamp(elapsedMs / safeDurationMs, 0, 1);
  const gravityRatio = getScaledFallGravity(rawGravity) / DEFAULT_FALL_GRAVITY_PX_PER_SEC2;
  const exponent = 1 + 2 * gravityRatio;
  const easedProgress = 1 - Math.pow(1 - linearProgress, exponent);
  return { linearProgress, easedProgress };
}

function getOrbPositionAtTime(options: {
  orbType: OrbType;
  elapsedMs: number;
  durationMs: number;
  x: number;
  y: number;
  values?: Partial<OrbEventValues>;
}) {
  const { orbType, elapsedMs, durationMs, x, y, values } = options;
  if (orbType !== "falling" && orbType !== "sine-falling") {
    return { x, y };
  }

  const path = getTravelEndpointForOrb(orbType, x, y, values);
  if (!path) {
    return { x, y };
  }

  const gravity = values?.fallGravityPxPerSec2 ?? DEFAULT_FALL_GRAVITY_PX_PER_SEC2;
  const { easedProgress } = getFallingTravelProgress(elapsedMs, durationMs, gravity);
  const baseX = Phaser.Math.Linear(path.startX, path.endX, easedProgress);
  const baseY = Phaser.Math.Linear(path.startY, path.endY, easedProgress);

  if (orbType !== "sine-falling") {
    return { x: baseX, y: baseY };
  }

  const amplitude = values?.fallSineAmplitudePx ?? 45;
  const frequencyHz = values?.fallSineFrequencyHz ?? 0.595;
  const totalCycles = Math.max(durationMs, 1) * 0.001 * frequencyHz;
  const waveOffset = Math.sin(easedProgress * Math.PI * 2 * totalCycles) * amplitude;
  const pathVectorX = path.endX - path.startX;
  const pathVectorY = path.endY - path.startY;
  const pathLength = Math.hypot(pathVectorX, pathVectorY);
  const perpendicularX = pathLength > 0 ? -pathVectorY / pathLength : 0;
  const perpendicularY = pathLength > 0 ? pathVectorX / pathLength : -1;

  return {
    x: baseX + perpendicularX * waveOffset,
    y: baseY + perpendicularY * waveOffset,
  };
}

function resolveTimelineOrbs(timeline: TimelineData, timeMs: number): ResolvedTimelineOrb[] {
  const resolvedOrbs: ResolvedTimelineOrb[] = [];
  const keyframes = [...timeline.keyframes].sort((left, right) => left.timeMs - right.timeMs);

  for (const keyframe of keyframes) {
    if (keyframe.timeMs > timeMs) {
      break;
    }

    for (const event of keyframe.events) {
      if (event.type !== "orb.spawn") {
        continue;
      }

      const deleteTimeMs = findDeleteTimeForOrb(timeline, event.targetId, keyframe.timeMs);
      const durationMs =
        deleteTimeMs !== undefined
          ? Math.max(deleteTimeMs - keyframe.timeMs, 0)
          : timeline.defaults.orb.durationMs;

      if (timeMs > keyframe.timeMs + durationMs) {
        continue;
      }

      const orbType = event.values.orbType ?? "static";
      const interactionType = event.values.interactionType ?? "click";
      const baseX = event.values.x ?? WIDTH / 2;
      const baseY = event.values.y ?? HEIGHT / 2;
      const position = getOrbPositionAtTime({
        orbType,
        elapsedMs: timeMs - keyframe.timeMs,
        durationMs,
        x: baseX,
        y: baseY,
        values: event.values,
      });
      const path = getTravelEndpointForOrb(orbType, baseX, baseY, event.values);

      resolvedOrbs.push({
        targetId: event.targetId,
        orbType,
        interactionType,
        seriesGroupId: event.values.seriesGroupId,
        seriesIndex: event.values.seriesIndex,
        spawnTimeMs: keyframe.timeMs,
        deleteTimeMs,
        durationMs,
        x: position.x,
        y: position.y,
        radius: event.values.radius ?? timeline.defaults.orb.radius,
        color: getOrbDisplayColor(event.values.color ?? timeline.defaults.orb.color, interactionType) as string,
        travelStartX: path?.startX,
        travelStartY: path?.startY,
        travelEndX: path?.endX,
        travelEndY: path?.endY,
      });
    }
  }

  return resolvedOrbs;
}

function findDeleteTimeForOrb(timeline: TimelineData, targetId: string, spawnTimeMs: number) {
  const sortedKeyframes = [...timeline.keyframes].sort((left, right) => left.timeMs - right.timeMs);

  for (const keyframe of sortedKeyframes) {
    if (keyframe.timeMs < spawnTimeMs) {
      continue;
    }

    if (
      keyframe.events.some(
        (event) => event.type === "orb.delete" && event.targetId === targetId,
      )
    ) {
      return keyframe.timeMs;
    }
  }

  return undefined;
}

function formatTimelineTime(timeMs: number) {
  const totalSeconds = Math.floor(timeMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((timeMs % 1000) / 10);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(
    centiseconds,
  ).padStart(2, "0")}`;
}

function getOrbDisplayColor(color: string | number, interactionType: OrbInteractionType) {
  if (interactionType === "swipe") {
    return typeof color === "number" ? Phaser.Display.Color.HexStringToColor(COLORS.swipeOrb).color : COLORS.swipeOrb;
  }

  if (interactionType === "no-click") {
    return typeof color === "number" ? Phaser.Display.Color.HexStringToColor(COLORS.noClickOrb).color : COLORS.noClickOrb;
  }

  return color;
}

function ensureFallingTrailTexture(scene: any) {
  if (scene.textures.exists(FALLING_TRAIL_TEXTURE_KEY)) {
    return FALLING_TRAIL_TEXTURE_KEY;
  }

  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
  graphics.fillStyle(0xffffff, 1);
  graphics.fillCircle(4, 4, 4);
  graphics.generateTexture(FALLING_TRAIL_TEXTURE_KEY, 8, 8);
  graphics.destroy();
  return FALLING_TRAIL_TEXTURE_KEY;
}

class SoundController {
  private audioContext?: AudioContext;
  private fragmentComboCount = 0;
  private fragmentComboResetTimer?: number;
  private orbHitComboCount = 0;
  private orbHitComboResetTimer?: number;

  resume() {
    const context = this.getContext();
    if (context.state === "suspended") {
      void context.resume();
    }
  }

  playClick() {
    this.playTone({
      frequency: 520,
      frequencyEnd: 430,
      durationMs: 45,
      volume: 0.035,
      type: "triangle",
    });
  }

  playOrbSpawn() {
    this.playTone({
      frequency: 420,
      frequencyEnd: 660,
      durationMs: 120,
      volume: 0.05,
      type: "sine",
    });
  }

  playOrbDespawn() {
    this.playTone({
      frequency: 310,
      frequencyEnd: 190,
      durationMs: 140,
      volume: 0.045,
      type: "triangle",
    });
  }

  playOrbHit() {
    this.orbHitComboCount = Math.min(this.orbHitComboCount + 1, 8);

    if (this.orbHitComboResetTimer) {
      window.clearTimeout(this.orbHitComboResetTimer);
    }

    this.orbHitComboResetTimer = window.setTimeout(() => {
      this.orbHitComboCount = 0;
      this.orbHitComboResetTimer = undefined;
    }, 2000);

    const semitoneOffset = (this.orbHitComboCount - 1) * 0.85;
    const comboMultiplier = Math.pow(2, semitoneOffset / 12);
    this.playTone({
      frequency: 880 * comboMultiplier,
      frequencyEnd: 520 * comboMultiplier,
      durationMs: 90,
      volume: 0.045,
      type: "square",
    });
  }

  playOrbSlice() {
    const pitchMultiplier = Phaser.Math.FloatBetween(0.96, 1.04);
    this.playTone({
      frequency: 1180 * pitchMultiplier,
      frequencyEnd: 760 * pitchMultiplier,
      durationMs: 65,
      volume: 0.085,
      type: "sawtooth",
    });
  }

  playSwipeSwoosh() {
    this.playTone({
      frequency: 420,
      frequencyEnd: 760,
      durationMs: 120,
      volume: 0.05,
      type: "triangle",
    });
  }

  playNoClickPenalty() {
    this.playTone({
      frequency: 220,
      frequencyEnd: 120,
      durationMs: 150,
      volume: 0.075,
      type: "sawtooth",
    });
  }

  playNoClickExpiry() {
    this.playTone({
      frequency: 480,
      frequencyEnd: 360,
      durationMs: 170,
      volume: 0.04,
      type: "sine",
    });
  }

  playFragmentCollect() {
    this.fragmentComboCount = Math.min(this.fragmentComboCount + 1, 8);

    if (this.fragmentComboResetTimer) {
      window.clearTimeout(this.fragmentComboResetTimer);
    }

    this.fragmentComboResetTimer = window.setTimeout(() => {
      this.fragmentComboCount = 0;
      this.fragmentComboResetTimer = undefined;
    }, 220);

    const semitoneOffset = this.fragmentComboCount - 1;
    const comboMultiplier = Math.pow(2, semitoneOffset / 12);
    const startFrequency = 660 * comboMultiplier * Phaser.Math.FloatBetween(0.985, 1.015);
    const endFrequency = startFrequency * Phaser.Math.FloatBetween(1.1, 1.18);

    this.playTone({
      frequency: startFrequency,
      frequencyEnd: endFrequency,
      durationMs: 70,
      volume: 0.034,
      type: "square",
    });
  }

  private getContext() {
    if (!this.audioContext) {
      const AudioContextCtor = window.AudioContext || (window as any).webkitAudioContext;
      this.audioContext = new AudioContextCtor();
    }

    return this.audioContext;
  }

  private playTone(options: {
    frequency: number;
    frequencyEnd: number;
    durationMs: number;
    volume: number;
    type: OscillatorType;
  }) {
    const context = this.getContext();
    if (context.state !== "running") {
      return;
    }

    const now = context.currentTime;
    const durationSeconds = options.durationMs / 1000;
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = options.type;
    oscillator.frequency.setValueAtTime(options.frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(options.frequencyEnd, 0.001),
      now + durationSeconds,
    );

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(options.volume, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.start(now);
    oscillator.stop(now + durationSeconds);
  }
}

class FragmentShard {
  private readonly scene: GameScene;
  private readonly circle: any;
  private readonly radius: number;
  private readonly burstDurationMs: number;
  private readonly homingDelayMs: number;
  private readonly burstDrag: number;
  private velocityX = 0;
  private velocityY = 0;
  private speed = 36;
  private elapsedMs = 0;
  private isResolved = false;
  private isHoming = false;

  constructor(scene: GameScene, options: {
    x: number;
    y: number;
    radius: number;
    color: number;
    burstVelocityX: number;
    burstVelocityY: number;
    burstDurationMs: number;
    homingDelayMs: number;
  }) {
    this.scene = scene;
    this.radius = options.radius;
    this.burstDurationMs = options.burstDurationMs;
    this.homingDelayMs = options.homingDelayMs;
    this.burstDrag = 0.985;
    this.velocityX = options.burstVelocityX;
    this.velocityY = options.burstVelocityY;
    this.circle = scene.add.circle(options.x, options.y, options.radius, options.color, 0.95);
    this.circle.setDepth(30);
  }

  update(deltaMs: number) {
    if (this.isResolved) {
      return;
    }

    this.elapsedMs += deltaMs;

    if (!this.isHoming && this.elapsedMs >= this.burstDurationMs + this.homingDelayMs) {
      this.isHoming = true;
      this.speed = Math.max(
        Phaser.Math.Distance.Between(0, 0, this.velocityX, this.velocityY),
        48,
      );
    }

    if (this.isHoming) {
      const cursor = this.scene.getCursorPosition();
      const distanceToCursor = Phaser.Math.Distance.Between(
        this.circle.x,
        this.circle.y,
        cursor.x,
        cursor.y,
      );

      if (distanceToCursor <= PLAYER_CURSOR_RADIUS + this.radius) {
        this.collect();
        return;
      }

      const acceleration = 980;
      const maxSpeed = 720;
      this.speed = Math.min(this.speed + acceleration * (deltaMs / 1000), maxSpeed);

      const angle = Phaser.Math.Angle.Between(this.circle.x, this.circle.y, cursor.x, cursor.y);
      this.velocityX = Math.cos(angle) * this.speed;
      this.velocityY = Math.sin(angle) * this.speed;
    } else {
      const dragMultiplier = Math.pow(this.burstDrag, deltaMs / 16.6667);
      this.velocityX *= dragMultiplier;
      this.velocityY *= dragMultiplier;
    }

    this.circle.x += this.velocityX * (deltaMs / 1000);
    this.circle.y += this.velocityY * (deltaMs / 1000);
  }

  private collect() {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.scene.onFragmentCollected(this);
    this.scene.playFragmentCollectSound();
    this.circle.destroy();
  }

  destroy() {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.circle.destroy();
  }
}

class CutHalf {
  private readonly scene: GameScene;
  private readonly graphics: any;
  private readonly radius: number;
  private readonly color: number;
  private readonly splitDirection: number;
  private readonly cutAngle: number;
  private readonly fragmentCount: number;
  private velocityX: number;
  private velocityY: number;
  private angularVelocity: number;
  private elapsedMs = 0;
  private isResolved = false;
  private flashAmount = 1;

  constructor(scene: GameScene, options: {
    x: number;
    y: number;
    radius: number;
    color: number;
    splitDirection: number;
    cutAngle: number;
    fragmentCount: number;
  }) {
    this.scene = scene;
    this.radius = options.radius;
    this.color = options.color;
    this.splitDirection = options.splitDirection;
    this.cutAngle = options.cutAngle;
    this.fragmentCount = options.fragmentCount;
    this.velocityX = Math.cos(options.cutAngle + Math.PI / 2) * 110 * this.splitDirection;
    this.velocityY = Math.sin(options.cutAngle + Math.PI / 2) * 110 * this.splitDirection - 40;
    this.angularVelocity = this.splitDirection * 3.2;
    this.graphics = scene.add.graphics({ x: options.x, y: options.y });
    this.graphics.setDepth(22);
    this.graphics.rotation = options.cutAngle - Math.PI / 2;
    this.graphics.x += Math.cos(options.cutAngle + Math.PI / 2) * 10 * this.splitDirection;
    this.graphics.y += Math.sin(options.cutAngle + Math.PI / 2) * 10 * this.splitDirection;
    this.redraw();
    scene.tweens.addCounter({
      from: 1,
      to: 0,
      duration: 90,
      ease: "Quad.easeOut",
      onUpdate: (tween: any) => {
        this.flashAmount = tween.getValue();
        this.redraw();
      },
    });
  }

  update(deltaMs: number) {
    if (this.isResolved) {
      return;
    }

    this.elapsedMs += deltaMs;
    const deltaSeconds = Math.max(deltaMs / 1000, 0);
    const gravity = 980;
    this.velocityY += gravity * deltaSeconds;
    this.graphics.x += this.velocityX * deltaSeconds;
    this.graphics.y += this.velocityY * deltaSeconds;
    this.graphics.rotation += this.angularVelocity * deltaSeconds;
    this.angularVelocity *= Math.pow(0.985, deltaMs / 16.6667);

    if (
      (this.elapsedMs >= CUT_HALF_MIN_LIFETIME_MS && this.velocityY > 0) ||
      this.elapsedMs >= CUT_HALF_MAX_LIFETIME_MS
    ) {
      this.explodeIntoFragments();
    }
  }

  private redraw() {
    const startAngleDeg = this.splitDirection > 0 ? 90 : -90;
    const endAngleDeg = this.splitDirection > 0 ? 270 : 90;
    const baseColor = Phaser.Display.Color.IntegerToColor(this.color);
    const flashColor = Phaser.Display.Color.Interpolate.ColorWithColor(
      baseColor,
      new Phaser.Display.Color(255, 255, 255),
      100,
      this.flashAmount * 100,
    );
    const displayColor = Phaser.Display.Color.GetColor(
      flashColor.r,
      flashColor.g,
      flashColor.b,
    );
    this.graphics.clear();
    this.graphics.fillStyle(displayColor, 0.95);
    this.graphics.lineStyle(3, 0xffffff, 0.45);
    this.graphics.beginPath();
    this.graphics.moveTo(0, 0);
    this.graphics.slice(0, 0, this.radius, Phaser.Math.DegToRad(startAngleDeg), Phaser.Math.DegToRad(endAngleDeg), false);
    this.graphics.closePath();
    this.graphics.fillPath();
    this.graphics.strokePath();
  }

  private explodeIntoFragments() {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.scene.playOrbHitSound();
    this.scene.spawnFragmentsAtPoint(
      this.graphics.x,
      this.graphics.y,
      this.color,
      this.fragmentCount,
    );
    this.graphics.destroy();
    this.scene.onCutHalfResolved(this);
  }
}

class Orb {
  private readonly scene: GameScene;
  private readonly config: OrbConfig;
  private readonly container: any;
  private readonly glow: any;
  private readonly core: any;
  private readonly seriesLabel?: any;
  private readonly flagella?: any;
  private readonly trailEmitter?: any;
  private readonly expiryEvent?: any;
  private readonly driftDirection = new Phaser.Math.Vector2(0, 0);
  private readonly flagellaPhaseOffset = Phaser.Math.FloatBetween(0, Math.PI * 2);
  private readonly travelStart = new Phaser.Math.Vector2(0, 0);
  private readonly travelEnd = new Phaser.Math.Vector2(0, 0);
  private readonly travelDirection = new Phaser.Math.Vector2(0, 1);
  private readonly travelNormal = new Phaser.Math.Vector2(-1, 0);
  private currentTravelSpeed = 0;
  private activeElapsedMs = 0;
  private readonly sineTrailHistory: Array<{ x: number; y: number }> = [];
  private pulseTween?: any;
  private seriesActivationTween?: any;
  private warningTween?: any;
  private expiryFinalizeEvent?: any;
  private despawnTween?: any;
  private isResolved = false;
  private isSeriesActive = true;
  private isInExpiryGrace = false;
  private hasInitializedSeriesState = false;

  constructor(scene: GameScene, config: OrbConfig) {
    this.scene = scene;
    this.config = config;

    this.container = scene.add.container(config.x, config.y);
    this.container.setAlpha(0);
    this.container.setDepth(20);

    if (config.type === "drifting") {
      this.driftDirection
        .set(Phaser.Math.FloatBetween(-1, 1), Phaser.Math.FloatBetween(-1, 1))
        .normalize();

      if (this.driftDirection.lengthSq() === 0) {
        this.driftDirection.set(1, 0);
      }
    }

    if (config.type === "falling" || config.type === "sine-falling") {
      this.travelStart.set(config.travelStartX ?? config.x, config.travelStartY ?? config.y);
      this.travelEnd.set(config.travelEndX ?? config.x, config.travelEndY ?? HEIGHT + 64);
      this.container.setPosition(this.travelStart.x, this.travelStart.y);
      this.currentTravelSpeed = config.fallInitialSpeedPxPerSec ?? 60;

      this.travelDirection
        .set(this.travelEnd.x - this.travelStart.x, this.travelEnd.y - this.travelStart.y)
        .normalize();

      if (this.travelDirection.lengthSq() === 0) {
        this.travelDirection.set(0, 1);
      }

      this.travelNormal.set(-this.travelDirection.y, this.travelDirection.x);
    }

    this.flagella =
      config.type === "drifting"
        ? scene.add.graphics({ x: 0, y: 0 })
        : undefined;
    if (config.type === "falling" || config.type === "sine-falling") {
      const trailTexture = ensureFallingTrailTexture(scene);
      this.trailEmitter = scene.add.particles(0, 0, trailTexture, {
        emitting: true,
        blendMode: "ADD",
        quantity: 1,
        frequency: 28,
        lifespan: 260,
        alpha: { start: 0.38, end: 0 },
        scale: { start: 0.45, end: 0.08 },
        speedY: { min: -80, max: -25 },
        speedX: { min: -10, max: 10 },
      });
      this.trailEmitter.setDepth(19);
      if (config.type === "sine-falling") {
        this.trailEmitter.setPosition(this.container.x, this.container.y);
      } else {
        this.trailEmitter.startFollow(this.container, 0, -config.radius * 0.7, true);
      }
      this.trailEmitter.start();
    }
    this.glow = scene.add.circle(0, 0, config.radius * 1.9, config.color, 0.18);
    this.core = scene.add.circle(0, 0, config.radius, config.color, 0.95);
    this.core.setStrokeStyle(3, 0xffffff, 0.45);
    this.seriesLabel =
      config.seriesIndex !== undefined
        ? scene.add.text(0, 0, String(config.seriesIndex), {
            fontFamily: "Trebuchet MS, Verdana, sans-serif",
            fontSize: `${Math.max(Math.round(config.radius * 1.1), 18)}px`,
            color: "#000000",
            fontStyle: "bold",
          }).setOrigin(0.5)
        : undefined;

    this.drawFlagella(this.activeElapsedMs);
    this.updateFallTrail();
    this.container.add([this.flagella, this.glow, this.core, this.seriesLabel].filter(Boolean));
    this.container.setSize(config.radius * 4, config.radius * 4);
    this.refreshSeriesState(scene.isOrbSeriesActive(config.seriesGroupId, config.seriesIndex));

    scene.tweens.add({
      targets: this.container,
      alpha: 1,
      duration: config.fadeInMs,
      ease: "Quad.easeOut",
    });
    scene.playOrbSpawnSound();

    this.pulseTween = scene.tweens.add({
      targets: [this.glow, this.core],
      scale: config.pulseScale,
      duration: config.pulseDurationMs,
      ease: "Sine.easeInOut",
      yoyo: true,
      repeat: -1,
    });

    if (config.type !== "falling" && config.type !== "sine-falling") {
      this.expiryEvent = scene.time.delayedCall(config.durationMs, () => {
        this.beginExpiryGrace();
      });

      scene.time.delayedCall(Math.max(config.durationMs - 1000, 0), () => {
        this.playWarningFlash();
      });
    }
  }

  private beginExpiryGrace() {
    if (this.isResolved) {
      return;
    }

    this.pulseTween?.stop();
    this.warningTween?.stop();

    if (this.config.type === "falling" || this.config.type === "sine-falling") {
      this.isResolved = true;
      this.scene.onOrbExpired(this);
      this.destroy();
      return;
    }

    this.isInExpiryGrace = true;
    if (this.usesNoClickInteraction() && !this.belongsToSeries()) {
      this.scene.playNoClickOrbDespawnSound();
    } else {
      this.scene.playOrbDespawnSound();
    }
    this.despawnTween?.stop();
    this.despawnTween = this.scene.tweens.add({
      targets: this.container,
      alpha: 0,
      scale: 0.85,
      duration: this.config.fadeOutMs,
      ease: "Quad.easeIn",
      onComplete: () => {
        this.destroy();
      },
    });

    this.expiryFinalizeEvent?.remove(false);
    this.expiryFinalizeEvent = this.scene.time.delayedCall(ORB_EXPIRY_CLICK_GRACE_MS, () => {
      this.finalizeExpiry();
    });
  }

  private finalizeExpiry() {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.isInExpiryGrace = false;
    this.scene.onOrbExpired(this);
  }

  collect() {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.isInExpiryGrace = false;
    this.expiryEvent?.remove(false);
    this.expiryFinalizeEvent?.remove(false);
    this.pulseTween?.stop();
    this.warningTween?.stop();
    this.despawnTween?.stop();

    this.scene.onOrbCollected(this, "click");
    this.spawnFragments();

    this.scene.tweens.add({
      targets: this.container,
      alpha: 0,
      scale: 0.72,
      duration: 90,
      ease: "Quad.easeIn",
      onComplete: () => {
        this.destroy();
      },
    });
  }

  slice(cutAngle: number) {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.isInExpiryGrace = false;
    this.expiryEvent?.remove(false);
    this.expiryFinalizeEvent?.remove(false);
    this.pulseTween?.stop();
    this.warningTween?.stop();
    this.despawnTween?.stop();
    this.scene.onOrbCollected(this, "slice", cutAngle);
    this.spawnCutHalves(cutAngle);

    this.scene.tweens.add({
      targets: this.container,
      alpha: 0,
      scale: 0.82,
      duration: 40,
      ease: "Quad.easeIn",
      onComplete: () => {
        this.destroy();
      },
    });
  }

  update(deltaMs: number) {
    if (this.isResolved) {
      return;
    }

    this.activeElapsedMs += deltaMs;
    const deltaSeconds = Math.max(deltaMs / 1000, 0);

    if (this.config.type === "drifting") {
      const driftSpeed = this.config.driftSpeedPxPerSec ?? 12;
      this.container.x += this.driftDirection.x * driftSpeed * deltaSeconds;
      this.container.y += this.driftDirection.y * driftSpeed * deltaSeconds;
      this.drawFlagella(this.activeElapsedMs);
    }

    if (this.config.type === "falling" || this.config.type === "sine-falling") {
      const rawGravity = this.config.fallGravityPxPerSec2 ?? DEFAULT_FALL_GRAVITY_PX_PER_SEC2;
      const previousElapsedMs = Math.max(this.activeElapsedMs - deltaMs, 0);
      const { linearProgress, easedProgress } = getFallingTravelProgress(
        this.activeElapsedMs,
        this.config.durationMs,
        rawGravity,
      );
      const { easedProgress: previousEasedProgress } = getFallingTravelProgress(
        previousElapsedMs,
        this.config.durationMs,
        rawGravity,
      );
      const baseX = Phaser.Math.Linear(this.travelStart.x, this.travelEnd.x, easedProgress);
      const baseY = Phaser.Math.Linear(this.travelStart.y, this.travelEnd.y, easedProgress);
      const previousBaseX = Phaser.Math.Linear(this.travelStart.x, this.travelEnd.x, previousEasedProgress);
      const previousBaseY = Phaser.Math.Linear(this.travelStart.y, this.travelEnd.y, previousEasedProgress);
      if (deltaSeconds > 0) {
        this.currentTravelSpeed = Phaser.Math.Distance.Between(
          previousBaseX,
          previousBaseY,
          baseX,
          baseY,
        ) / deltaSeconds;
      }
      this.container.setPosition(baseX, baseY);

      if (this.config.type === "sine-falling") {
        const amplitude = this.config.fallSineAmplitudePx ?? 45;
        const frequencyHz = this.config.fallSineFrequencyHz ?? 0.595;
        const totalCycles = Math.max(this.config.durationMs, 1) * 0.001 * frequencyHz;
        const waveOffset = Math.sin(easedProgress * Math.PI * 2 * totalCycles) * amplitude;
        this.container.x += this.travelNormal.x * waveOffset;
        this.container.y += this.travelNormal.y * waveOffset;
      }
      this.updateSineTrailAnchor();
      this.updateFallTrail();

      if (linearProgress >= 1) {
        this.beginExpiryGrace();
        return;
      }
    }

    const elapsed = this.activeElapsedMs;
    const progress =
      this.config.type === "falling" || this.config.type === "sine-falling"
        ? 0
        : Phaser.Math.Clamp(elapsed / this.config.durationMs, 0, 1);
    const baseColor = Phaser.Display.Color.IntegerToColor(this.getCurrentDisplayColor());
    const lerpedColor = Phaser.Display.Color.Interpolate.ColorWithColor(
      baseColor,
      new Phaser.Display.Color(255, 255, 255),
      100,
      progress * 100,
    );
    const currentColor = Phaser.Display.Color.GetColor(
      lerpedColor.r,
      lerpedColor.g,
      lerpedColor.b,
    );

    this.core.setFillStyle(currentColor, 0.95);
    this.glow.setFillStyle(currentColor, 0.18);
  }

  overlapsCursor(cursorX: number, cursorY: number, cursorRadius: number) {
    const distance = Phaser.Math.Distance.Between(
      this.container.x,
      this.container.y,
      cursorX,
      cursorY,
    );

    return distance <= this.config.radius + cursorRadius + CLICK_HITBOX_EXPANSION_PX;
  }

  getPosition() {
    return { x: this.container.x, y: this.container.y };
  }

  getRadius() {
    return this.config.radius;
  }

  usesSwipeInteraction() {
    return (this.config.interactionType ?? "click") === "swipe";
  }

  usesClickInteraction() {
    return (this.config.interactionType ?? "click") === "click";
  }

  usesNoClickInteraction() {
    return (this.config.interactionType ?? "click") === "no-click";
  }

  belongsToSeries() {
    return this.config.seriesGroupId !== undefined && this.config.seriesIndex !== undefined;
  }

  getSeriesGroupId() {
    return this.config.seriesGroupId;
  }

  getSeriesIndex() {
    return this.config.seriesIndex;
  }

  refreshSeriesState(isActive: boolean) {
    const wasSeriesActive = this.isSeriesActive;
    this.isSeriesActive = isActive;
    const displayColor = this.getCurrentDisplayColor();
    this.seriesActivationTween?.stop();
    this.core.setFillStyle(displayColor, 0.95);
    this.glow.setFillStyle(displayColor, 0.18);
    this.seriesLabel?.setColor(isActive ? "#0f172a" : "#7f1d1d");
    this.drawFlagella(this.activeElapsedMs);
    this.updateFallTrail();

    if (this.hasInitializedSeriesState && !wasSeriesActive && isActive) {
      this.playSeriesActivationFeedback();
    }

    this.hasInitializedSeriesState = true;
  }

  canBeInteractedWith() {
    return !this.belongsToSeries() || this.isSeriesActive;
  }

  handleClickAttempt() {
    if (!this.canBeInteractedWith()) {
      if (this.belongsToSeries()) {
        this.scene.playInvalidSeriesClickFeedback();
      }
      return;
    }

    if (this.usesClickInteraction()) {
      this.collect();
      return;
    }

    if (this.usesNoClickInteraction()) {
      this.triggerNoClickPenalty();
    }
  }

  intersectsSwipeSegment(startX: number, startY: number, endX: number, endY: number) {
    if (this.isResolved || !this.usesSwipeInteraction() || !this.canBeInteractedWith()) {
      return false;
    }

    const segmentLength = Phaser.Math.Distance.Between(startX, startY, endX, endY);
    if (segmentLength < Math.max(this.config.radius * 1.1, 12)) {
      return false;
    }

    const segmentX = endX - startX;
    const segmentY = endY - startY;
    const segmentLengthSq = segmentX * segmentX + segmentY * segmentY;
    if (segmentLengthSq === 0) {
      return false;
    }

    const projection = Phaser.Math.Clamp(
      ((this.container.x - startX) * segmentX + (this.container.y - startY) * segmentY) / segmentLengthSq,
      0,
      1,
    );
    const closestX = startX + segmentX * projection;
    const closestY = startY + segmentY * projection;
    const closestDistance = Phaser.Math.Distance.Between(
      closestX,
      closestY,
      this.container.x,
      this.container.y,
    );

    return closestDistance < this.config.radius + SWIPE_HITBOX_EXPANSION_PX;
  }

  private triggerNoClickPenalty() {
    if (this.isResolved) {
      return;
    }

    this.isResolved = true;
    this.isInExpiryGrace = false;
    this.expiryEvent?.remove(false);
    this.expiryFinalizeEvent?.remove(false);
    this.pulseTween?.stop();
    this.warningTween?.stop();
    this.despawnTween?.stop();
    this.scene.onNoClickOrbTriggered(this);
    this.scene.tweens.add({
      targets: this.container,
      alpha: 0,
      scale: 0.9,
      duration: this.config.fadeOutMs,
      ease: "Quad.easeIn",
      onComplete: () => {
        this.destroy();
      },
    });
  }

  private drawFlagella(now: number) {
    if (!this.flagella || this.config.type !== "drifting") {
      return;
    }

    const radius = this.config.radius;
    const baseAngle = this.driftDirection.angle() + Math.PI;
    const perpendicularX = -this.driftDirection.y;
    const perpendicularY = this.driftDirection.x;
    const wiggle = Math.sin(now * 0.004 + this.flagellaPhaseOffset);
    const curveStrength = radius * 0.42 * wiggle;
    const baseX = Math.cos(baseAngle) * radius * 0.65;
    const baseY = Math.sin(baseAngle) * radius * 0.65;
    const midX = baseX + Math.cos(baseAngle) * radius * 0.8 + perpendicularX * curveStrength;
    const midY = baseY + Math.sin(baseAngle) * radius * 0.8 + perpendicularY * curveStrength;
    const tipX =
      baseX + Math.cos(baseAngle) * radius * 1.5 - perpendicularX * curveStrength * 0.5;
    const tipY =
      baseY + Math.sin(baseAngle) * radius * 1.5 - perpendicularY * curveStrength * 0.5;

    const curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(baseX, baseY),
      new Phaser.Math.Vector2(midX, midY),
      new Phaser.Math.Vector2(tipX, tipY),
    );

    this.flagella.clear();
    this.flagella.lineStyle(3, this.getCurrentDisplayColor(), 0.75);
    this.flagella.strokePoints(curve.getPoints(12));
  }

  private updateFallTrail() {
    if (!this.trailEmitter || (this.config.type !== "falling" && this.config.type !== "sine-falling")) {
      return;
    }

    const speedRatio = Phaser.Math.Clamp(this.currentTravelSpeed / 420, 0, 1.4);
    this.trailEmitter.setParticleTint(this.getCurrentDisplayColor());
    this.trailEmitter.frequency = Phaser.Math.Linear(34, 10, speedRatio / 1.4);
    this.trailEmitter.setParticleLifespan(
      this.config.type === "sine-falling"
        ? Phaser.Math.Linear(420, 900, speedRatio / 1.4)
        : Phaser.Math.Linear(180, 520, speedRatio / 1.4),
    );
    this.trailEmitter.setParticleAlpha({
      start: this.config.type === "sine-falling"
        ? Phaser.Math.Linear(0.18, 0.34, speedRatio / 1.4)
        : Phaser.Math.Linear(0.24, 0.52, speedRatio / 1.4),
      end: 0,
    });
    this.trailEmitter.setParticleScale({
      start: this.config.type === "sine-falling"
        ? Phaser.Math.Linear(0.18, 0.42, speedRatio / 1.4)
        : Phaser.Math.Linear(0.24, 0.62, speedRatio / 1.4),
      end: 0.04,
    });
    const trailSpeed = Phaser.Math.Linear(20, 180, speedRatio / 1.4);
    const spread = 16;
    this.trailEmitter.speedX = {
      min: -this.travelDirection.x * trailSpeed - spread,
      max: -this.travelDirection.x * trailSpeed + spread,
    };
    this.trailEmitter.speedY = {
      min: -this.travelDirection.y * trailSpeed - spread,
      max: -this.travelDirection.y * trailSpeed + spread,
    };
    this.trailEmitter.setEmitZone({
      type: "edge",
      source: new Phaser.Geom.Line(
        this.travelDirection.x * this.config.radius * 0.7 + this.travelNormal.x * this.config.radius * 0.28,
        this.travelDirection.y * this.config.radius * 0.7 + this.travelNormal.y * this.config.radius * 0.28,
        this.travelDirection.x * this.config.radius * 0.7 - this.travelNormal.x * this.config.radius * 0.28,
        this.travelDirection.y * this.config.radius * 0.7 - this.travelNormal.y * this.config.radius * 0.28,
      ),
      quantity: 3,
    });
  }

  private updateSineTrailAnchor() {
    if (!this.trailEmitter || this.config.type !== "sine-falling") {
      return;
    }

    this.sineTrailHistory.push({ x: this.container.x, y: this.container.y });
    if (this.sineTrailHistory.length > 12) {
      this.sineTrailHistory.shift();
    }

    const lagIndex = Math.max(this.sineTrailHistory.length - 5, 0);
    const laggedPoint = this.sineTrailHistory[lagIndex];
    if (!laggedPoint) {
      return;
    }

    this.trailEmitter.setPosition(laggedPoint.x, laggedPoint.y);
  }

  private spawnFragments() {
    this.scene.spawnFragmentsAtPoint(
      this.container.x,
      this.container.y,
      this.getCurrentDisplayColor(),
      this.config.fragmentCount,
    );
  }

  private spawnCutHalves(cutAngle: number) {
    const fragmentCountPerHalf = Math.max(Math.round(this.config.fragmentCount / 2), 4);
    this.scene.addCutHalf(new CutHalf(this.scene, {
      x: this.container.x,
      y: this.container.y,
      radius: this.config.radius,
      color: this.getCurrentDisplayColor(),
      splitDirection: -1,
      cutAngle,
      fragmentCount: fragmentCountPerHalf,
    }));
    this.scene.addCutHalf(new CutHalf(this.scene, {
      x: this.container.x,
      y: this.container.y,
      radius: this.config.radius,
      color: this.getCurrentDisplayColor(),
      splitDirection: 1,
      cutAngle,
      fragmentCount: fragmentCountPerHalf,
    }));
  }

  private spawnFragmentsLegacy() {
    const fragmentColor = Phaser.Display.Color.IntegerToColor(this.config.color);

    for (let i = 0; i < this.config.fragmentCount; i += 1) {
      const angle = (Math.PI * 2 * i) / this.config.fragmentCount;
      const startX = this.container.x + Math.cos(angle) * 8;
      const startY = this.container.y + Math.sin(angle) * 8;
      const burstSpeed = Phaser.Math.Between(180, 300);
      const fragment = new FragmentShard(this.scene, {
        x: startX,
        y: startY,
        radius: Phaser.Math.FloatBetween(3, 6),
        color: Phaser.Display.Color.GetColor(
          Phaser.Math.Clamp(fragmentColor.red + Phaser.Math.Between(-15, 40), 0, 255),
          Phaser.Math.Clamp(fragmentColor.green + Phaser.Math.Between(-15, 40), 0, 255),
          Phaser.Math.Clamp(fragmentColor.blue + Phaser.Math.Between(-15, 40), 0, 255),
        ),
        burstVelocityX: Math.cos(angle) * burstSpeed,
        burstVelocityY: Math.sin(angle) * burstSpeed,
        burstDurationMs: Phaser.Math.Between(120, 190),
        homingDelayMs: Phaser.Math.Between(0, 30),
      });

      this.scene.addFragment(fragment);
    }
  }

  private playWarningFlash() {
    if (this.isResolved) {
      return;
    }

    this.warningTween?.stop();

    this.warningTween = this.scene.tweens.addCounter({
      from: 0,
      to: 100,
      duration: this.config.warningFlashMs,
      ease: "Quad.easeOut",
      yoyo: true,
      onUpdate: (tween: any) => {
        if (this.isResolved) {
          return;
        }

        const baseColor = Phaser.Display.Color.IntegerToColor(this.getCurrentDisplayColor());
        const flashColor = Phaser.Display.Color.Interpolate.ColorWithColor(
          baseColor,
          new Phaser.Display.Color(255, 255, 255),
          100,
          tween.getValue(),
        );
        const currentColor = Phaser.Display.Color.GetColor(
          flashColor.r,
          flashColor.g,
          flashColor.b,
        );

        this.core.setFillStyle(currentColor, 0.95);
        this.glow.setFillStyle(currentColor, 0.22);
      },
    });
  }

  private playSeriesActivationFeedback() {
    this.seriesActivationTween?.stop();
    this.container.setScale(1);

    this.seriesActivationTween = this.scene.tweens.addCounter({
      from: 0,
      to: 100,
      duration: 170,
      ease: "Quad.easeOut",
      yoyo: true,
      onUpdate: (tween: any) => {
        if (this.isResolved) {
          return;
        }

        const displayColor = Phaser.Display.Color.IntegerToColor(this.getCurrentDisplayColor());
        const flashColor = Phaser.Display.Color.Interpolate.ColorWithColor(
          displayColor,
          new Phaser.Display.Color(255, 255, 255),
          100,
          tween.getValue(),
        );
        const currentColor = Phaser.Display.Color.GetColor(
          flashColor.r,
          flashColor.g,
          flashColor.b,
        );
        const progress = tween.getValue() / 100;
        const scale = Phaser.Math.Linear(1, 1.16, Math.sin(progress * Math.PI));

        this.container.setScale(scale);
        this.core.setFillStyle(currentColor, 0.95);
        this.glow.setFillStyle(currentColor, 0.3);
      },
      onComplete: () => {
        this.container.setScale(1);
        const displayColor = this.getCurrentDisplayColor();
        this.core.setFillStyle(displayColor, 0.95);
        this.glow.setFillStyle(displayColor, 0.18);
        this.seriesActivationTween = undefined;
      },
    });
  }

  destroy() {
    this.expiryEvent?.remove(false);
    this.expiryFinalizeEvent?.remove(false);
    this.despawnTween?.stop();
    this.pulseTween?.stop();
    this.seriesActivationTween?.stop();
    this.warningTween?.stop();
    this.trailEmitter?.destroy();
    this.container.destroy(true);
  }

  private getCurrentDisplayColor() {
    if (this.belongsToSeries() && !this.isSeriesActive) {
      return Phaser.Display.Color.HexStringToColor(COLORS.noClickOrb).color;
    }

    return this.config.color;
  }
}

class BaseScene extends Phaser.Scene {
  protected readonly soundController = new SoundController();
  protected playerCursor?: any;
  private playerCursorScaleTween?: any;
  private playerCursorColorTween?: any;
  private playerFillState = { color: COLORS.playerFill };
  private playerCursorOffsetX = 0;
  private playerCursorPressScale = 1;
  private playerCursorWarpStretch = 1;
  private playerCursorWarpSquash = 1;
  private playerCursorWarpAngleDeg = 0;
  private lastCursorTargetX?: number;
  private lastCursorTargetY?: number;

  constructor(sceneKey: string) {
    super(sceneKey);
  }

  createPlayerCursor() {
    this.playerCursor = this.add.circle(0, 0, PLAYER_CURSOR_RADIUS, COLORS.playerFill, 0.25);
    this.playerCursor.setStrokeStyle(2, COLORS.playerStroke, 0.5);
    this.playerCursor.setDepth(1000);

    this.input.on("pointerdown", (pointer: any) => {
      if (!pointer.leftButtonDown() || !this.shouldHandleCursorPress()) {
        return;
      }

      this.soundController.resume();
      this.soundController.playClick();
      this.animateCursorPress(true);
    });

    this.input.on("pointerup", (pointer: any) => {
      if (pointer.button !== 0 || !this.shouldHandleCursorPress()) {
        return;
      }

      this.animateCursorPress(false);
    });
  }

  protected updatePlayerCursor() {
    if (!this.playerCursor) {
      return;
    }

    const pointer = this.input.activePointer;
    this.setCursorPosition(pointer.x, pointer.y);
  }

  getCursorPosition() {
    if (!this.playerCursor) {
      const pointer = this.input.activePointer;
      return { x: pointer.x, y: pointer.y };
    }

    return { x: this.playerCursor.x, y: this.playerCursor.y };
  }

  protected setCursorPosition(x: number, y: number) {
    if (!this.playerCursor) {
      return;
    }

    const previousX = this.lastCursorTargetX ?? x;
    const previousY = this.lastCursorTargetY ?? y;
    const deltaX = x - previousX;
    const deltaY = y - previousY;
    const deltaMs = Math.max(this.game.loop.delta ?? 16.6667, 1);
    const speedPxPerSec = Math.hypot(deltaX, deltaY) / (deltaMs / 1000);
    const speedRatio = Phaser.Math.Clamp(
      speedPxPerSec / PLAYER_CURSOR_WARP_MAX_SPEED_PX_PER_SEC,
      0,
      1,
    );
    const targetStretch = Phaser.Math.Linear(1, PLAYER_CURSOR_WARP_MAX_STRETCH, speedRatio);
    const targetSquash = Phaser.Math.Linear(1, PLAYER_CURSOR_WARP_MIN_SQUASH, speedRatio);
    this.playerCursorWarpStretch = Phaser.Math.Linear(
      this.playerCursorWarpStretch,
      targetStretch,
      PLAYER_CURSOR_WARP_SMOOTHING,
    );
    this.playerCursorWarpSquash = Phaser.Math.Linear(
      this.playerCursorWarpSquash,
      targetSquash,
      PLAYER_CURSOR_WARP_SMOOTHING,
    );

    if (speedPxPerSec > 1) {
      this.playerCursorWarpAngleDeg = Phaser.Math.RadToDeg(Math.atan2(deltaY, deltaX)) + 90;
    }

    this.lastCursorTargetX = x;
    this.lastCursorTargetY = y;
    this.playerCursor.setPosition(x + this.playerCursorOffsetX, y);
    this.applyCursorVisuals();
  }

  protected setCursorVisible(isVisible: boolean) {
    this.playerCursor?.setVisible(isVisible);
  }

  protected shouldHandleCursorPress() {
    return true;
  }

  private animateCursorPress(isPressed: boolean) {
    if (!this.playerCursor) {
      return;
    }

    this.playerCursorScaleTween?.stop();
    this.playerCursorColorTween?.stop();

    this.playerCursorScaleTween = this.tweens.add({
      targets: this,
      playerCursorPressScale: isPressed ? 0.84 : 1,
      duration: 45,
      ease: isPressed ? "Quad.easeOut" : "Quad.easeIn",
      onUpdate: () => {
        this.applyCursorVisuals();
      },
    });

    this.playerCursorColorTween = this.tweens.add({
      targets: this.playerFillState,
      color: isPressed ? COLORS.playerFlash : COLORS.playerFill,
      duration: 20,
      ease: "Linear",
      onUpdate: () => {
        this.playerCursor?.setFillStyle(this.playerFillState.color, 0.25);
      },
    });
  }

  protected playCursorErrorFeedback() {
    if (!this.playerCursor) {
      return;
    }

    this.playerCursorScaleTween?.stop();
    this.playerCursorColorTween?.stop();

    this.tweens.addCounter({
      from: 1,
      to: 0,
      duration: 280,
      ease: "Sine.easeInOut",
      yoyo: true,
      repeat: 2,
      onUpdate: (tween: any) => {
        const flashAmount = tween.getValue();
        const fillColor = Phaser.Display.Color.Interpolate.ColorWithColor(
          new Phaser.Display.Color(56, 189, 248),
          new Phaser.Display.Color(255, 80, 80),
          100,
          flashAmount * 100,
        );
        const strokeColor = Phaser.Display.Color.Interpolate.ColorWithColor(
          new Phaser.Display.Color(125, 211, 252),
          new Phaser.Display.Color(255, 255, 255),
          100,
          flashAmount * 100,
        );
        this.playerFillState.color = Phaser.Display.Color.GetColor(fillColor.r, fillColor.g, fillColor.b);
        this.playerCursor?.setFillStyle(this.playerFillState.color, 0.25);
        this.playerCursor?.setStrokeStyle(
          2,
          Phaser.Display.Color.GetColor(strokeColor.r, strokeColor.g, strokeColor.b),
          0.7,
        );
      },
      onComplete: () => {
        this.playerFillState.color = COLORS.playerFill;
        this.playerCursorOffsetX = 0;
        this.playerCursor?.setFillStyle(COLORS.playerFill, 0.25);
        this.playerCursor?.setStrokeStyle(2, COLORS.playerStroke, 0.5);
        this.applyCursorVisuals();
      },
    });

    this.tweens.add({
      targets: this,
      playerCursorOffsetX: 6,
      duration: 40,
      ease: "Sine.easeInOut",
      yoyo: true,
      repeat: 5,
      onComplete: () => {
        this.playerCursorOffsetX = 0;
        this.applyCursorVisuals();
      },
    });
  }

  private applyCursorVisuals() {
    if (!this.playerCursor) {
      return;
    }

    this.playerCursor.setRotation(Phaser.Math.DegToRad(this.playerCursorWarpAngleDeg));
    this.playerCursor.setScale(
      this.playerCursorPressScale * this.playerCursorWarpSquash,
      this.playerCursorPressScale * this.playerCursorWarpStretch,
    );
  }
}

class MainMenuScene extends BaseScene {
  private startModePanel?: any;
  private startModeBackdrop?: any;
  private levelSelectListContainer?: any;
  private levelSelectBounds = new Phaser.Geom.Rectangle(0, 0, 0, 0);
  private levelSelectContentHeight = 0;
  private levelSelectScrollY = 0;
  private levelSelectScrollbarTrack?: any;
  private levelSelectScrollbarThumb?: any;
  private levelSelectScrollbarLocalX = 0;
  private levelSelectScrollbarLocalTop = 0;

  constructor() {
    super("main-menu");
  }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.black);

    this.add.rectangle(WIDTH / 2, HEIGHT / 2, 360, 280, 0x111111, 0.95);

    this.add
      .text(WIDTH / 2, HEIGHT / 2 - 78, "Flow Clicker", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "40px",
        color: COLORS.text,
      })
      .setOrigin(0.5);

    const startButton = this.add
      .text(WIDTH / 2, HEIGHT / 2 + 25, "Start Game", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "30px",
        color: COLORS.accent,
        backgroundColor: COLORS.black,
        padding: { x: 18, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    const editorButton = this.add
      .text(WIDTH / 2, HEIGHT / 2 + 92, "Level Editor", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "28px",
        color: COLORS.accent,
        backgroundColor: COLORS.black,
        padding: { x: 18, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    const tapTempoButton = this.add
      .text(WIDTH / 2, HEIGHT / 2 + 152, "Tap BPM", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "24px",
        color: COLORS.accent,
        backgroundColor: COLORS.black,
        padding: { x: 16, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startButton.on("pointerover", () => {
      startButton.setColor(COLORS.accentHover);
    });

    startButton.on("pointerout", () => {
      startButton.setColor(COLORS.accent);
    });

    startButton.on("pointerdown", () => {
      const nextVisible = !(this.startModePanel?.visible ?? false);
      this.startModePanel?.setVisible(nextVisible);
      this.startModeBackdrop?.setVisible(nextVisible);
    });

    editorButton.on("pointerover", () => {
      editorButton.setColor(COLORS.accentHover);
    });

    editorButton.on("pointerout", () => {
      editorButton.setColor(COLORS.accent);
    });

    editorButton.on("pointerdown", () => {
      this.scene.start("editor");
    });

    tapTempoButton.on("pointerover", () => {
      tapTempoButton.setColor(COLORS.accentHover);
    });

    tapTempoButton.on("pointerout", () => {
      tapTempoButton.setColor(COLORS.accent);
    });

    tapTempoButton.on("pointerdown", () => {
      this.scene.start("tap-tempo");
    });

    this.startModeBackdrop = this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0x020617, 0.72);
    this.startModeBackdrop.setDepth(19);
    this.startModeBackdrop.setVisible(false);
    this.startModeBackdrop.setInteractive({ useHandCursor: true });
    this.startModeBackdrop.on("pointerdown", () => {
      this.startModePanel?.setVisible(false);
      this.startModeBackdrop?.setVisible(false);
    });

    this.startModePanel = this.createStartModePanel();
    this.startModePanel.setVisible(false);

    this.input.on("wheel", (pointer: any, _targets: any, _deltaX: number, deltaY: number) => {
      if (!this.startModePanel?.visible) {
        return;
      }

      if (!this.levelSelectBounds.contains(pointer.x, pointer.y)) {
        return;
      }

      this.levelSelectScrollY = Phaser.Math.Clamp(
        this.levelSelectScrollY + Math.sign(deltaY) * 34,
        0,
        this.getLevelSelectMaxScroll(),
      );
      this.updateLevelSelectScroll();
    });

    this.createPlayerCursor();
  }

  update() {
    this.updatePlayerCursor();
  }

  private createStartModePanel() {
    const playableLevels = getPlayableLevels();
    const panelWidth = 520;
    const panelHeight = 370;
    const panelX = WIDTH / 2;
    const panelY = HEIGHT / 2 + 16;
    const panelLeft = WIDTH / 2 - panelWidth / 2;
    const panelTop = HEIGHT / 2 - panelHeight / 2 + 16;
    const listPaneWidth = panelWidth - 40;
    const listPaneHeight = 154;
    const listPaneTop = panelTop + 180;
    const listPaneLocalTop = -panelHeight / 2 + 180;
    const buttonHeight = 44;
    const panel = this.add.container(panelX, panelY);
    panel.setDepth(20);

    const background = this.add.rectangle(0, 0, panelWidth, panelHeight, 0x0b1120, 0.98);
    background.setStrokeStyle(1, 0xffffff, 0.14);

    const title = this.add.text(0, -panelHeight / 2 + 30, "Choose a play mode", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "22px",
      color: COLORS.text,
    }).setOrigin(0.5);

    const subtitle = this.add.text(0, -panelHeight / 2 + 58, "Pick a run or browse all built-in and saved levels", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "14px",
      color: "#94a3b8",
    }).setOrigin(0.5);

    const randomButton = this.add.text(0, -panelHeight / 2 + 106, "Random Test World", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "22px",
      color: COLORS.accent,
      backgroundColor: COLORS.black,
      padding: { x: 16, y: 8 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    const levelSelectTitle = this.add.text(-panelWidth / 2 + 20, -panelHeight / 2 + 150, "Level Select", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "16px",
      color: "#cbd5e1",
    }).setOrigin(0, 0.5);

    const levelSelectHint = this.add.text(panelWidth / 2 - 20, -panelHeight / 2 + 150, "Scroll to browse", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "13px",
      color: "#64748b",
    }).setOrigin(1, 0.5);

    const listPane = this.add.rectangle(
      0,
      listPaneLocalTop + listPaneHeight / 2,
      listPaneWidth,
      listPaneHeight,
      0x111827,
      0.56,
    );
    listPane.setStrokeStyle(1, 0xffffff, 0.08);

    const levelListMaskGraphic = this.add.graphics();
    levelListMaskGraphic.fillStyle(0xffffff, 1);
    levelListMaskGraphic.fillRect(panelLeft + 16, listPaneTop, listPaneWidth - 16, listPaneHeight);
    levelListMaskGraphic.setVisible(false);

    this.levelSelectBounds = new Phaser.Geom.Rectangle(panelLeft + 16, listPaneTop, listPaneWidth - 16, listPaneHeight);
    this.levelSelectListContainer = this.add.container(-panelWidth / 2 + 30, listPaneLocalTop + 12);
    this.levelSelectListContainer.setMask(levelListMaskGraphic.createGeometryMask());
    this.levelSelectScrollbarLocalX = panelWidth / 2 - 20;
    this.levelSelectScrollbarLocalTop = listPaneLocalTop + 4;
    this.levelSelectScrollbarTrack = this.add.rectangle(
      this.levelSelectScrollbarLocalX,
      listPaneLocalTop + listPaneHeight / 2,
      6,
      listPaneHeight - 8,
      0xffffff,
      0.12,
    );
    this.levelSelectScrollbarThumb = this.add.rectangle(
      this.levelSelectScrollbarLocalX,
      this.levelSelectScrollbarLocalTop + 14,
      6,
      34,
      COLORS.accentHover,
      0.9,
    );

    randomButton.on("pointerover", () => {
      randomButton.setColor(COLORS.accentHover);
    });
    randomButton.on("pointerout", () => {
      randomButton.setColor(COLORS.accent);
    });
    randomButton.on("pointerdown", () => {
      this.startModePanel?.setVisible(false);
      this.startModeBackdrop?.setVisible(false);
      this.scene.start("game", { mode: "random-test" } satisfies GameSceneData);
    });

    this.levelSelectListContainer.removeAll(true);
    const levelSelectItems: any[] = [];
    if (playableLevels.length === 0) {
      levelSelectItems.push(this.add.text(0, 0, "No playable levels available yet", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "15px",
        color: "#64748b",
      }).setOrigin(0, 0).setData("baseY", 0));
      this.levelSelectContentHeight = listPaneHeight;
    } else {
      let localY = 0;
      playableLevels.forEach((level, index) => {
        const prefix = level.source === "bundled" ? "Built-In" : "Saved";
        const button = this.add.text(0, localY, `${index + 1}. ${level.title}`, {
          fontFamily: "Trebuchet MS, Verdana, sans-serif",
          fontSize: "17px",
          color: COLORS.accent,
          backgroundColor: COLORS.black,
          padding: { x: 14, y: 8 },
        }).setOrigin(0, 0).setInteractive({ useHandCursor: true });
        button.setData("baseY", localY);
        const tag = this.add.text(listPaneWidth - 74, localY + 8, prefix, {
          fontFamily: "Trebuchet MS, Verdana, sans-serif",
          fontSize: "12px",
          color: "#94a3b8",
        }).setOrigin(1, 0);
        tag.setData("baseY", localY + 8);
        button.on("pointerover", () => {
          button.setColor(COLORS.accentHover);
        });
        button.on("pointerout", () => {
          button.setColor(COLORS.accent);
        });
        button.on("pointerdown", () => {
          this.startModePanel?.setVisible(false);
          this.startModeBackdrop?.setVisible(false);
          this.scene.start("game", {
            mode: "editor-level",
            levelId: level.id,
            timeline: cloneTimeline(level.timeline),
            audio: cloneLevelAudio(level.audio),
          } satisfies GameSceneData);
        });
        levelSelectItems.push(button, tag);
        localY += buttonHeight;
      });
      this.levelSelectContentHeight = Math.max(localY + 8, listPaneHeight);
    }

    this.levelSelectListContainer.add(levelSelectItems);
    this.levelSelectScrollY = 0;
    this.updateLevelSelectScroll();

    panel.add([
      background,
      title,
      subtitle,
      randomButton,
      levelSelectTitle,
      levelSelectHint,
      listPane,
      this.levelSelectListContainer,
      this.levelSelectScrollbarTrack,
      this.levelSelectScrollbarThumb,
    ]);
    return panel;
  }

  private getLevelSelectMaxScroll() {
    return Math.max(this.levelSelectContentHeight - this.levelSelectBounds.height, 0);
  }

  private updateLevelSelectScroll() {
    const offset = this.levelSelectScrollY;
    for (const child of this.levelSelectListContainer?.list ?? []) {
      const baseY = child.getData("baseY");
      if (baseY !== undefined) {
        child.y = baseY - offset;
      } else {
        child.setData("baseY", child.y);
      }
    }

    const maxScroll = this.getLevelSelectMaxScroll();
    const trackHeight = this.levelSelectBounds.height - 8;
    const thumbHeight = Phaser.Math.Clamp(
      (this.levelSelectBounds.height / Math.max(this.levelSelectBounds.height + maxScroll, 1)) * trackHeight,
      28,
      trackHeight,
    );
    const thumbTravel = Math.max(trackHeight - thumbHeight, 0);
    const ratio = maxScroll === 0 ? 0 : this.levelSelectScrollY / maxScroll;
    this.levelSelectScrollbarThumb?.setVisible(maxScroll > 0);
    this.levelSelectScrollbarThumb?.setSize(6, thumbHeight);
    this.levelSelectScrollbarThumb?.setPosition(
      this.levelSelectScrollbarLocalX,
      this.levelSelectScrollbarLocalTop + thumbHeight / 2 + thumbTravel * ratio,
    );
  }
}

class LevelEditorScene extends Phaser.Scene {
  private readonly timeline = createEditorTimeline();
  private currentTimeMs = 0;
  private currentSavedLevelId?: string;
  private selectedKeyframeTimeMs?: number;
  private selectedOrbId?: string;
  private draggingOrbId?: string;
  private selectedSpawnType: OrbType = "static";
  private previewScale = 1;
  private previewBounds = new Phaser.Geom.Rectangle(0, 0, 0, 0);
  private timelineBounds = new Phaser.Geom.Rectangle(0, 0, 0, 0);
  private timelineViewStartMs = 0;
  private timelineViewDurationMs = DEFAULT_TIMELINE_DURATION_MS;
  private scrubHandle?: any;
  private timelineGraphics?: any;
  private timelineLabelLayer?: any;
  private timelineScrollbarTrack?: any;
  private timelineScrollbarThumb?: any;
  private timelineZoomInButton?: any;
  private timelineZoomOutButton?: any;
  private isTimelinePanning = false;
  private previewLayer?: any;
  private levelLibraryContainer?: any;
  private levelLibraryBounds = new Phaser.Geom.Rectangle(0, 0, 0, 0);
  private levelLibraryContentHeight = 0;
  private levelLibraryScrollY = 0;
  private levelLibraryScrollbarTrack?: any;
  private levelLibraryScrollbarThumb?: any;
  private spawnMenuAnchor = new Phaser.Math.Vector2(0, 0);
  private statusText?: any;
  private timeText?: any;
  private selectionText?: any;
  private levelTitleText?: any;
  private spawnMenu?: any;
  private spawnMenuLabel?: any;
  private selectionPanel?: any;
  private inspectorContentContainer?: any;
  private inspectorContentText?: any;
  private inspectorContentBounds = new Phaser.Geom.Rectangle(0, 0, 0, 0);
  private inspectorContentScrollY = 0;
  private inspectorContentScrollbarTrack?: any;
  private inspectorContentScrollbarThumb?: any;
  private inspectorActionContainer?: any;
  private inspectorActionBounds = new Phaser.Geom.Rectangle(0, 0, 0, 0);
  private inspectorActionScrollY = 0;
  private deleteOrbButton?: any;
  private isScrubbing = false;

  constructor() {
    super("editor");
  }

  create() {
    this.cameras.main.setBackgroundColor("#050816");
    document.body.classList.remove("game-cursor-hidden");

    const activeLevel = getActiveSavedLevel();
    if (activeLevel) {
      applyTimelineData(this.timeline, activeLevel.timeline);
      this.currentSavedLevelId = activeLevel.id;
    }
    this.timelineViewStartMs = 0;
    this.timelineViewDurationMs = this.timeline.durationMs;

    this.createLayout();
    this.createToolbar();
    this.createTimeline();
    this.refreshLevelLibrary();
    this.refreshPreview();
    this.refreshTimeline();

    this.input.on("pointerup", () => {
      this.isScrubbing = false;
      this.isTimelinePanning = false;
      this.draggingOrbId = undefined;
    });

    this.input.on("pointermove", (pointer: any) => {
      if (!this.draggingOrbId || !pointer.isDown) {
        return;
      }

      const worldPoint = this.previewToWorld(pointer.x, pointer.y);
      if (!worldPoint) {
        return;
      }

      this.updateOrbSpawnPosition(
        this.draggingOrbId,
        Math.round(worldPoint.x),
        Math.round(worldPoint.y),
      );
    });

    this.input.on("wheel", (pointer: any, _gameObjects: any, _deltaX: number, deltaY: number) => {
      if (this.levelLibraryBounds.contains(pointer.x, pointer.y)) {
        this.levelLibraryScrollY = Phaser.Math.Clamp(
          this.levelLibraryScrollY + Math.sign(deltaY) * 18,
          0,
          this.getLevelLibraryMaxScroll(),
        );
        this.updateLevelLibraryScroll();
        return;
      }

      if (this.inspectorContentBounds.contains(pointer.x, pointer.y)) {
        this.inspectorContentScrollY = Phaser.Math.Clamp(
          this.inspectorContentScrollY + Math.sign(deltaY) * 18,
          0,
          this.getInspectorContentMaxScroll(),
        );
        this.updateInspectorScroll();
        return;
      }

      if (this.inspectorActionBounds.contains(pointer.x, pointer.y)) {
        this.inspectorActionScrollY = Phaser.Math.Clamp(
          this.inspectorActionScrollY + Math.sign(deltaY) * 18,
          0,
          this.getInspectorActionMaxScroll(),
        );
        this.updateInspectorScroll();
        return;
      }

      if (this.timelineBounds.contains(pointer.x, pointer.y)) {
        const zoomDirection = deltaY > 0 ? 1 : -1;
        this.adjustTimelineZoom(zoomDirection);
      }
    });

    this.input.keyboard?.on("keydown-ESC", () => {
      this.scene.start("main-menu");
    });
    this.input.keyboard?.on("keydown-A", (event: KeyboardEvent) => {
      this.handleTimelineKeyboardStep("backward", event.shiftKey);
    });
    this.input.keyboard?.on("keydown-D", (event: KeyboardEvent) => {
      this.handleTimelineKeyboardStep("forward", event.shiftKey);
    });
  }

  private createLayout() {
    this.add.rectangle(WIDTH / 2, EDITOR_TOP_BAR_HEIGHT / 2, WIDTH, EDITOR_TOP_BAR_HEIGHT, 0x0b1120, 1);

    const availableWidth = WIDTH - EDITOR_PADDING * 2;
    const availableHeight =
      HEIGHT - EDITOR_TOP_BAR_HEIGHT - EDITOR_TIMELINE_HEIGHT - EDITOR_PADDING * 3;
    this.previewScale = Math.min(availableWidth / WIDTH, availableHeight / HEIGHT) * 0.92;

    const previewWidth = WIDTH * this.previewScale;
    const previewHeight = HEIGHT * this.previewScale;
    const previewX = (WIDTH - previewWidth) / 2;
    const previewY = EDITOR_TOP_BAR_HEIGHT + EDITOR_PADDING;

    this.previewBounds = new Phaser.Geom.Rectangle(previewX, previewY, previewWidth, previewHeight);
    this.timelineBounds = new Phaser.Geom.Rectangle(
      EDITOR_PADDING,
      HEIGHT - EDITOR_TIMELINE_HEIGHT - EDITOR_PADDING,
      WIDTH - EDITOR_PADDING * 2,
      EDITOR_TIMELINE_HEIGHT,
    );

    const previewPanel = this.add.rectangle(
      previewX + previewWidth / 2,
      previewY + previewHeight / 2,
      previewWidth + 6,
      previewHeight + 6,
      0x020617,
      1,
    );
    previewPanel.setStrokeStyle(2, 0xffffff, 0.16);

    this.add.rectangle(
      previewX + previewWidth / 2,
      previewY + previewHeight / 2,
      previewWidth,
      previewHeight,
      0x000000,
      1,
    );

    this.previewLayer = this.add.container(0, 0);

    const leftGutterWidth = previewX - EDITOR_PADDING;
    const leftPanelWidth = Math.min(168, Math.max(leftGutterWidth - 10, 144));
    const leftPanelX = previewX - 8 - leftPanelWidth / 2;
    const leftPanelY = previewY;
    const leftPanelLeft = leftPanelX - leftPanelWidth / 2;
    const leftPanelHeight = previewHeight;
    const leftHeaderHeight = 30;

    const levelLibraryBackground = this.add.rectangle(
      leftPanelX,
      leftPanelY,
      leftPanelWidth,
      leftPanelHeight,
      0x0b1120,
      0.92,
    );
    levelLibraryBackground.setOrigin(0.5, 0);
    levelLibraryBackground.setStrokeStyle(1, 0xffffff, 0.14);

    const levelLibraryTitle = this.add.text(leftPanelLeft + 12, leftPanelY + 12, "Level Library", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: COLORS.text,
    });

    const levelLibraryPane = this.add.rectangle(
      leftPanelX,
      leftPanelY + leftHeaderHeight + (leftPanelHeight - leftHeaderHeight - 12) / 2,
      leftPanelWidth - 12,
      leftPanelHeight - leftHeaderHeight - 12,
      0x111827,
      0.48,
    );
    levelLibraryPane.setStrokeStyle(1, 0xffffff, 0.08);
    const levelLibraryMaskGraphic = this.add.graphics();
    levelLibraryMaskGraphic.fillStyle(0xffffff, 1);
    levelLibraryMaskGraphic.fillRect(
      leftPanelLeft + 6,
      leftPanelY + leftHeaderHeight,
      leftPanelWidth - 12,
      leftPanelHeight - leftHeaderHeight - 12,
    );
    levelLibraryMaskGraphic.setVisible(false);

    this.levelLibraryBounds = new Phaser.Geom.Rectangle(
      leftPanelLeft + 6,
      leftPanelY + leftHeaderHeight,
      leftPanelWidth - 12,
      leftPanelHeight - leftHeaderHeight - 12,
    );
    this.spawnMenuAnchor.set(leftPanelLeft + 10, leftPanelY + leftHeaderHeight + 162);
    this.levelLibraryContainer = this.add.container(0, 0);
    this.levelLibraryContainer.setMask(levelLibraryMaskGraphic.createGeometryMask());
    this.levelLibraryScrollbarTrack = this.add.rectangle(
      this.levelLibraryBounds.right - 4,
      this.levelLibraryBounds.centerY,
      6,
      this.levelLibraryBounds.height - 8,
      0xffffff,
      0.12,
    );
    this.levelLibraryScrollbarThumb = this.add.rectangle(
      this.levelLibraryBounds.right - 4,
      this.levelLibraryBounds.y + 18,
      6,
      36,
      COLORS.accentHover,
      0.9,
    );

    const rightGutterWidth = WIDTH - (previewX + previewWidth) - EDITOR_PADDING;
    const panelWidth = Math.min(156, Math.max(rightGutterWidth - 10, 132));
    const panelX = previewX + previewWidth + 8 + panelWidth / 2;
    const panelY = previewY;
    const panelHeight = previewHeight;
    const panelLeft = panelX - panelWidth / 2;
    const headerHeight = 30;
    const actionPaneHeight = 94;
    const contentGap = 10;
    const contentInset = 12;
    const contentHeight = panelHeight - headerHeight - actionPaneHeight - contentGap * 2;
    const actionTop = panelY + panelHeight - actionPaneHeight;

    const selectionPanelBackground = this.add.rectangle(panelX, panelY, panelWidth, panelHeight, 0x0b1120, 0.92);
    selectionPanelBackground.setOrigin(0.5, 0);
    selectionPanelBackground.setStrokeStyle(1, 0xffffff, 0.14);

    const panelTitle = this.add.text(panelLeft + 12, panelY + 12, "Inspector", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: COLORS.text,
    });

    const contentPane = this.add.rectangle(panelX, panelY + headerHeight + contentHeight / 2, panelWidth - 12, contentHeight, 0x111827, 0.42);
    contentPane.setStrokeStyle(1, 0xffffff, 0.08);
    const contentMaskGraphic = this.add.graphics();
    contentMaskGraphic.fillStyle(0xffffff, 1);
    contentMaskGraphic.fillRect(panelLeft + 6, panelY + headerHeight, panelWidth - 12, contentHeight);
    contentMaskGraphic.setVisible(false);

    this.inspectorContentBounds = new Phaser.Geom.Rectangle(panelLeft + 6, panelY + headerHeight, panelWidth - 12, contentHeight);
    this.inspectorContentContainer = this.add.container(0, 0);
    this.inspectorContentContainer.setMask(contentMaskGraphic.createGeometryMask());
    this.inspectorContentScrollbarTrack = this.add.rectangle(
      this.inspectorContentBounds.right - 4,
      this.inspectorContentBounds.centerY,
      6,
      this.inspectorContentBounds.height - 8,
      0xffffff,
      0.12,
    );
    this.inspectorContentScrollbarThumb = this.add.rectangle(
      this.inspectorContentBounds.right - 4,
      this.inspectorContentBounds.y + 18,
      6,
      36,
      COLORS.accentHover,
      0.9,
    );
    this.inspectorContentText = this.add.text(panelLeft + contentInset, panelY + headerHeight + contentInset, "Select an orb in the preview to inspect it.", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "13px",
      color: "#cbd5e1",
      wordWrap: { width: panelWidth - contentInset * 2 - 6 },
      lineSpacing: 6,
    });
    this.inspectorContentContainer.add(this.inspectorContentText);

    const actionPane = this.add.rectangle(panelX, actionTop + actionPaneHeight / 2, panelWidth - 12, actionPaneHeight - 6, 0x111827, 0.55);
    actionPane.setStrokeStyle(1, 0xffffff, 0.08);
    const actionTitle = this.add.text(panelLeft + 12, actionTop + 10, "Actions", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "14px",
      color: COLORS.text,
    });
    const actionMaskGraphic = this.add.graphics();
    actionMaskGraphic.fillStyle(0xffffff, 1);
    actionMaskGraphic.fillRect(panelLeft + 6, actionTop + 30, panelWidth - 12, actionPaneHeight - 36);
    actionMaskGraphic.setVisible(false);

    this.inspectorActionBounds = new Phaser.Geom.Rectangle(panelLeft + 6, actionTop + 30, panelWidth - 12, actionPaneHeight - 36);
    this.inspectorActionContainer = this.add.container(0, 0);
    this.inspectorActionContainer.setMask(actionMaskGraphic.createGeometryMask());

    this.deleteOrbButton = this.createToolbarButton(
      panelLeft + 12,
      actionTop + 36,
      "Delete Orb",
      () => {
        if (this.selectedOrbId) {
          this.removeOrbFromTimeline(this.selectedOrbId);
        }
      },
      panelWidth - 24,
    );
    this.deleteOrbButton.setVisible(false);
    this.inspectorActionContainer.add(this.deleteOrbButton);

    this.selectionPanel = this.add.container(0, 0, [
      selectionPanelBackground,
      panelTitle,
      contentPane,
      this.inspectorContentContainer,
      actionPane,
      actionTitle,
      this.inspectorActionContainer,
    ]);
    this.selectionPanel.setDepth(9);

    const levelLibraryPanel = this.add.container(0, 0, [
      levelLibraryBackground,
      levelLibraryTitle,
      levelLibraryPane,
      this.levelLibraryContainer,
    ]);
    levelLibraryPanel.setDepth(9);

    const timelinePanel = this.add.rectangle(
      this.timelineBounds.centerX,
      this.timelineBounds.centerY,
      this.timelineBounds.width,
      this.timelineBounds.height,
      0x0b1120,
      0.96,
    );
    timelinePanel.setStrokeStyle(2, 0xffffff, 0.12);

    this.timelineZoomOutButton = this.createToolbarButton(
      this.timelineBounds.right - 106,
      this.timelineBounds.y + 12,
      "Zoom Out",
      () => {
        this.adjustTimelineZoom(1);
      },
      84,
    );
    this.timelineZoomInButton = this.createToolbarButton(
      this.timelineBounds.right - 196,
      this.timelineBounds.y + 12,
      "Zoom In",
      () => {
        this.adjustTimelineZoom(-1);
      },
      78,
    );
    this.timelineScrollbarTrack = this.add.rectangle(
      this.timelineBounds.centerX,
      this.timelineBounds.bottom - 18,
      this.timelineBounds.width - 36,
      8,
      0xffffff,
      0.12,
    );
    this.timelineScrollbarTrack.setInteractive({ useHandCursor: true });
    this.timelineScrollbarTrack.on("pointerdown", (pointer: any) => {
      this.isTimelinePanning = true;
      this.updateTimelinePanFromPointer(pointer.x);
    });
    this.timelineScrollbarThumb = this.add.rectangle(
      this.timelineBounds.x + 40,
      this.timelineBounds.bottom - 18,
      80,
      12,
      COLORS.accentHover,
      0.9,
    );
    this.timelineScrollbarThumb.setInteractive({ useHandCursor: true });
    this.timelineScrollbarThumb.on("pointerdown", (pointer: any) => {
      this.isTimelinePanning = true;
      this.updateTimelinePanFromPointer(pointer.x);
    });
  }

  private createToolbar() {
    const title = this.add.text(EDITOR_PADDING, 14, "Level Editor", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "22px",
      color: COLORS.text,
    });

    this.timeText = this.add.text(152, 18, "00:00.00", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "20px",
      color: COLORS.accentHover,
    });

    this.statusText = this.add.text(EDITOR_PADDING, HEIGHT - EDITOR_TIMELINE_HEIGHT - 48, "", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: "#cbd5e1",
    });

    this.selectionText = this.add.text(260, 20, "Selected: none", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: "#cbd5e1",
    });

    this.levelTitleText = this.add.text(390, 20, this.timeline.name, {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: "#cbd5e1",
    });
    this.levelTitleText.setDepth(10);

    this.spawnMenu = this.createSpawnMenu(this.spawnMenuAnchor.x, this.spawnMenuAnchor.y, this.levelLibraryBounds.width - 20);
    this.spawnMenu.setVisible(false);

    this.createToolbarButton(710, 12, "Back", () => {
      this.scene.start("main-menu");
    }, 70);

    title.setDepth(10);
  }

  private saveLevel() {
    const title = window.prompt("Save level as:", this.timeline.name);
    if (title === null) {
      return;
    }

    const normalizedTitle = normalizeLevelTitle(title);
    this.timeline.name = normalizedTitle;
    const savedLevel = saveEditorLevelToStorage(this.timeline, normalizedTitle, this.currentSavedLevelId);
    this.currentSavedLevelId = savedLevel.id;
    this.statusText?.setText(`Saved level "${savedLevel.title}" with ${this.timeline.keyframes.length} keyframes.`);
    this.refreshLevelLibrary();
    this.refreshPreview();
  }

  private saveAsNewLevel() {
    const title = window.prompt("Save new level as:", this.timeline.name);
    if (title === null) {
      return;
    }

    const normalizedTitle = normalizeLevelTitle(title);
    this.timeline.name = normalizedTitle;
    const savedLevel = saveEditorLevelToStorage(this.timeline, normalizedTitle);
    this.currentSavedLevelId = savedLevel.id;
    this.statusText?.setText(`Saved new level "${savedLevel.title}".`);
    this.refreshLevelLibrary();
    this.refreshPreview();
  }

  private renameCurrentLevel() {
    const title = window.prompt("Rename current level:", this.timeline.name);
    if (title === null) {
      return;
    }

    this.timeline.name = normalizeLevelTitle(title);
    this.levelTitleText?.setText(this.timeline.name);
    this.statusText?.setText(`Renamed current level to "${this.timeline.name}".`);
    this.refreshLevelLibrary();
    this.refreshPreview();
  }

  private deleteSelectedKeyframe() {
    if (this.selectedKeyframeTimeMs === undefined) {
      return;
    }

    this.timeline.keyframes = this.timeline.keyframes.filter(
      (keyframe) => keyframe.timeMs !== this.selectedKeyframeTimeMs,
    );
    this.currentTimeMs = Phaser.Math.Clamp(this.selectedKeyframeTimeMs, 0, this.timeline.durationMs);
    this.selectedKeyframeTimeMs = undefined;
    this.selectedOrbId = undefined;
    this.draggingOrbId = undefined;
    this.statusText?.setText("Deleted selected keyframe.");
    this.refreshLevelLibrary();
    this.refreshTimeline();
    this.refreshPreview();
  }

  private loadLevel(levelId: string) {
    const savedLevel = getSavedLevelById(levelId);
    if (!savedLevel) {
      this.statusText?.setText("That saved level could not be found.");
      return;
    }

    this.currentSavedLevelId = savedLevel.id;
    applyTimelineData(this.timeline, savedLevel.timeline);
    this.currentTimeMs = 0;
    this.timelineViewStartMs = 0;
    this.timelineViewDurationMs = this.timeline.durationMs;
    this.selectedKeyframeTimeMs = undefined;
    this.selectedOrbId = undefined;
    this.draggingOrbId = undefined;
    saveSavedLevelsToStorage({
      ...loadSavedLevelsFromStorage(),
      activeLevelId: savedLevel.id,
    });
    this.statusText?.setText(`Loaded level "${savedLevel.title}".`);
    this.refreshLevelLibrary();
    this.refreshTimeline();
    this.refreshPreview();
  }

  private refreshLevelLibrary() {
    this.levelLibraryContainer?.removeAll(true);

    if (!this.levelLibraryContainer) {
      return;
    }

    let y = this.levelLibraryBounds.y + 10;
    const left = this.levelLibraryBounds.x + 10;
    const width = this.levelLibraryBounds.width - 20;
    const addSectionLabel = (text: string) => {
      const label = this.add.text(left, y, text, {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "13px",
        color: COLORS.text,
      });
      label.setData("baseY", y);
      this.levelLibraryContainer?.add(label);
      y += label.height + 8;
    };

    addSectionLabel("Current Level");
    const currentTitle = this.add.text(left, y, this.timeline.name, {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "13px",
      color: "#cbd5e1",
      wordWrap: { width },
    });
    currentTitle.setData("baseY", y);
    this.levelLibraryContainer.add(currentTitle);
    y += currentTitle.height + 10;

    const addButton = (label: string, onClick: () => void) => {
      const button = this.createToolbarButton(left, y, label, onClick, width);
      button.setData("baseY", y);
      this.levelLibraryContainer?.add(button);
      y += 42;
    };

    addButton("Rename Level", () => {
      this.renameCurrentLevel();
    });
    addButton("Save Level", () => {
      this.saveLevel();
    });
    addButton("Save As New", () => {
      this.saveAsNewLevel();
    });

    addSectionLabel("Keyframe");
    if (this.selectedKeyframeTimeMs !== undefined) {
      const keyframeLabel = this.add.text(left, y, `Selected: ${formatTimelineTime(this.selectedKeyframeTimeMs)}`, {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "13px",
        color: "#cbd5e1",
        wordWrap: { width },
      });
      keyframeLabel.setData("baseY", y);
      this.levelLibraryContainer.add(keyframeLabel);
      y += keyframeLabel.height + 10;

      addButton("Delete Keyframe", () => {
        this.deleteSelectedKeyframe();
      });
    } else {
      const emptyKeyframeState = this.add.text(left, y, "Click near a keyframe to select it.", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "13px",
        color: "#94a3b8",
        wordWrap: { width },
      });
      emptyKeyframeState.setData("baseY", y);
      this.levelLibraryContainer.add(emptyKeyframeState);
      y += emptyKeyframeState.height + 10;
    }

    addSectionLabel("Spawn Orbs");
    addButton("Spawn Orb", () => {
      this.toggleSpawnMenu();
    });

    addSectionLabel("Saved Levels");
    const savedLevels = getSavedLevels();
    if (savedLevels.length === 0) {
      const emptyState = this.add.text(left, y, "No saved levels yet.", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "13px",
        color: "#94a3b8",
        wordWrap: { width },
      });
      emptyState.setData("baseY", y);
      this.levelLibraryContainer.add(emptyState);
      y += emptyState.height + 10;
    } else {
      for (const savedLevel of savedLevels) {
        const label =
          savedLevel.id === this.currentSavedLevelId
            ? `${savedLevel.title} (Loaded)`
            : savedLevel.title;
        addButton(label, () => {
          this.loadLevel(savedLevel.id);
        });
      }
    }

    this.levelTitleText?.setText(this.timeline.name);
    this.levelLibraryContentHeight = Math.max(y - this.levelLibraryBounds.y, 0);
    this.levelLibraryScrollY = Phaser.Math.Clamp(this.levelLibraryScrollY, 0, this.getLevelLibraryMaxScroll());
    this.updateLevelLibraryScroll();
  }

  private getLevelLibraryMaxScroll() {
    return Math.max(this.levelLibraryContentHeight - this.levelLibraryBounds.height + 12, 0);
  }

  private updateLevelLibraryScroll() {
    const offset = this.levelLibraryScrollY;
    for (const child of this.levelLibraryContainer?.list ?? []) {
      if (typeof child.getData === "function" && typeof child.setY === "function") {
        const baseY = child.getData("baseY");
        if (typeof baseY === "number") {
          child.setY(baseY - offset);
        }
      }
    }

    const maxScroll = this.getLevelLibraryMaxScroll();
    const trackHeight = this.levelLibraryBounds.height - 8;
    const thumbHeight = Math.max(
      (this.levelLibraryBounds.height / Math.max(this.levelLibraryBounds.height + maxScroll, 1)) * trackHeight,
      28,
    );
    const thumbTravel = Math.max(trackHeight - thumbHeight, 0);
    const ratio = maxScroll === 0 ? 0 : this.levelLibraryScrollY / maxScroll;
    this.levelLibraryScrollbarThumb?.setVisible(maxScroll > 0);
    this.levelLibraryScrollbarThumb?.setSize(6, thumbHeight);
    this.levelLibraryScrollbarThumb?.setPosition(
      this.levelLibraryBounds.right - 4,
      this.levelLibraryBounds.y + 4 + thumbHeight / 2 + thumbTravel * ratio,
    );
  }

  private createToolbarButton(x: number, y: number, label: string, onClick: () => void, width = 124) {
    const button = this.add.container(x, y);
    button.setDepth(10);

    const background = this.add.rectangle(0, 0, width, 34, 0x111827, 1).setOrigin(0, 0);
    background.setStrokeStyle(1, 0xffffff, 0.14);
    const text = this.add.text(width / 2, 17, label, {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: COLORS.accent,
    }).setOrigin(0.5);

    background.setInteractive({ useHandCursor: true });
    background.on("pointerover", () => {
      background.setFillStyle(0x172036, 1);
      text.setColor(COLORS.accentHover);
    });
    background.on("pointerout", () => {
      background.setFillStyle(0x111827, 1);
      text.setColor(COLORS.accent);
    });
    background.on("pointerdown", () => {
      onClick();
    });

    button.add([background, text]);
    return button;
  }

  private createSpawnMenu(x: number, y: number, width: number) {
    const menu = this.add.container(x, y);
    menu.setDepth(12);

    const options: Array<{ orbType: OrbType; interactionType: OrbInteractionType }> = [
      { orbType: "static", interactionType: "click" },
      { orbType: "drifting", interactionType: "click" },
      { orbType: "falling", interactionType: "click" },
      { orbType: "sine-falling", interactionType: "click" },
      { orbType: "static", interactionType: "no-click" },
      { orbType: "drifting", interactionType: "no-click" },
      { orbType: "falling", interactionType: "no-click" },
      { orbType: "sine-falling", interactionType: "no-click" },
      { orbType: "static", interactionType: "swipe" },
      { orbType: "drifting", interactionType: "swipe" },
      { orbType: "falling", interactionType: "swipe" },
      { orbType: "sine-falling", interactionType: "swipe" },
    ];
    const height = options.length * 34 + 10;
    const background = this.add.rectangle(0, 0, width, height, 0x0b1120, 0.98).setOrigin(0, 0);
    background.setStrokeStyle(1, 0xffffff, 0.14);
    menu.add(background);

    options.forEach(({ orbType, interactionType }, index) => {
      const optionY = 6 + index * 34;
      const button = this.createToolbarButton(6, optionY, this.getSpawnOptionLabel(orbType, interactionType), () => {
        this.addSpawnEventAtCurrentTime(orbType, interactionType);
        this.setSpawnMenuVisible(false);
      }, width - 12);
      menu.add(button);
    });

    return menu;
  }

  private getSpawnOptionLabel(orbType: OrbType, interactionType: OrbInteractionType) {
    const typeLabel = `${orbType[0].toUpperCase()}${orbType.slice(1)}`;
    if (interactionType === "swipe") {
      return `Swipe ${typeLabel}`;
    }

    if (interactionType === "no-click") {
      return `No-Click ${typeLabel}`;
    }

    return typeLabel;
  }

  private toggleSpawnMenu() {
    this.setSpawnMenuVisible(!(this.spawnMenu?.visible ?? false));
  }

  private setSpawnMenuVisible(isVisible: boolean) {
    this.spawnMenu?.setVisible(isVisible);
  }

  private createTimeline() {
    this.timelineGraphics = this.add.graphics();
    this.timelineGraphics.setDepth(5);
    this.timelineLabelLayer = this.add.container(0, 0);
    this.timelineLabelLayer.setDepth(5);

    const interactiveTrack = this.add.rectangle(
      this.timelineBounds.centerX,
      this.timelineBounds.y + 88,
      this.timelineBounds.width - 36,
      42,
      0x111827,
      0.01,
    );
    interactiveTrack.setInteractive({ useHandCursor: true });
    interactiveTrack.on("pointerdown", (pointer: any) => {
      this.setSpawnMenuVisible(false);

      const clickedKeyframeTimeMs = this.findKeyframeNearPointer(pointer.x);
      if (clickedKeyframeTimeMs !== undefined) {
        this.selectedKeyframeTimeMs = clickedKeyframeTimeMs;
        this.currentTimeMs = clickedKeyframeTimeMs;
        this.ensureCurrentTimeVisible();
        this.refreshLevelLibrary();
        this.refreshTimeline();
        this.refreshPreview();
        return;
      }

      this.selectedKeyframeTimeMs = undefined;
      this.isScrubbing = true;
      this.updateScrubTimeFromPointer(pointer.x);
      this.refreshLevelLibrary();
    });
    interactiveTrack.on("pointermove", (pointer: any) => {
      if (this.isTimelinePanning && pointer.isDown) {
        this.updateTimelinePanFromPointer(pointer.x);
        return;
      }

      if (!this.isScrubbing || !pointer.isDown) {
        return;
      }

      this.updateScrubTimeFromPointer(pointer.x);
    });

    this.scrubHandle = this.add.circle(0, this.timelineBounds.y + 88, 8, COLORS.playerStroke, 1);
    this.scrubHandle.setDepth(6);
  }

  private findKeyframeNearPointer(pointerX: number) {
    const visibleKeyframes = this.timeline.keyframes.filter(
      (keyframe) =>
        keyframe.timeMs >= this.timelineViewStartMs &&
        keyframe.timeMs <= this.timelineViewStartMs + this.timelineViewDurationMs,
    );

    let nearestKeyframeTimeMs: number | undefined;
    let nearestDistance = Number.POSITIVE_INFINITY;

    for (const keyframe of visibleKeyframes) {
      const keyframeX = this.timeMsToTimelineX(keyframe.timeMs);
      const distance = Math.abs(pointerX - keyframeX);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestKeyframeTimeMs = keyframe.timeMs;
      }
    }

    return nearestDistance <= 12 ? nearestKeyframeTimeMs : undefined;
  }

  private updateScrubTimeFromPointer(pointerX: number) {
    const trackStartX = this.getTimelineTrackStartX();
    const trackWidth = this.getTimelineTrackWidth();
    const ratio = Phaser.Math.Clamp((pointerX - trackStartX) / trackWidth, 0, 1);
    this.currentTimeMs = Math.round(this.timelineViewStartMs + this.timelineViewDurationMs * ratio);
    this.selectedKeyframeTimeMs = undefined;
    this.ensureCurrentTimeVisible();
    this.refreshTimeline();
    this.refreshPreview();
  }

  private updateTimelinePanFromPointer(pointerX: number) {
    const scrollbarStartX = this.getTimelineTrackStartX();
    const scrollbarWidth = this.getTimelineTrackWidth();
    const ratio = Phaser.Math.Clamp((pointerX - scrollbarStartX) / scrollbarWidth, 0, 1);
    const maxStart = Math.max(this.timeline.durationMs - this.timelineViewDurationMs, 0);
    this.timelineViewStartMs = Math.round(maxStart * ratio);
    this.refreshTimeline();
  }

  private adjustTimelineZoom(direction: number) {
    const currentCenter = this.currentTimeMs;
    const nextDuration = Phaser.Math.Clamp(
      Math.round(this.timelineViewDurationMs * (direction > 0 ? 1.5 : 1 / 1.5)),
      EDITOR_TIMELINE_MIN_VIEW_MS,
      this.timeline.durationMs,
    );

    this.timelineViewDurationMs = nextDuration;
    this.timelineViewStartMs = Phaser.Math.Clamp(
      Math.round(currentCenter - this.timelineViewDurationMs / 2),
      0,
      Math.max(this.timeline.durationMs - this.timelineViewDurationMs, 0),
    );
    this.ensureCurrentTimeVisible();
    this.refreshTimeline();
  }

  private handleTimelineKeyboardStep(direction: "backward" | "forward", jumpKeyframe: boolean) {
    if (jumpKeyframe) {
      const keyframeTimes = [...new Set(this.timeline.keyframes.map((keyframe) => keyframe.timeMs))].sort((a, b) => a - b);
      if (direction === "backward") {
        const previous = [...keyframeTimes].reverse().find((timeMs) => timeMs < this.currentTimeMs);
        this.currentTimeMs = previous ?? 0;
        this.selectedKeyframeTimeMs = previous;
      } else {
        const next = keyframeTimes.find((timeMs) => timeMs > this.currentTimeMs);
        this.currentTimeMs = next ?? this.timeline.durationMs;
        this.selectedKeyframeTimeMs = next;
      }
    } else {
      this.currentTimeMs = Phaser.Math.Clamp(
        this.currentTimeMs + (direction === "backward" ? -1000 : 1000),
        0,
        this.timeline.durationMs,
      );
      this.selectedKeyframeTimeMs = undefined;
    }

    this.ensureCurrentTimeVisible();
    this.refreshLevelLibrary();
    this.refreshTimeline();
    this.refreshPreview();
  }

  private ensureCurrentTimeVisible() {
    if (this.currentTimeMs < this.timelineViewStartMs) {
      this.timelineViewStartMs = this.currentTimeMs;
    } else if (this.currentTimeMs > this.timelineViewStartMs + this.timelineViewDurationMs) {
      this.timelineViewStartMs = this.currentTimeMs - this.timelineViewDurationMs;
    }

    this.timelineViewStartMs = Phaser.Math.Clamp(
      this.timelineViewStartMs,
      0,
      Math.max(this.timeline.durationMs - this.timelineViewDurationMs, 0),
    );
  }

  private getTimelineTrackStartX() {
    return this.timelineBounds.x + 18;
  }

  private getTimelineTrackWidth() {
    return this.timelineBounds.width - 36;
  }

  private timeMsToTimelineX(timeMs: number) {
    const ratio = Phaser.Math.Clamp(
      (timeMs - this.timelineViewStartMs) / this.timelineViewDurationMs,
      0,
      1,
    );
    return this.getTimelineTrackStartX() + this.getTimelineTrackWidth() * ratio;
  }

  private addSpawnEventAtCurrentTime(orbType: OrbType, interactionType: OrbInteractionType) {
    const timeMs = this.currentTimeMs;
    const keyframe = getOrCreateTimelineKeyframe(this.timeline, timeMs);
    const targetId = `orb-${Math.random().toString(36).slice(2, 8)}`;
    const pointer = this.input.activePointer;
    const worldPoint = this.previewToWorld(pointer.x, pointer.y) ?? { x: WIDTH / 2, y: HEIGHT / 2 };
    const anchorX = Math.round(worldPoint.x);
    const anchorY = Math.round(worldPoint.y);
    const isPathOrb = orbType === "falling" || orbType === "sine-falling";
    const defaultPath = isPathOrb
      ? createDefaultOffscreenTravelPath(anchorX, anchorY)
      : undefined;

    keyframe.events.push({
      id: `ev-${Math.random().toString(36).slice(2, 8)}`,
      type: "orb.spawn",
      targetId,
      values: {
        x: defaultPath?.startX ?? anchorX,
        y: defaultPath?.startY ?? anchorY,
        orbType,
        interactionType,
        travelStartX: defaultPath?.startX,
        travelStartY: defaultPath?.startY,
        travelEndX: defaultPath?.endX,
        travelEndY: defaultPath?.endY,
        fallInitialSpeedPxPerSec: isPathOrb ? 60 : undefined,
        fallSineAmplitudePx: orbType === "sine-falling" ? 45 : undefined,
        fallSineFrequencyHz: orbType === "sine-falling" ? 0.595 : undefined,
      },
    });

    this.selectedSpawnType = orbType;
    this.selectedOrbId = targetId;
    this.spawnMenuLabel?.setText(`Type: ${this.getSpawnOptionLabel(orbType, interactionType)}`);
    this.statusText?.setText(`Spawned ${this.getSpawnOptionLabel(orbType, interactionType)} orb ${targetId} at ${formatTimelineTime(timeMs)}`);
    this.refreshTimeline();
    this.refreshPreview();
  }

  private removeOrbFromTimeline(targetId: string) {
    for (const keyframe of this.timeline.keyframes) {
      keyframe.events = keyframe.events.filter((event) => event.targetId !== targetId);
    }

    this.timeline.keyframes = this.timeline.keyframes.filter((keyframe) => keyframe.events.length > 0);
    this.selectedOrbId = undefined;
    this.draggingOrbId = undefined;
    this.statusText?.setText(`Removed ${targetId} from the timeline.`);
    this.refreshTimeline();
    this.refreshPreview();
  }

  private findSpawnEventForOrb(targetId: string) {
    for (const keyframe of this.timeline.keyframes) {
      for (const event of keyframe.events) {
        if (event.type === "orb.spawn" && event.targetId === targetId) {
          return event;
        }
      }
    }

    return undefined;
  }

  private updateOrbSpawnPosition(targetId: string, x: number, y: number) {
    const spawnEvent = this.findSpawnEventForOrb(targetId);
    if (!spawnEvent) {
      return;
    }

    const nextX = Phaser.Math.Clamp(x, 0, WIDTH);
    const nextY = Phaser.Math.Clamp(y, 0, HEIGHT);

    if (spawnEvent.values.x === nextX && spawnEvent.values.y === nextY) {
      return;
    }

    spawnEvent.values.x = nextX;
    spawnEvent.values.y = nextY;
    if (spawnEvent.values.orbType === "falling" || spawnEvent.values.orbType === "sine-falling") {
      const normalizedPath = normalizeTopDownTravelEndpoints({
        startX: nextX,
        startY: nextY,
        endX: nextX,
        endY: HEIGHT + OFFSCREEN_ORB_MARGIN,
      });
      spawnEvent.values.travelStartX = normalizedPath.startX;
      spawnEvent.values.travelStartY = normalizedPath.startY;
      spawnEvent.values.travelEndX = normalizedPath.endX;
      spawnEvent.values.travelEndY = normalizedPath.endY;
      spawnEvent.values.x = normalizedPath.startX;
      spawnEvent.values.y = normalizedPath.startY;
    }
    this.statusText?.setText(`Moved ${targetId} to (${nextX}, ${nextY}).`);
    this.refreshPreview();
  }

  private refreshPreview() {
    this.previewLayer?.removeAll(true);
    const activeOrbs = resolveTimelineOrbs(this.timeline, this.currentTimeMs);
    const selectedOrb = activeOrbs.find((orb) => orb.targetId === this.selectedOrbId);

    if (!selectedOrb) {
      this.selectedOrbId = undefined;
    }

    const previewInput = this.add.rectangle(
      this.previewBounds.centerX,
      this.previewBounds.centerY,
      this.previewBounds.width,
      this.previewBounds.height,
      0xffffff,
      0.001,
    );
    previewInput.setInteractive({ useHandCursor: true });
    previewInput.on("pointerdown", () => {
      this.setSpawnMenuVisible(false);
      this.draggingOrbId = undefined;
      this.selectedOrbId = undefined;
      this.refreshPreview();
    });
    this.previewLayer?.add(previewInput);

    for (const orb of activeOrbs) {
      const point = this.worldToPreview(orb.x, orb.y);
      const displayRadius = orb.radius * this.previewScale;
      const color = Phaser.Display.Color.HexStringToColor(orb.color).color;
      const isSelected = this.selectedOrbId === orb.targetId;

      const glow = this.add.circle(point.x, point.y, displayRadius * 1.9, color, 0.18);
      const core = this.add.circle(point.x, point.y, displayRadius, color, 0.95);
      core.setStrokeStyle(isSelected ? 4 : 2, isSelected ? 0xf8fafc : 0xffffff, isSelected ? 0.95 : 0.45);

      const parts = [glow];
      if (orb.orbType === "drifting") {
        const tail = this.add.graphics();
        tail.lineStyle(2, color, 0.75);
        tail.beginPath();
        tail.moveTo(point.x - displayRadius * 0.2, point.y + displayRadius * 0.2);
        tail.lineTo(point.x - displayRadius * 1.35, point.y + displayRadius * 0.95);
        tail.strokePath();
        parts.push(tail);
      }

      core.setInteractive({ useHandCursor: true });
      core.on("pointerdown", (pointer: any) => {
        this.setSpawnMenuVisible(false);
        this.draggingOrbId = orb.targetId;
        this.selectedOrbId = orb.targetId;
        this.statusText?.setText(
          `${orb.targetId} is a ${orb.interactionType} ${orb.orbType} orb at (${Math.round(orb.x)}, ${Math.round(orb.y)}) active from ${formatTimelineTime(orb.spawnTimeMs)}`,
        );

        const worldPoint = this.previewToWorld(pointer.x, pointer.y);
        if (worldPoint) {
          this.updateOrbSpawnPosition(
            orb.targetId,
            Math.round(worldPoint.x),
            Math.round(worldPoint.y),
          );
          return;
        }

        this.refreshPreview();
      });

      this.previewLayer?.add([...parts, core]);
    }

    this.selectionText?.setText(`Selected: ${this.selectedOrbId ?? "none"}`);
    this.timeText?.setText(formatTimelineTime(this.currentTimeMs));
    this.updateSelectionPanel(activeOrbs.find((orb) => orb.targetId === this.selectedOrbId));
  }

  private updateSelectionPanel(selectedOrb?: ResolvedTimelineOrb) {
    if (!selectedOrb) {
      this.inspectorContentText?.setText(
        "Select an orb in the preview to inspect it.\n\nThis section can scroll independently from the actions below.",
      );
      this.inspectorContentScrollY = 0;
      this.inspectorActionScrollY = 0;
      this.deleteOrbButton?.setVisible(false);
      this.updateInspectorScroll();
      return;
    }

    this.inspectorContentText?.setText(
      [
        "Selected Orb",
        `ID: ${selectedOrb.targetId}`,
        `Interaction: ${selectedOrb.interactionType}`,
        `Type: ${selectedOrb.orbType}`,
        `Spawn: ${formatTimelineTime(selectedOrb.spawnTimeMs)}`,
        `Duration: ${Math.round(selectedOrb.durationMs)}ms`,
        selectedOrb.travelStartX !== undefined && selectedOrb.travelStartY !== undefined
          ? `Start A: (${Math.round(selectedOrb.travelStartX)}, ${Math.round(selectedOrb.travelStartY)})`
          : undefined,
        selectedOrb.travelEndX !== undefined && selectedOrb.travelEndY !== undefined
          ? `End B: (${Math.round(selectedOrb.travelEndX)}, ${Math.round(selectedOrb.travelEndY)})`
          : undefined,
        "",
        "Notes",
        "This pane scrolls, so long-form",
        "orb properties can keep growing",
        "without affecting the actions pane.",
      ].filter(Boolean).join("\n"),
    );
      this.inspectorContentScrollY = 0;
      this.inspectorActionScrollY = 0;
    this.deleteOrbButton?.setVisible(true);
    this.updateInspectorScroll();
  }

  private getInspectorContentMaxScroll() {
    const contentHeight = this.inspectorContentText?.height ?? 0;
    return Math.max(contentHeight + 24 - this.inspectorContentBounds.height, 0);
  }

  private getInspectorActionMaxScroll() {
    let maxBottom = 0;

    for (const child of this.inspectorActionContainer?.list ?? []) {
      const childBottom = (child.y ?? 0) + (child.height ?? 34);
      maxBottom = Math.max(maxBottom, childBottom);
    }

    return Math.max(maxBottom - this.inspectorActionBounds.height, 0);
  }

  private updateInspectorScroll() {
    if (this.inspectorContentText) {
      this.inspectorContentText.y = this.inspectorContentBounds.y + 12 - this.inspectorContentScrollY;
    }

    if (this.deleteOrbButton) {
      this.deleteOrbButton.y = this.inspectorActionBounds.y + 6 - this.inspectorActionScrollY;
    }

    const maxScroll = this.getInspectorContentMaxScroll();
    const trackHeight = this.inspectorContentBounds.height - 8;
    const thumbHeight = Math.max(
      (this.inspectorContentBounds.height / Math.max(this.inspectorContentBounds.height + maxScroll, 1)) * trackHeight,
      28,
    );
    const thumbTravel = Math.max(trackHeight - thumbHeight, 0);
    const ratio = maxScroll === 0 ? 0 : this.inspectorContentScrollY / maxScroll;
    this.inspectorContentScrollbarThumb?.setVisible(maxScroll > 0);
    this.inspectorContentScrollbarThumb?.setSize(6, thumbHeight);
    this.inspectorContentScrollbarThumb?.setPosition(
      this.inspectorContentBounds.right - 4,
      this.inspectorContentBounds.y + 4 + thumbHeight / 2 + thumbTravel * ratio,
    );
  }

  private refreshTimeline() {
    const graphics = this.timelineGraphics;
    if (!graphics) {
      return;
    }

    graphics.clear();
    this.timelineLabelLayer?.removeAll(true);

    const trackStartX = this.getTimelineTrackStartX();
    const trackEndX = this.timelineBounds.right - 18;
    const trackY = this.timelineBounds.y + 88;
    const trackWidth = trackEndX - trackStartX;
    const visibleStartMs = this.timelineViewStartMs;
    const visibleEndMs = this.timelineViewStartMs + this.timelineViewDurationMs;

    graphics.fillStyle(0x172036, 1);
    graphics.fillRoundedRect(trackStartX, trackY - 6, trackWidth, 12, 6);

    const tickCount = 10;
    for (let index = 0; index <= tickCount; index += 1) {
      const ratio = index / tickCount;
      const x = trackStartX + trackWidth * ratio;
      const labelTime = Math.round(visibleStartMs + this.timelineViewDurationMs * ratio);

      graphics.lineStyle(1, 0xffffff, 0.15);
      graphics.lineBetween(x, this.timelineBounds.y + 28, x, this.timelineBounds.y + 112);

      const label = this.add.text(x, this.timelineBounds.y + 12, formatTimelineTime(labelTime), {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "12px",
        color: "#94a3b8",
      }).setOrigin(0.5, 0);
      this.timelineLabelLayer?.add(label);
    }

    for (const keyframe of this.timeline.keyframes) {
      if (keyframe.timeMs < visibleStartMs || keyframe.timeMs > visibleEndMs) {
        continue;
      }

      const ratio = (keyframe.timeMs - visibleStartMs) / this.timelineViewDurationMs;
      const x = trackStartX + trackWidth * ratio;
      const isSelected = keyframe.timeMs === this.selectedKeyframeTimeMs;
      graphics.fillStyle(isSelected ? 0xf8fafc : 0x38bdf8, 1);
      graphics.fillTriangle(x, trackY - 18, x - 6, trackY - 6, x + 6, trackY - 6);
      graphics.fillStyle(isSelected ? 0xf59e0b : 0xf59e0b, 1);
      graphics.fillCircle(x, trackY, isSelected ? 6 : 4);
    }

    const scrubRatio = Phaser.Math.Clamp(
      (this.currentTimeMs - visibleStartMs) / this.timelineViewDurationMs,
      0,
      1,
    );
    const scrubX = trackStartX + trackWidth * scrubRatio;
    this.scrubHandle?.setPosition(scrubX, trackY);

    const scrollbarWidth = this.getTimelineTrackWidth();
    const scrollbarStartX = this.getTimelineTrackStartX();
    const thumbWidth = Math.max(
      (this.timelineViewDurationMs / this.timeline.durationMs) * scrollbarWidth,
      36,
    );
    const maxStart = Math.max(this.timeline.durationMs - this.timelineViewDurationMs, 0);
    const thumbRatio = maxStart === 0 ? 0 : this.timelineViewStartMs / maxStart;
    const thumbTravel = Math.max(scrollbarWidth - thumbWidth, 0);
    this.timelineScrollbarThumb?.setSize(thumbWidth, 12);
    this.timelineScrollbarThumb?.setPosition(
      scrollbarStartX - scrollbarWidth / 2 + thumbWidth / 2 + thumbTravel * thumbRatio + scrollbarWidth / 2,
      this.timelineBounds.bottom - 18,
    );
  }

  private worldToPreview(x: number, y: number) {
    return {
      x: this.previewBounds.x + x * this.previewScale,
      y: this.previewBounds.y + y * this.previewScale,
    };
  }

  private previewToWorld(x: number, y: number) {
    if (!this.previewBounds.contains(x, y)) {
      return undefined;
    }

    return {
      x: Phaser.Math.Clamp((x - this.previewBounds.x) / this.previewScale, 0, WIDTH),
      y: Phaser.Math.Clamp((y - this.previewBounds.y) / this.previewScale, 0, HEIGHT),
    };
  }
}

class SpawnPreviewDiamond {
  private readonly scene: GameScene;
  private readonly container: any;
  private readonly graphics: any;
  private pulseTween?: any;

  constructor(scene: GameScene, options: { x: number; y: number; color: number }) {
    this.scene = scene;
    this.container = scene.add.container(options.x, options.y);
    this.container.setDepth(14);
    this.container.setAlpha(0.78);
    this.graphics = scene.add.graphics({ x: 0, y: 0 });
    this.redraw(options.color);
    this.container.add(this.graphics);
    this.pulseTween = scene.tweens.add({
      targets: this.container,
      scale: 1.14,
      alpha: 1,
      duration: 380,
      ease: "Sine.easeInOut",
      yoyo: true,
      repeat: -1,
    });
  }

  private redraw(color: number) {
    this.graphics.clear();
    this.graphics.fillStyle(color, 0.26);
    this.graphics.lineStyle(2, 0xffffff, 0.6);
    this.graphics.beginPath();
    this.graphics.moveTo(0, -14);
    this.graphics.lineTo(14, 0);
    this.graphics.lineTo(0, 14);
    this.graphics.lineTo(-14, 0);
    this.graphics.closePath();
    this.graphics.fillPath();
    this.graphics.strokePath();

    this.graphics.fillStyle(0xffffff, 0.75);
    this.graphics.beginPath();
    this.graphics.moveTo(0, -5);
    this.graphics.lineTo(5, 0);
    this.graphics.lineTo(0, 5);
    this.graphics.lineTo(-5, 0);
    this.graphics.closePath();
    this.graphics.fillPath();
  }

  destroy() {
    this.pulseTween?.stop();
    this.container.destroy(true);
  }
}

class GameScene extends BaseScene {
  private activeOrbs: Orb[] = [];
  private activeFragments: FragmentShard[] = [];
  private activeCutHalves: CutHalf[] = [];
  private seriesLinkGraphics?: any;
  private hitstopTimer?: number;
  private pendingOrbSpawn?: any;
  private scheduledLevelEvents: any[] = [];
  private pendingLevelPreviewSpawns: Array<{
    targetId: string;
    spawnTimeMs: number;
    x: number;
    y: number;
    interactionType: OrbInteractionType;
  }> = [];
  private activeSpawnPreviewDiamonds: SpawnPreviewDiamond[] = [];
  private isPaused = false;
  private awaitingAlignment = false;
  private countdownIntervalId?: number;
  private pauseOverlay?: any;
  private resumeHintOverlay?: any;
  private pausePanelSubtitle?: any;
  private pausePanelNote?: any;
  private pauseSubtitle?: any;
  private pauseNote?: any;
  private resumeCountdownText?: any;
  private countdownText?: any;
  private saveAndQuitButton?: any;
  private victoryOverlay?: any;
  private victoryCountdownText?: any;
  private cameraKickTween?: any;
  private readonly virtualCursor = { x: WIDTH / 2, y: HEIGHT / 2 };
  private swipeTrailGraphics?: any;
  private swipePoints: Array<{ x: number; y: number }> = [];
  private isPointerHeld = false;
  private swipePointAccumulatorMs = 0;
  private swipeHeldElapsedMs = 0;
  private isSwipeTrailVisible = false;
  private randomInteractionModeIndex = 0;
  private interactionModeText?: any;
  private forcedOrbTypeIndex?: number;
  private orbTypeModeText?: any;
  private seriesModeText?: any;
  private gameSpeedIndex = 3;
  private gameSpeedText?: any;
  private burstCountText?: any;
  private lastSwipeSwooshAtMs = Number.NEGATIVE_INFINITY;
  private swipeTrailFlashAmount = 0;
  private nextRandomSpawnCount = RANDOM_TEST_MIN_SPAWN_COUNT;
  private currentRandomWaveHadMiss = false;
  private cleanWaveStreakAtCurrentBurst = 0;
  private activeRandomSeriesGroupId?: string;
  private nextRandomSeriesIndex = 1;
  private randomSeriesEnabled = true;
  private seriesLinkShakeUntilMs = 0;
  private seriesLinkLastHitAtMs = Number.NEGATIVE_INFINITY;
  private mode: GameMode = "random-test";
  private currentLevelId?: string;
  private levelTimeline?: TimelineData;
  private levelAudioConfig?: LevelAudioConfig;
  private levelAudioElement?: HTMLAudioElement;
  private isPreparingLevelPlayback = false;
  private pendingLevelSpawnCount = 0;
  private hasShownLevelComplete = false;
  private levelCompleteTimer?: any;
  private levelCompleteReturnAtMs = 0;
  private clockworkHeartsOffsetMs = CLOCKWORK_HEARTS_DEFAULT_ANCHOR_MS;
  private clockworkHeartsSyncPanel?: any;
  private clockworkHeartsOffsetText?: any;
  private clockworkHeartsSliderTrack?: any;
  private clockworkHeartsSliderFill?: any;
  private clockworkHeartsSliderThumb?: any;
  private isDraggingClockworkHeartsSlider = false;
  private didClockworkHeartsOffsetChange = false;

  constructor() {
    super("game");
  }

  create(data?: GameSceneData) {
    this.mode = data?.mode ?? "random-test";
    this.currentLevelId = data?.levelId;
    this.levelTimeline = data?.timeline ? cloneTimeline(data.timeline) : undefined;
    this.levelAudioConfig = cloneLevelAudio(data?.audio);
    if (data?.gameSpeedIndex !== undefined) {
      this.gameSpeedIndex = Phaser.Math.Clamp(
        data.gameSpeedIndex,
        0,
        GAME_SPEED_OPTIONS.length - 1,
      );
    }
    this.clockworkHeartsOffsetMs = loadClockworkHeartsManualOffsetMs();
    this.cameras.main.setBackgroundColor(COLORS.black);
    this.events.once("shutdown", () => {
      this.stopLevelAudio();
      this.clearSpawnPreviewDiamonds();
    });

    const title = this.mode === "editor-level" ? this.levelTimeline?.name ?? "Editor Level" : "Level 1";
    this.add
      .text(WIDTH / 2, 40, title, {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "20px",
        color: COLORS.text,
      })
      .setOrigin(0.5);

    this.interactionModeText = this.add
      .text(WIDTH - 18, 18, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "14px",
        color: "#cbd5e1",
      })
      .setOrigin(1, 0);
    this.orbTypeModeText = this.add
      .text(WIDTH - 18, 38, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "14px",
        color: "#94a3b8",
      })
      .setOrigin(1, 0);
    this.gameSpeedText = this.add
      .text(WIDTH - 18, 58, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "14px",
        color: "#94a3b8",
      })
      .setOrigin(1, 0);
    this.seriesModeText = this.add
      .text(WIDTH - 18, 78, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "14px",
        color: "#94a3b8",
      })
      .setOrigin(1, 0);
    this.burstCountText = this.add
      .text(WIDTH - 18, 98, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "14px",
        color: "#94a3b8",
      })
      .setOrigin(1, 0);
    this.updateInteractionModeText();
    this.updateOrbTypeModeText();
    this.updateGameSpeedText();
    this.updateSeriesModeText();
    this.updateBurstCountText();
    this.createClockworkHeartsSyncPanel();

    this.createPlayerCursor();
    this.setCursorPosition(this.virtualCursor.x, this.virtualCursor.y);
    this.createPauseOverlay();
    this.createVictoryOverlay();
    this.createSwipeTrailDebug();
    this.createSeriesLinkGraphics();
    this.bindGameplayInput();
    this.showRealCursor(false);

    if (this.mode === "editor-level" && this.levelTimeline) {
      this.startLevelPlayback(this.levelTimeline);
      return;
    }

    this.scheduleTestOrb(1000);
  }

  update(_time: number, delta: number) {
    this.updatePlayerCursor();

    if (this.isPaused) {
      return;
    }

    const scaledDelta = delta * this.getCurrentGameSpeed();
    this.activeOrbs.forEach((orb) => orb.update(scaledDelta));
    this.activeCutHalves.forEach((cutHalf) => cutHalf.update(scaledDelta));
    this.activeFragments.forEach((fragment) => fragment.update(scaledDelta));
    this.redrawSeriesLinks();
    this.updateLevelCompletionState();

    if (this.isPointerHeld) {
      this.swipeHeldElapsedMs += delta;
      if (!this.isSwipeTrailVisible && this.swipeHeldElapsedMs >= SWIPE_TRAIL_DRAW_DELAY_MS) {
        this.isSwipeTrailVisible = true;
        this.redrawSwipeTrail();
      }
      this.swipePointAccumulatorMs += delta;
      while (this.swipePointAccumulatorMs >= SWIPE_POINT_INTERVAL_MS) {
        this.swipePointAccumulatorMs -= SWIPE_POINT_INTERVAL_MS;
        this.appendSwipePoint(this.virtualCursor.x, this.virtualCursor.y);
      }
    }
  }

  spawnOrb(config: OrbConfig) {
    const orb = new Orb(this, config);
    this.activeOrbs.push(orb);
    this.redrawSeriesLinks();
    return orb;
  }

  isOrbSeriesActive(seriesGroupId?: string, seriesIndex?: number) {
    if (seriesGroupId === undefined || seriesIndex === undefined) {
      return true;
    }

    if (this.activeRandomSeriesGroupId !== seriesGroupId) {
      return true;
    }

    return seriesIndex === this.nextRandomSeriesIndex;
  }

  onOrbCollected(orb: Orb, interaction: "click" | "slice", cutAngle?: number) {
    this.activeOrbs = this.activeOrbs.filter((candidate) => candidate !== orb);
    if (orb.belongsToSeries()) {
      this.advanceRandomSeries(orb);
      this.triggerSeriesLinkShake();
    }
    this.redrawSeriesLinks();
    if (interaction === "click") {
      this.playOrbHitSound();
    } else {
      this.playOrbSliceSound();
    }
    this.playHitstop();
    if (interaction === "slice" && cutAngle !== undefined) {
      this.playSliceCameraImpact(cutAngle);
      this.cameras.main.shake(90, 0.0045 * 1.3);
    } else {
      this.cameras.main.shake(90, 0.0045);
    }

    if (this.mode === "random-test") {
      if (this.activeOrbs.length === 0 && !this.pendingOrbSpawn && !this.currentRandomWaveHadMiss) {
        this.cleanWaveStreakAtCurrentBurst += 1;
        if (this.cleanWaveStreakAtCurrentBurst >= RANDOM_TEST_WAVES_PER_BURST_INCREASE) {
          this.nextRandomSpawnCount = Phaser.Math.Clamp(
            this.nextRandomSpawnCount + 1,
            RANDOM_TEST_MIN_SPAWN_COUNT,
            RANDOM_TEST_MAX_SPAWN_COUNT,
          );
          this.cleanWaveStreakAtCurrentBurst = 0;
        }
        this.updateBurstCountText();
      }
      this.ensureOrbRespawn();
    }
  }

  private playSliceCameraImpact(cutAngle: number) {
    const camera = this.cameras.main;
    const kickDistance = 7;
    const kickX = Math.cos(cutAngle) * kickDistance;
    const kickY = Math.sin(cutAngle) * kickDistance;

    this.cameraKickTween?.stop();
    camera.scrollX = 0;
    camera.scrollY = 0;

    this.cameraKickTween = this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 110,
      ease: "Quad.easeOut",
      yoyo: true,
      onUpdate: (tween: any) => {
        const progress = tween.getValue();
        camera.scrollX = kickX * progress;
        camera.scrollY = kickY * progress;
      },
      onComplete: () => {
        camera.scrollX = 0;
        camera.scrollY = 0;
        this.cameraKickTween = undefined;
      },
    });
  }

  private spawnClickRipple() {
    const cursor = this.getCursorPosition();
    const ripple = this.add.circle(cursor.x, cursor.y, PLAYER_CURSOR_RADIUS * 0.7);
    ripple.setDepth(980);
    ripple.setFillStyle(COLORS.playerFill, 0);
    ripple.setStrokeStyle(2, COLORS.playerStroke, 0.9);

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: Math.round(220 * 1.3),
      ease: "Quad.easeOut",
      onUpdate: (tween: any) => {
        const progress = tween.getValue();
        const scale = Phaser.Math.Linear(1, 3, progress);
        const strokeWidth = Phaser.Math.Linear(2, 0.4, progress);
        ripple.setScale(scale);
        ripple.setStrokeStyle(strokeWidth, COLORS.playerStroke, 1 - progress);
      },
      onComplete: () => {
        ripple.destroy();
      },
    });
  }

  onOrbExpired(orb: Orb) {
    this.activeOrbs = this.activeOrbs.filter((candidate) => candidate !== orb);
    if (orb.belongsToSeries()) {
      this.clearRandomSeries();
    }
    this.redrawSeriesLinks();

    if (this.mode === "random-test") {
      if (orb.usesNoClickInteraction()) {
        this.ensureOrbRespawn();
        return;
      }

      this.currentRandomWaveHadMiss = true;
      this.nextRandomSpawnCount = Phaser.Math.Clamp(
        this.nextRandomSpawnCount - 1,
        RANDOM_TEST_MIN_SPAWN_COUNT,
        RANDOM_TEST_MAX_SPAWN_COUNT,
      );
      this.cleanWaveStreakAtCurrentBurst = 0;
      this.updateBurstCountText();
      this.ensureOrbRespawn();
    }
  }

  onNoClickOrbTriggered(orb: Orb) {
    this.activeOrbs = this.activeOrbs.filter((candidate) => candidate !== orb);
    if (orb.belongsToSeries() && orb.getSeriesIndex() === this.nextRandomSeriesIndex) {
      this.clearRandomSeries();
    }
    this.redrawSeriesLinks();
    this.soundController.playNoClickPenalty();
    this.playCursorErrorFeedback();

    if (this.mode === "random-test") {
      this.currentRandomWaveHadMiss = true;
      this.nextRandomSpawnCount = Phaser.Math.Clamp(
        this.nextRandomSpawnCount - 1,
        RANDOM_TEST_MIN_SPAWN_COUNT,
        RANDOM_TEST_MAX_SPAWN_COUNT,
      );
      this.cleanWaveStreakAtCurrentBurst = 0;
      this.updateBurstCountText();
      this.ensureOrbRespawn();
    }
  }

  playInvalidSeriesClickFeedback() {
    this.soundController.playNoClickPenalty();
    this.playCursorErrorFeedback();
  }

  addFragment(fragment: FragmentShard) {
    this.activeFragments.push(fragment);
  }

  onFragmentCollected(fragment: FragmentShard) {
    this.activeFragments = this.activeFragments.filter((candidate) => candidate !== fragment);
  }

  addCutHalf(cutHalf: CutHalf) {
    this.activeCutHalves.push(cutHalf);
  }

  onCutHalfResolved(cutHalf: CutHalf) {
    this.activeCutHalves = this.activeCutHalves.filter((candidate) => candidate !== cutHalf);
  }

  private updateLevelCompletionState() {
    if (this.mode !== "editor-level" || this.hasShownLevelComplete) {
      return;
    }

    if (this.isPreparingLevelPlayback) {
      return;
    }

    if (
      this.pendingLevelSpawnCount > 0 ||
      this.activeOrbs.length > 0 ||
      this.activeFragments.length > 0 ||
      this.activeCutHalves.length > 0
    ) {
      return;
    }

    this.showLevelComplete();
  }

  private clearSpawnPreviewDiamonds() {
    this.activeSpawnPreviewDiamonds.forEach((diamond) => diamond.destroy());
    this.activeSpawnPreviewDiamonds = [];
  }

  private refreshUpcomingSpawnPreview() {
    this.clearSpawnPreviewDiamonds();

    if (this.mode !== "editor-level" || this.pendingLevelPreviewSpawns.length === 0) {
      return;
    }

    const nextSpawnTimeMs = Math.min(...this.pendingLevelPreviewSpawns.map((spawn) => spawn.spawnTimeMs));
    const nextSpawns = this.pendingLevelPreviewSpawns.filter((spawn) => spawn.spawnTimeMs === nextSpawnTimeMs);

    this.activeSpawnPreviewDiamonds = nextSpawns.map((spawn) => {
      const color = Phaser.Display.Color.HexStringToColor(
        getOrbDisplayColor("#34d399", spawn.interactionType) as string,
      ).color;
      return new SpawnPreviewDiamond(this, {
        x: spawn.x,
        y: spawn.y,
        color,
      });
    });
  }

  private removePendingLevelPreviewSpawn(targetId: string) {
    const nextPendingSpawns = this.pendingLevelPreviewSpawns.filter((spawn) => spawn.targetId !== targetId);
    if (nextPendingSpawns.length === this.pendingLevelPreviewSpawns.length) {
      return;
    }

    this.pendingLevelPreviewSpawns = nextPendingSpawns;
    this.refreshUpcomingSpawnPreview();
  }

  private advanceRandomSeries(orb: Orb) {
    if (
      !orb.belongsToSeries() ||
      orb.getSeriesGroupId() !== this.activeRandomSeriesGroupId
    ) {
      return;
    }

    const seriesIndex = orb.getSeriesIndex();
    if (seriesIndex === undefined || seriesIndex !== this.nextRandomSeriesIndex) {
      return;
    }

    this.nextRandomSeriesIndex += 1;
    this.refreshSeriesOrbStates();

    const hasRemainingSeriesOrbs = this.activeOrbs.some(
      (candidate) => candidate.getSeriesGroupId() === this.activeRandomSeriesGroupId,
    );
    if (!hasRemainingSeriesOrbs) {
      this.clearRandomSeries();
    }
  }

  private refreshSeriesOrbStates() {
    this.activeOrbs.forEach((orb) => {
      orb.refreshSeriesState(this.isOrbSeriesActive(orb.getSeriesGroupId(), orb.getSeriesIndex()));
    });
    this.redrawSeriesLinks();
  }

  private clearRandomSeries() {
    this.activeRandomSeriesGroupId = undefined;
    this.nextRandomSeriesIndex = 1;
    this.seriesLinkShakeUntilMs = 0;
    this.seriesLinkLastHitAtMs = Number.NEGATIVE_INFINITY;
    this.refreshSeriesOrbStates();
  }

  private createSeriesLinkGraphics() {
    this.seriesLinkGraphics = this.add.graphics();
    this.seriesLinkGraphics.setDepth(12);
  }

  private redrawSeriesLinks() {
    this.seriesLinkGraphics?.clear();
    if (!this.seriesLinkGraphics || !this.activeRandomSeriesGroupId) {
      return;
    }

    const seriesOrbs = [...this.activeOrbs]
      .filter((orb) => orb.getSeriesGroupId() === this.activeRandomSeriesGroupId)
      .sort((left, right) => (left.getSeriesIndex() ?? 0) - (right.getSeriesIndex() ?? 0));

    if (seriesOrbs.length < 2) {
      return;
    }

    for (let index = 0; index < seriesOrbs.length - 1; index += 1) {
      const startOrb = seriesOrbs[index];
      const endOrb = seriesOrbs[index + 1];
      const startIndex = startOrb.getSeriesIndex();
      if (startIndex === undefined) {
        continue;
      }

      const hopsFromActive = Math.max(startIndex - this.nextRandomSeriesIndex, 0);
      const alphaMultiplier =
        SERIES_LINK_HOP_ALPHA_MULTIPLIERS[
          Math.min(hopsFromActive, SERIES_LINK_HOP_ALPHA_MULTIPLIERS.length - 1)
        ];
      const widthMultiplier =
        SERIES_LINK_HOP_WIDTH_MULTIPLIERS[
          Math.min(hopsFromActive, SERIES_LINK_HOP_WIDTH_MULTIPLIERS.length - 1)
        ];
      const alpha = SERIES_LINK_BASE_ALPHA * alphaMultiplier;
      const width = SERIES_LINK_BASE_WIDTH_PX * widthMultiplier;
      const start = startOrb.getPosition();
      const end = endOrb.getPosition();
      const midpoint = this.getSeriesLinkMidpoint(start, end, index);
      const curve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(start.x, start.y),
        new Phaser.Math.Vector2(midpoint.x, midpoint.y),
        new Phaser.Math.Vector2(end.x, end.y),
      );
      this.seriesLinkGraphics.lineStyle(width, 0xffffff, alpha);
      this.seriesLinkGraphics.strokePoints(curve.getPoints(14));
    }
  }

  private getSeriesLinkMidpoint(
    start: { x: number; y: number },
    end: { x: number; y: number },
    linkIndex: number,
  ) {
    const midX = (start.x + end.x) * 0.5;
    const midY = (start.y + end.y) * 0.5;
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    const length = Math.hypot(deltaX, deltaY);
    if (length === 0) {
      return { x: midX, y: midY };
    }

    const normalX = -deltaY / length;
    const normalY = deltaX / length;
    const now = this.time.now;
    const jigglePhase = now * 0.012 + linkIndex * 0.9;
    const baseOffset = Math.sin(jigglePhase) * SERIES_LINK_JIGGLE_AMPLITUDE_PX;
    const hitOffset = this.getSeriesLinkHitShakeOffset(now, linkIndex);
    const offset = baseOffset + hitOffset;
    return {
      x: midX + normalX * offset,
      y: midY + normalY * offset,
    };
  }

  private getSeriesLinkHitShakeOffset(now: number, linkIndex: number) {
    if (now >= this.seriesLinkShakeUntilMs) {
      return 0;
    }

    const elapsed = now - this.seriesLinkLastHitAtMs;
    const progress = Phaser.Math.Clamp(elapsed / SERIES_LINK_HIT_SHAKE_DECAY_MS, 0, 1);
    const amplitude = Phaser.Math.Linear(SERIES_LINK_HIT_SHAKE_AMPLITUDE_PX, 0, progress);
    const oscillation = Math.sin(elapsed * 0.18 + linkIndex * 1.7);
    return oscillation * amplitude;
  }

  private triggerSeriesLinkShake() {
    this.seriesLinkLastHitAtMs = this.time.now;
    this.seriesLinkShakeUntilMs = this.seriesLinkLastHitAtMs + SERIES_LINK_HIT_SHAKE_DECAY_MS;
  }

  spawnFragmentsAtPoint(x: number, y: number, color: number, fragmentCount: number) {
    const fragmentColor = Phaser.Display.Color.IntegerToColor(color);

    for (let i = 0; i < fragmentCount; i += 1) {
      const angle = (Math.PI * 2 * i) / fragmentCount;
      const startX = x + Math.cos(angle) * 8;
      const startY = y + Math.sin(angle) * 8;
      const burstSpeed = Phaser.Math.Between(180, 300);
      const fragment = new FragmentShard(this, {
        x: startX,
        y: startY,
        radius: Phaser.Math.FloatBetween(3, 6),
        color: Phaser.Display.Color.GetColor(
          Phaser.Math.Clamp(fragmentColor.red + Phaser.Math.Between(-15, 40), 0, 255),
          Phaser.Math.Clamp(fragmentColor.green + Phaser.Math.Between(-15, 40), 0, 255),
          Phaser.Math.Clamp(fragmentColor.blue + Phaser.Math.Between(-15, 40), 0, 255),
        ),
        burstVelocityX: Math.cos(angle) * burstSpeed,
        burstVelocityY: Math.sin(angle) * burstSpeed,
        burstDurationMs: Phaser.Math.Between(120, 190),
        homingDelayMs: Phaser.Math.Between(0, 30),
      });

      this.addFragment(fragment);
    }
  }

  private createPauseOverlay() {
    this.pauseOverlay = this.add.container(WIDTH / 2, HEIGHT / 2);
    this.pauseOverlay.setDepth(2000);
    this.pauseOverlay.setVisible(false);

    const panel = this.add.rectangle(0, 0, 420, 290, 0x000000, 0.86);
    panel.setStrokeStyle(2, 0xffffff, 0.15);

    const title = this.add
      .text(0, -40, "Paused", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "42px",
        color: COLORS.text,
      })
      .setOrigin(0.5);

    this.pausePanelSubtitle = this.add
      .text(0, 22, "Press Esc to resume", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "20px",
        color: "#cbd5e1",
      })
      .setOrigin(0.5);

    this.pausePanelNote = this.add
      .text(0, 66, "Mouse movement is ignored while paused", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "15px",
        color: "#94a3b8",
      })
      .setOrigin(0.5);

    this.countdownText = this.add
      .text(0, 74, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "44px",
        color: COLORS.accentHover,
      })
      .setOrigin(0.5);

    this.saveAndQuitButton = this.createPauseMenuButton(0, 122, "Save & Quit", () => {
      this.saveAndQuit();
    });

    this.pauseOverlay.add([
      panel,
      title,
      this.pausePanelSubtitle,
      this.pausePanelNote,
      this.countdownText,
      this.saveAndQuitButton,
    ]);

    this.resumeHintOverlay = this.add.container(WIDTH / 2, 58);
    this.resumeHintOverlay.setDepth(2001);
    this.resumeHintOverlay.setVisible(false);

    const hintPanel = this.add.rectangle(0, 0, 520, 92, 0x000000, 1);
    hintPanel.setStrokeStyle(2, 0xffffff, 0.12);

    const hintSubtitle = this.add
      .text(0, -14, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "20px",
        color: "#cbd5e1",
      })
      .setOrigin(0.5);

    const hintNote = this.add
      .text(0, 18, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "15px",
        color: "#94a3b8",
      })
      .setOrigin(0.5);

    this.resumeCountdownText = this.add
      .text(225, 0, "", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "34px",
        color: COLORS.accentHover,
      })
      .setOrigin(0.5);

    this.resumeHintOverlay.add([hintPanel, hintSubtitle, hintNote, this.resumeCountdownText]);
    this.pauseSubtitle = hintSubtitle;
    this.pauseNote = hintNote;
  }

  private createVictoryOverlay() {
    this.victoryOverlay = this.add.container(WIDTH / 2, HEIGHT / 2);
    this.victoryOverlay.setDepth(2100);
    this.victoryOverlay.setVisible(false);

    const panel = this.add.rectangle(0, 0, 440, 220, 0x000000, 0.9);
    panel.setStrokeStyle(2, 0xffffff, 0.16);

    const title = this.add
      .text(0, -42, "Level Complete", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "38px",
        color: COLORS.text,
      })
      .setOrigin(0.5);

    const subtitle = this.add
      .text(0, 8, "Returning to the main menu shortly", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "18px",
        color: "#cbd5e1",
      })
      .setOrigin(0.5);

    this.victoryCountdownText = this.add
      .text(0, 62, "5", {
        fontFamily: "Trebuchet MS, Verdana, sans-serif",
        fontSize: "44px",
        color: COLORS.accentHover,
      })
      .setOrigin(0.5);

    this.victoryOverlay.add([panel, title, subtitle, this.victoryCountdownText]);
  }

  private createPauseMenuButton(x: number, y: number, label: string, onClick: () => void) {
    const button = this.add.container(x, y);
    const background = this.add.rectangle(0, 0, 180, 38, 0x111827, 1).setOrigin(0.5);
    background.setStrokeStyle(1, 0xffffff, 0.14);
    const text = this.add.text(0, 0, label, {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "18px",
      color: COLORS.accent,
    }).setOrigin(0.5);

    background.setInteractive({ useHandCursor: true });
    background.on("pointerover", () => {
      background.setFillStyle(0x172036, 1);
      text.setColor(COLORS.accentHover);
    });
    background.on("pointerout", () => {
      background.setFillStyle(0x111827, 1);
      text.setColor(COLORS.accent);
    });
    background.on("pointerdown", () => {
      onClick();
    });

    button.add([background, text]);
    return button;
  }

  private createClockworkHeartsSyncPanel() {
    if (!this.isClockworkHeartsLevel()) {
      return;
    }

    this.clockworkHeartsSyncPanel = this.add.container(150, 82);
    this.clockworkHeartsSyncPanel.setDepth(1500);

    const panel = this.add.rectangle(0, 0, 244, 92, 0x08111d, 0.92);
    panel.setStrokeStyle(1, 0xffffff, 0.12);

    const title = this.add.text(-108, -28, "Clockwork Hearts Sync", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "15px",
      color: COLORS.text,
    }).setOrigin(0, 0.5);

    this.clockworkHeartsOffsetText = this.add.text(-108, -6, "", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "13px",
      color: "#cbd5e1",
    }).setOrigin(0, 0.5);

    const hint = this.add.text(-108, 28, "Drag to restart with a new beat offset", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "12px",
      color: "#94a3b8",
    }).setOrigin(0, 0.5);

    const trackX = 26;
    const trackY = -4;
    this.clockworkHeartsSliderTrack = this.add.rectangle(trackX, trackY, 120, 8, 0xffffff, 0.16);
    this.clockworkHeartsSliderTrack.setOrigin(0.5);
    this.clockworkHeartsSliderTrack.setInteractive({ useHandCursor: true });
    this.clockworkHeartsSliderFill = this.add.rectangle(trackX - 60, trackY, 0, 8, 0x38bdf8, 0.95);
    this.clockworkHeartsSliderFill.setOrigin(0, 0.5);
    this.clockworkHeartsSliderThumb = this.add.circle(trackX, trackY, 8, 0xe2e8f0, 1);
    this.clockworkHeartsSliderThumb.setStrokeStyle(2, 0x38bdf8, 1);
    this.clockworkHeartsSliderThumb.setInteractive({ useHandCursor: true });

    const beginDrag = (pointer: any, _localX: number, _localY: number, event: any) => {
      event?.stopPropagation?.();
      this.isDraggingClockworkHeartsSlider = true;
      this.didClockworkHeartsOffsetChange = false;
      this.updateClockworkHeartsOffsetFromPointer(pointer.x);
    };

    this.clockworkHeartsSliderTrack.on("pointerdown", beginDrag);
    this.clockworkHeartsSliderThumb.on("pointerdown", beginDrag);
    this.updateClockworkHeartsSyncPanel();
    this.clockworkHeartsSyncPanel.add([
      panel,
      title,
      this.clockworkHeartsOffsetText,
      hint,
      this.clockworkHeartsSliderTrack,
      this.clockworkHeartsSliderFill,
      this.clockworkHeartsSliderThumb,
    ]);
  }

  private isClockworkHeartsLevel() {
    return this.mode === "editor-level" && this.currentLevelId === CLOCKWORK_HEARTS_LEVEL_ID;
  }

  private updateClockworkHeartsSyncPanel() {
    if (!this.clockworkHeartsOffsetText || !this.clockworkHeartsSliderFill || !this.clockworkHeartsSliderThumb) {
      return;
    }

    this.clockworkHeartsOffsetText.setText(`Beat offset: ${this.clockworkHeartsOffsetMs}ms`);
    const ratio = Phaser.Math.Clamp(this.clockworkHeartsOffsetMs / 2000, 0, 1);
    const trackWidth = 120;
    this.clockworkHeartsSliderFill.width = Math.max(trackWidth * ratio, 0);
    this.clockworkHeartsSliderThumb.x = 26 - trackWidth / 2 + trackWidth * ratio;
  }

  private updateClockworkHeartsOffsetFromPointer(pointerX: number) {
    if (!this.clockworkHeartsSliderTrack) {
      return;
    }

    const localLeft = this.clockworkHeartsSyncPanel.x + this.clockworkHeartsSliderTrack.x - this.clockworkHeartsSliderTrack.width / 2;
    const ratio = Phaser.Math.Clamp((pointerX - localLeft) / this.clockworkHeartsSliderTrack.width, 0, 1);
    const nextOffsetMs = Math.round(ratio * 2000);
    if (nextOffsetMs !== this.clockworkHeartsOffsetMs) {
      this.clockworkHeartsOffsetMs = nextOffsetMs;
      this.didClockworkHeartsOffsetChange = true;
      this.updateClockworkHeartsSyncPanel();
    }
  }

  private commitClockworkHeartsOffsetChange() {
    if (!this.didClockworkHeartsOffsetChange || !this.isClockworkHeartsLevel()) {
      return;
    }

    saveClockworkHeartsManualOffsetMs(this.clockworkHeartsOffsetMs);
    const nextLevel = getPlayableLevels().find((level) => level.id === this.currentLevelId);
    if (!nextLevel) {
      return;
    }

    this.scene.restart({
      mode: "editor-level",
      levelId: nextLevel.id,
      timeline: cloneTimeline(nextLevel.timeline),
      audio: cloneLevelAudio(nextLevel.audio),
      gameSpeedIndex: this.gameSpeedIndex,
    } satisfies GameSceneData);
  }

  private createSwipeTrailDebug() {
    this.swipeTrailGraphics = this.add.graphics();
    this.swipeTrailGraphics.setDepth(1200);
  }

  private bindGameplayInput() {
    this.input.keyboard?.on("keydown-ESC", () => {
      if (this.isPaused) {
        this.resumeGame();
        return;
      }

      this.pauseGame();
    });

    this.input.keyboard?.on("keydown-ONE", () => {
      this.toggleForcedInteractionType();
    });
    this.input.keyboard?.on("keydown-TWO", () => {
      this.cycleForcedOrbType();
    });
    this.input.keyboard?.on("keydown-THREE", () => {
      this.clearForcedOrbType();
    });
    this.input.keyboard?.on("keydown-FOUR", () => {
      this.toggleSeriesMode();
    });
    this.input.keyboard?.on("keydown-FIVE", () => {
      this.cycleGameSpeed();
    });

    this.input.on("pointerdown", (pointer: any) => {
      if (pointer.button !== 0 || this.isPaused || this.awaitingAlignment || this.countdownIntervalId) {
        return;
      }

      this.resumeLevelAudio();
      this.isPointerHeld = true;
      this.lastSwipeSwooshAtMs = Number.NEGATIVE_INFINITY;
      this.swipePointAccumulatorMs = 0;
      this.swipeHeldElapsedMs = 0;
      this.isSwipeTrailVisible = false;
      this.resetSwipeTrail();
      this.time.delayedCall(CLICK_RIPPLE_DELAY_MS, () => {
        if (!this.isPaused) {
          this.spawnClickRipple();
        }
      });
      this.appendSwipePoint(this.virtualCursor.x, this.virtualCursor.y);
      this.tryCollectClickOrb();
    });

    this.input.on("pointerup", (pointer: any) => {
      if (pointer.button !== 0) {
        return;
      }

      if (this.isDraggingClockworkHeartsSlider) {
        this.isDraggingClockworkHeartsSlider = false;
        this.commitClockworkHeartsOffsetChange();
        return;
      }

      this.cancelSwipeHold();
    });

    this.input.on("gameout", () => {
      this.cancelSwipeHold();
    });

    this.input.on("pointermove", (pointer: any) => {
      if (this.isDraggingClockworkHeartsSlider) {
        this.updateClockworkHeartsOffsetFromPointer(pointer.x);
        return;
      }

      if (this.countdownIntervalId) {
        this.cancelResumeCountdown();
        return;
      }

      if (this.awaitingAlignment) {
        this.checkResumeAlignment(pointer);
        return;
      }

      if (this.isPaused) {
        return;
      }

      this.virtualCursor.x = Phaser.Math.Clamp(pointer.x, PLAYER_CURSOR_RADIUS, WIDTH - PLAYER_CURSOR_RADIUS);
      this.virtualCursor.y = Phaser.Math.Clamp(pointer.y, PLAYER_CURSOR_RADIUS, HEIGHT - PLAYER_CURSOR_RADIUS);
    });
  }

  private appendSwipePoint(x: number, y: number) {
    const previousPoint = this.swipePoints[this.swipePoints.length - 1];
    if (previousPoint && previousPoint.x === x && previousPoint.y === y) {
      if (this.isSwipeTrailVisible) {
        this.redrawSwipeTrail();
      }
      return;
    }

    this.swipePoints.push({ x, y });
    if (this.swipePoints.length >= 2) {
      const endPoint = this.swipePoints[this.swipePoints.length - 1];
      const firstLookbackIndex = Math.max(this.swipePoints.length - SWIPE_CUT_LOOKBACK_POINTS, 0);
      const newestSegmentLength = Phaser.Math.Distance.Between(
        this.swipePoints[this.swipePoints.length - 2].x,
        this.swipePoints[this.swipePoints.length - 2].y,
        endPoint.x,
        endPoint.y,
      );
      this.maybePlaySwipeSwoosh(
        newestSegmentLength,
        this.swipePoints[this.swipePoints.length - 2],
        endPoint,
      );
      for (let index = this.swipePoints.length - 2; index >= firstLookbackIndex; index -= 1) {
        const startPoint = this.swipePoints[index];
        this.tryCutSwipeOrbsAlongSegment(startPoint, endPoint);
      }
    }

    if (this.swipePoints.length > 120) {
      this.swipePoints.shift();
    }

    if (this.shouldCancelSwipeForSharpTurn() || this.shouldCancelSwipeForShortSegment()) {
      this.cancelSwipeHold();
      return;
    }

    if (this.isSwipeTrailVisible) {
      this.redrawSwipeTrail();
    }
  }

  private shouldCancelSwipeForSharpTurn() {
    if (this.swipePoints.length < 5) {
      return false;
    }

    const currentEnd = this.swipePoints[this.swipePoints.length - 1];
    const currentStart = this.swipePoints[this.swipePoints.length - 2];
    const earlierEnd = this.swipePoints[this.swipePoints.length - 4];
    const earlierStart = this.swipePoints[this.swipePoints.length - 5];

    const currentVectorX = currentEnd.x - currentStart.x;
    const currentVectorY = currentEnd.y - currentStart.y;
    const earlierVectorX = earlierEnd.x - earlierStart.x;
    const earlierVectorY = earlierEnd.y - earlierStart.y;
    const currentLength = Math.hypot(currentVectorX, currentVectorY);
    const earlierLength = Math.hypot(earlierVectorX, earlierVectorY);

    if (currentLength === 0 || earlierLength === 0) {
      return false;
    }

    const normalizedDot =
      (currentVectorX * earlierVectorX + currentVectorY * earlierVectorY) /
      (currentLength * earlierLength);
    const clampedDot = Phaser.Math.Clamp(normalizedDot, -1, 1);
    const angleDeg = Phaser.Math.RadToDeg(Math.acos(clampedDot));

    return angleDeg > SWIPE_MAX_TURN_ANGLE_DEG;
  }

  private shouldCancelSwipeForShortSegment() {
    if (this.swipePoints.length < 3) {
      return false;
    }

    const currentEnd = this.swipePoints[this.swipePoints.length - 1];
    const currentStart = this.swipePoints[this.swipePoints.length - 2];
    const previousEnd = this.swipePoints[this.swipePoints.length - 2];
    const previousStart = this.swipePoints[this.swipePoints.length - 3];

    const currentLength = Phaser.Math.Distance.Between(
      currentStart.x,
      currentStart.y,
      currentEnd.x,
      currentEnd.y,
    );
    const previousLength = Phaser.Math.Distance.Between(
      previousStart.x,
      previousStart.y,
      previousEnd.x,
      previousEnd.y,
    );

    if (previousLength === 0) {
      return false;
    }

    return currentLength < previousLength * SWIPE_MIN_SEGMENT_LENGTH_RATIO;
  }

  private toggleForcedInteractionType() {
    this.randomInteractionModeIndex =
      (this.randomInteractionModeIndex + 1) % RANDOM_INTERACTION_MODES.length;
    this.updateInteractionModeText();
  }

  private updateInteractionModeText() {
    const currentMode = RANDOM_INTERACTION_MODES[this.randomInteractionModeIndex];
    const label =
      currentMode === "click"
        ? "click"
        : currentMode === "swipe"
          ? "slice"
          : currentMode === "click+no-click"
            ? "click + no-click"
            : currentMode === "swipe+no-click"
              ? "slice + no-click"
              : "no-click";
    this.interactionModeText?.setText(`1: Spawn ${label} orbs`);
  }

  private cycleForcedOrbType() {
    if (this.forcedOrbTypeIndex === undefined) {
      this.forcedOrbTypeIndex = 0;
    } else {
      this.forcedOrbTypeIndex = (this.forcedOrbTypeIndex + 1) % RANDOM_TEST_ORB_TYPES.length;
    }

    this.updateOrbTypeModeText();
  }

  private clearForcedOrbType() {
    this.forcedOrbTypeIndex = undefined;
    this.updateOrbTypeModeText();
  }

  private updateOrbTypeModeText() {
    const orbTypeLabel =
      this.forcedOrbTypeIndex === undefined
        ? "all orb types"
        : RANDOM_TEST_ORB_TYPES[this.forcedOrbTypeIndex];
    this.orbTypeModeText?.setText(`2: Cycle type  3: ${orbTypeLabel}`);
  }

  private cycleGameSpeed() {
    this.gameSpeedIndex = (this.gameSpeedIndex + 1) % GAME_SPEED_OPTIONS.length;
    const nextSpeed = GAME_SPEED_OPTIONS[this.gameSpeedIndex];
    this.time.timeScale = nextSpeed;
    this.tweens.timeScale = nextSpeed;
    this.syncLevelAudioRate();
    this.updateGameSpeedText();
  }

  private toggleSeriesMode() {
    this.randomSeriesEnabled = !this.randomSeriesEnabled;
    this.updateSeriesModeText();
  }

  private updateGameSpeedText() {
    const speed = GAME_SPEED_OPTIONS[this.gameSpeedIndex];
    this.gameSpeedText?.setText(`5: Speed ${speed}x`);
  }

  private updateSeriesModeText() {
    this.seriesModeText?.setText(`4: Series ${this.randomSeriesEnabled ? "on" : "off"}`);
  }

  private updateBurstCountText() {
    this.burstCountText?.setText(`Burst: ${this.nextRandomSpawnCount}`);
  }

  private getCurrentGameSpeed() {
    return GAME_SPEED_OPTIONS[this.gameSpeedIndex];
  }

  private resetSwipeTrail() {
    if (this.isSwipeTrailVisible) {
      this.spawnFadingSwipeTrail();
    }
    this.swipePoints = [];
    this.redrawSwipeTrail();
  }

  private redrawSwipeTrail() {
    this.swipeTrailGraphics?.clear();

    if (!this.swipeTrailGraphics || !this.isSwipeTrailVisible || this.swipePoints.length === 0) {
      return;
    }

    this.drawSwipeTrailPath(this.swipeTrailGraphics, this.swipePoints, 0.85);
  }

  private spawnFadingSwipeTrail() {
    if (this.swipePoints.length < 2) {
      return;
    }

    const fadingTrail = this.add.graphics();
    fadingTrail.setDepth(1199);
    this.drawSwipeTrailPath(fadingTrail, this.swipePoints, 0.85);
    this.tweens.add({
      targets: fadingTrail,
      alpha: 0,
      duration: SWIPE_TRAIL_FADE_MS,
      ease: "Quad.easeOut",
      onComplete: () => {
        fadingTrail.destroy();
      },
    });
  }

  private drawSwipeTrailPath(graphics: any, points: Array<{ x: number; y: number }>, alpha: number) {
    if (points.length < 2) {
      return;
    }

    graphics.clear();
    const widths = this.computeSwipeTrailWidths(points);

    if (points.length === 2) {
      this.drawSwipeRibbonSegment(
        graphics,
        points[0],
        points[1],
        widths[0],
        widths[1],
        alpha,
      );
      return;
    }

    const sampledTrailPoints = this.sampleSwipeTrail(points, widths);
    if (sampledTrailPoints.length < 2) {
      return;
    }

    for (let index = 1; index < sampledTrailPoints.length; index += 1) {
      const previous = sampledTrailPoints[index - 1];
      const current = sampledTrailPoints[index];
      const segmentAlpha = alpha * Phaser.Math.Linear(0.18, 1, index / (sampledTrailPoints.length - 1));
      this.drawSwipeRibbonSegment(
        graphics,
        previous,
        current,
        previous.width,
        current.width,
        segmentAlpha,
      );
    }
  }

  private computeSwipeTrailWidths(points: Array<{ x: number; y: number }>) {
    const segmentLengths: number[] = [];
    for (let index = 1; index < points.length; index += 1) {
      segmentLengths.push(
        Phaser.Math.Distance.Between(
          points[index - 1].x,
          points[index - 1].y,
          points[index].x,
          points[index].y,
        ),
      );
    }

    const maxSegmentLength = Math.max(...segmentLengths, 1);
    return points.map((_, index) => {
      const leftLength = segmentLengths[Math.max(index - 1, 0)] ?? segmentLengths[0] ?? 0;
      const rightLength =
        segmentLengths[Math.min(index, segmentLengths.length - 1)] ??
        segmentLengths[segmentLengths.length - 1] ??
        0;
      const localSpeed = Math.max(leftLength, rightLength);
      const speedRatio = Phaser.Math.Clamp(localSpeed / maxSegmentLength, 0, 1);
      return Phaser.Math.Linear(
        SWIPE_TRAIL_MIN_WIDTH_PX,
        SWIPE_TRAIL_MAX_WIDTH_PX,
        speedRatio,
      );
    });
  }

  private sampleSwipeTrail(
    points: Array<{ x: number; y: number }>,
    widths: number[],
  ) {
    const xValues = points.map((point) => point.x);
    const yValues = points.map((point) => point.y);
    const widthValues = widths;
    const sampleCount = Math.max(points.length * 8, 24);
    const sampledPoints: Array<{ x: number; y: number; width: number }> = [];

    for (let index = 0; index <= sampleCount; index += 1) {
      const t = index / sampleCount;
      sampledPoints.push({
        x: Phaser.Math.Interpolation.CatmullRom(xValues, t),
        y: Phaser.Math.Interpolation.CatmullRom(yValues, t),
        width: Phaser.Math.Interpolation.CatmullRom(widthValues, t),
      });
    }

    return sampledPoints;
  }

  private drawSwipeRibbonSegment(
    graphics: any,
    start: { x: number; y: number },
    end: { x: number; y: number },
    startWidth: number,
    endWidth: number,
    alpha: number,
  ) {
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    const segmentLength = Math.hypot(deltaX, deltaY);
    if (segmentLength === 0) {
      return;
    }

    const normalX = -deltaY / segmentLength;
    const normalY = deltaX / segmentLength;
    const startHalfWidth = startWidth / 2;
    const endHalfWidth = endWidth / 2;
    const startLeftX = start.x + normalX * startHalfWidth;
    const startLeftY = start.y + normalY * startHalfWidth;
    const startRightX = start.x - normalX * startHalfWidth;
    const startRightY = start.y - normalY * startHalfWidth;
    const endLeftX = end.x + normalX * endHalfWidth;
    const endLeftY = end.y + normalY * endHalfWidth;
    const endRightX = end.x - normalX * endHalfWidth;
    const endRightY = end.y - normalY * endHalfWidth;

    const trailAlpha = Phaser.Math.Clamp(
      alpha * Phaser.Math.Linear(1, 1.7, this.swipeTrailFlashAmount),
      0,
      1,
    );
    graphics.fillStyle(0xffffff, trailAlpha);
    graphics.beginPath();
    graphics.moveTo(startLeftX, startLeftY);
    graphics.lineTo(endLeftX, endLeftY);
    graphics.lineTo(endRightX, endRightY);
    graphics.lineTo(startRightX, startRightY);
    graphics.closePath();
    graphics.fillPath();
  }

  private cancelSwipeHold() {
    this.isPointerHeld = false;
    this.swipePointAccumulatorMs = 0;
    this.swipeHeldElapsedMs = 0;
    this.lastSwipeSwooshAtMs = Number.NEGATIVE_INFINITY;
    this.resetSwipeTrail();
    this.isSwipeTrailVisible = false;
  }

  private maybePlaySwipeSwoosh(
    segmentLength: number,
    startPoint: { x: number; y: number },
    endPoint: { x: number; y: number },
  ) {
    if (segmentLength < SWIPE_SWOOSH_MIN_SEGMENT_PX) {
      return;
    }

    const now = this.time.now;
    if (now - this.lastSwipeSwooshAtMs < SWIPE_SWOOSH_COOLDOWN_MS) {
      return;
    }

    this.lastSwipeSwooshAtMs = now;
    this.playSliceCameraImpact(
      Phaser.Math.Angle.Between(startPoint.x, startPoint.y, endPoint.x, endPoint.y),
    );
    this.soundController.playSwipeSwoosh();
  }

  private flashSwipeTrail() {
    if (!this.isSwipeTrailVisible) {
      return;
    }

    this.swipeTrailFlashAmount = 1;
    this.redrawSwipeTrail();
    this.tweens.addCounter({
      from: 1,
      to: 0,
      duration: 90,
      ease: "Quad.easeOut",
      onUpdate: (tween: any) => {
        this.swipeTrailFlashAmount = tween.getValue();
        this.redrawSwipeTrail();
      },
    });
  }

  private tryCutSwipeOrbsAlongSegment(startPoint: { x: number; y: number }, endPoint: { x: number; y: number }) {
    const cutAngle = Phaser.Math.Angle.Between(startPoint.x, startPoint.y, endPoint.x, endPoint.y);
    const hitOrbs = [...this.activeOrbs].filter((orb) =>
      orb.intersectsSwipeSegment(startPoint.x, startPoint.y, endPoint.x, endPoint.y),
    );

    for (const orb of hitOrbs) {
      this.flashSwipeTrail();
      orb.slice(cutAngle);
    }
  }

  private tryCollectClickOrb() {
    const cursor = this.getCursorPosition();
    const hitOrb = [...this.activeOrbs]
      .reverse()
      .find((orb) =>
        (orb.usesClickInteraction() || orb.usesNoClickInteraction()) &&
        orb.overlapsCursor(cursor.x, cursor.y, PLAYER_CURSOR_RADIUS),
      );

    hitOrb?.handleClickAttempt();
  }

  private pauseGame() {
    if (this.isPaused || this.hasShownLevelComplete) {
      return;
    }

    this.isPaused = true;
    this.awaitingAlignment = false;
    this.clearResumeCountdown();
    this.pauseOverlay?.setVisible(true);
    this.resumeHintOverlay?.setVisible(false);
    this.pausePanelSubtitle?.setText("Press Esc to resume");
    this.pausePanelNote?.setText("Mouse movement is ignored while paused");
    this.countdownText?.setText("");
    this.resumeCountdownText?.setText("");
    this.tweens.pauseAll();
    this.time.paused = true;
    this.pauseLevelAudio();
    this.cancelSwipeHold();
    this.showRealCursor(true);
  }

  private resumeGame() {
    if (!this.isPaused) {
      return;
    }

    this.pauseOverlay?.setVisible(false);
    this.resumeHintOverlay?.setVisible(true);
    this.resetResumeAlignmentPrompt();
    this.setCursorVisible(true);
    this.showRealCursor(true);
  }

  private checkResumeAlignment(pointer: any) {
    if (!this.awaitingAlignment || this.countdownIntervalId) {
      return;
    }

    const distance = Phaser.Math.Distance.Between(
      pointer.x,
      pointer.y,
      this.virtualCursor.x,
      this.virtualCursor.y,
    );

    if (distance > RESUME_ALIGNMENT_TOLERANCE) {
      return;
    }

    this.startResumeCountdown();
  }

  private startResumeCountdown() {
    this.awaitingAlignment = false;
    this.pauseSubtitle?.setText("Get ready");
    this.pauseNote?.setText("Resuming shortly");
    this.countdownText?.setText("3");
    this.resumeCountdownText?.setText("3");

    let ticksRemaining = 3;
    this.countdownIntervalId = window.setInterval(() => {
      ticksRemaining -= 1;

      if (ticksRemaining > 0) {
        this.countdownText?.setText(String(ticksRemaining));
        this.resumeCountdownText?.setText(String(ticksRemaining));
        return;
      }

      this.finishResume();
    }, 1000);
  }

  private cancelResumeCountdown() {
    if (!this.countdownIntervalId) {
      return;
    }

    this.clearResumeCountdown();
    this.resetResumeAlignmentPrompt();
    this.pauseNote?.setText("Mouse moved. Re-align with the blue circle to resume");
  }

  private clearResumeCountdown() {
    if (!this.countdownIntervalId) {
      return;
    }

    window.clearInterval(this.countdownIntervalId);
    this.countdownIntervalId = undefined;
  }

  private resetResumeAlignmentPrompt() {
    this.pauseSubtitle?.setText("Move cursor to resume");
    this.pauseNote?.setText(`Move within ${RESUME_ALIGNMENT_TOLERANCE}px of the blue circle`);
    this.countdownText?.setText("");
    this.resumeCountdownText?.setText("");
    this.awaitingAlignment = true;
  }

  private finishResume() {
    this.clearResumeCountdown();
    this.isPaused = false;
    this.tweens.resumeAll();
    this.time.paused = false;
    this.resumeLevelAudio();
    this.pauseOverlay?.setVisible(false);
    this.resumeHintOverlay?.setVisible(false);
    this.setCursorVisible(true);
    this.showRealCursor(false);
    this.resetSwipeTrail();
  }

  private saveAndQuit() {
    this.stopLevelAudio();
    if (this.mode === "editor-level" && this.levelTimeline) {
      const activeLevel = getActiveSavedLevel();
      saveEditorLevelToStorage(
        this.levelTimeline,
        this.levelTimeline.name,
        activeLevel?.id,
      );
    }

    this.scene.start("main-menu");
  }

  private showLevelComplete() {
    this.hasShownLevelComplete = true;
    this.cancelSwipeHold();
    this.pauseLevelAudio();
    this.showRealCursor(true);
    this.victoryOverlay?.setVisible(true);
    this.levelCompleteReturnAtMs = this.time.now + 5000;
    this.victoryCountdownText?.setText("5");
    this.levelCompleteTimer = this.time.addEvent({
      delay: 100,
      loop: true,
      callback: () => {
        const secondsRemaining = Math.max(
          0,
          Math.ceil((this.levelCompleteReturnAtMs - this.time.now) / 1000),
        );
        this.victoryCountdownText?.setText(String(secondsRemaining));
        if (this.time.now >= this.levelCompleteReturnAtMs) {
          this.levelCompleteTimer?.remove(false);
          this.levelCompleteTimer = undefined;
          this.scene.start("main-menu");
        }
      },
    });
  }

  private showRealCursor(isVisible: boolean) {
    document.body.classList.toggle("game-cursor-hidden", !isVisible);
  }

  protected shouldHandleCursorPress() {
    return !this.isPaused && !this.awaitingAlignment && !this.countdownIntervalId && !this.hasShownLevelComplete;
  }

  override updatePlayerCursor() {
    if (!this.isPaused && !this.awaitingAlignment && !this.countdownIntervalId) {
      const pointer = this.input.activePointer;
      this.virtualCursor.x = Phaser.Math.Clamp(pointer.x, PLAYER_CURSOR_RADIUS, WIDTH - PLAYER_CURSOR_RADIUS);
      this.virtualCursor.y = Phaser.Math.Clamp(pointer.y, PLAYER_CURSOR_RADIUS, HEIGHT - PLAYER_CURSOR_RADIUS);
    }

    this.setCursorPosition(this.virtualCursor.x, this.virtualCursor.y);
  }

  override getCursorPosition() {
    return { x: this.virtualCursor.x, y: this.virtualCursor.y };
  }

  private scheduleTimelineLevel(timeline: TimelineData) {
    const sortedKeyframes = [...timeline.keyframes].sort((left, right) => left.timeMs - right.timeMs);
    this.isPreparingLevelPlayback = false;
    this.pendingLevelSpawnCount = 0;
    this.pendingLevelPreviewSpawns = [];
    this.clearSpawnPreviewDiamonds();
    this.clearRandomSeries();

    for (const keyframe of sortedKeyframes) {
      for (const event of keyframe.events) {
        if (event.type !== "orb.spawn") {
          continue;
        }

        const deleteTimeMs = findDeleteTimeForOrb(timeline, event.targetId, keyframe.timeMs);
        const durationMs =
          deleteTimeMs !== undefined
            ? Math.max(deleteTimeMs - keyframe.timeMs, 0)
            : event.values.durationMs ?? timeline.defaults.orb.durationMs;
        const orbType = event.values.orbType ?? "static";
        const interactionType = event.values.interactionType ?? "click";
        const normalizedPath = getTravelEndpointForOrb(
          orbType,
          event.values.x ?? WIDTH / 2,
          event.values.y ?? HEIGHT / 2,
          event.values,
        );

        const spawnConfig: OrbConfig = {
          type: orbType,
          interactionType,
          seriesGroupId: event.values.seriesGroupId,
          seriesIndex: event.values.seriesIndex,
          x: normalizedPath?.startX ?? event.values.x ?? WIDTH / 2,
          y: normalizedPath?.startY ?? event.values.y ?? HEIGHT / 2,
          radius: event.values.radius ?? timeline.defaults.orb.radius,
          color: Phaser.Display.Color.HexStringToColor(
            getOrbDisplayColor(event.values.color ?? timeline.defaults.orb.color, interactionType) as string,
          ).color,
          fadeInMs: event.values.fadeInMs ?? timeline.defaults.orb.fadeInMs,
          durationMs,
          fadeOutMs: event.values.fadeOutMs ?? timeline.defaults.orb.fadeOutMs,
          pulseScale: event.values.pulseScale ?? timeline.defaults.orb.pulseScale,
          pulseDurationMs: event.values.pulseDurationMs ?? timeline.defaults.orb.pulseDurationMs,
          fragmentCount: event.values.fragmentCount ?? timeline.defaults.orb.fragmentCount,
          warningFlashMs: event.values.warningFlashMs ?? timeline.defaults.orb.warningFlashMs,
          driftSpeedPxPerSec: orbType === "drifting" ? 26 : undefined,
          fallGravityPxPerSec2:
            orbType === "falling" || orbType === "sine-falling"
              ? event.values.fallGravityPxPerSec2 ?? 490
              : undefined,
          travelStartX: normalizedPath?.startX,
          travelStartY: normalizedPath?.startY,
          travelEndX: normalizedPath?.endX,
          travelEndY: normalizedPath?.endY,
          fallInitialSpeedPxPerSec: event.values.fallInitialSpeedPxPerSec ?? 60,
          fallSineAmplitudePx: event.values.fallSineAmplitudePx,
          fallSineFrequencyHz: event.values.fallSineFrequencyHz,
        };

        this.pendingLevelPreviewSpawns.push({
          targetId: event.targetId,
          spawnTimeMs: keyframe.timeMs,
          x: spawnConfig.x,
          y: spawnConfig.y,
          interactionType,
        });

        this.pendingLevelSpawnCount += 1;
        const delayedSpawn = this.time.delayedCall(keyframe.timeMs, () => {
          this.pendingLevelSpawnCount = Math.max(this.pendingLevelSpawnCount - 1, 0);
          this.removePendingLevelPreviewSpawn(event.targetId);
          this.spawnOrb(spawnConfig);
          if (
            spawnConfig.seriesGroupId !== undefined &&
            this.activeRandomSeriesGroupId === undefined
          ) {
            this.activeRandomSeriesGroupId = spawnConfig.seriesGroupId;
            this.nextRandomSeriesIndex = 1;
            this.refreshSeriesOrbStates();
          }
        });
        this.scheduledLevelEvents.push(delayedSpawn);
      }
    }

    this.refreshUpcomingSpawnPreview();
  }

  private scheduleTestOrb(delayMs = 1000) {
    if (this.pendingOrbSpawn) {
      this.pendingOrbSpawn.remove(false);
    }

    this.pendingOrbSpawn = this.time.delayedCall(delayMs, () => {
      this.pendingOrbSpawn = undefined;
      this.currentRandomWaveHadMiss = false;
      this.clearRandomSeries();
      const spawnCount = Phaser.Math.Clamp(
        this.nextRandomSpawnCount,
        RANDOM_TEST_MIN_SPAWN_COUNT,
        RANDOM_TEST_MAX_SPAWN_COUNT,
      );
      const seriesInteractionType = this.getRandomSeriesInteractionType();
      const shouldSpawnSeries =
        this.randomSeriesEnabled &&
        spawnCount >= 2 &&
        seriesInteractionType !== undefined &&
        Phaser.Math.FloatBetween(0, 1) < RANDOM_TEST_SERIES_CHANCE;
      const seriesLength = shouldSpawnSeries
        ? Math.min(spawnCount, RANDOM_TEST_MAX_SERIES_LENGTH)
        : 0;
      if (shouldSpawnSeries) {
        this.activeRandomSeriesGroupId = `series-${Math.random().toString(36).slice(2, 8)}`;
        this.nextRandomSeriesIndex = 1;
      }
      const reservedSpawnConfigs: OrbConfig[] = [];
      for (let index = 0; index < spawnCount; index += 1) {
        const spawnConfig = this.createRandomTestOrbConfig(reservedSpawnConfigs, {
          interactionType: shouldSpawnSeries && index < seriesLength ? seriesInteractionType : undefined,
          seriesGroupId: shouldSpawnSeries && index < seriesLength ? this.activeRandomSeriesGroupId : undefined,
          seriesIndex: shouldSpawnSeries && index < seriesLength ? index + 1 : undefined,
        });
        reservedSpawnConfigs.push(spawnConfig);
        const spawnDelayMs = Phaser.Math.Between(0, 50);
        if (spawnDelayMs === 0) {
          this.spawnOrb(spawnConfig);
          continue;
        }

        this.time.delayedCall(spawnDelayMs, () => {
          this.spawnOrb(spawnConfig);
        });
      }
    });
  }

  private createRandomTestOrbConfig(
    reservedSpawnConfigs: OrbConfig[] = [],
    overrides: Partial<Pick<OrbConfig, "interactionType" | "seriesGroupId" | "seriesIndex">> = {},
  ): OrbConfig {
    let fallbackConfig: OrbConfig | undefined;

    for (let attempt = 0; attempt < RANDOM_TEST_SPAWN_POSITION_ATTEMPTS; attempt += 1) {
      const orbType =
        this.forcedOrbTypeIndex === undefined
          ? RANDOM_TEST_ORB_TYPES[Phaser.Math.Between(0, RANDOM_TEST_ORB_TYPES.length - 1)]
          : RANDOM_TEST_ORB_TYPES[this.forcedOrbTypeIndex];
      const interactionType = overrides.interactionType ?? this.getRandomSpawnInteractionType();
      const randomPath =
        orbType === "falling" || orbType === "sine-falling"
          ? createDefaultOffscreenTravelPath(
              Phaser.Math.Between(120, WIDTH - 120),
              Phaser.Math.Between(120, HEIGHT - 120),
            )
          : undefined;

      const spawnConfig: OrbConfig = {
        type: orbType,
        interactionType,
        seriesGroupId: overrides.seriesGroupId,
        seriesIndex: overrides.seriesIndex,
        x: randomPath?.startX ?? Phaser.Math.Between(120, WIDTH - 120),
        y: randomPath?.startY ?? Phaser.Math.Between(130, HEIGHT - 120),
        radius: 22,
        color: Phaser.Display.Color.HexStringToColor(
          getOrbDisplayColor("#34d399", interactionType) as string,
        ).color,
        fadeInMs: 220,
        durationMs:
          orbType === "falling" || orbType === "sine-falling"
            ? Phaser.Math.Between(2200, 3200)
            : 2200,
        fadeOutMs: 260,
        pulseScale: 1.12,
        pulseDurationMs: 480,
        fragmentCount: 12,
        warningFlashMs: 120,
        driftSpeedPxPerSec: orbType === "drifting" ? 26 : undefined,
        fallGravityPxPerSec2:
          orbType === "falling" || orbType === "sine-falling" ? 490 : undefined,
        travelStartX: randomPath?.startX,
        travelStartY: randomPath?.startY,
        travelEndX: randomPath?.endX,
        travelEndY: randomPath?.endY,
        fallInitialSpeedPxPerSec:
          orbType === "falling" || orbType === "sine-falling"
            ? Phaser.Math.Between(40, 90)
            : undefined,
        fallSineAmplitudePx: orbType === "sine-falling" ? Phaser.Math.Between(35, 60) : undefined,
        fallSineFrequencyHz: orbType === "sine-falling" ? Phaser.Math.FloatBetween(0.47, 0.81) : undefined,
      };

      fallbackConfig = spawnConfig;
      if (this.isValidRandomSpawnPosition(spawnConfig, reservedSpawnConfigs)) {
        return spawnConfig;
      }
    }

    return fallbackConfig!;
  }

  private getRandomSeriesInteractionType(): OrbInteractionType | undefined {
    const currentMode = RANDOM_INTERACTION_MODES[this.randomInteractionModeIndex];

    if (currentMode === "click" || currentMode === "click+no-click") {
      return "click";
    }

    if (currentMode === "swipe" || currentMode === "swipe+no-click") {
      return "swipe";
    }

    return undefined;
  }

  private getRandomSpawnInteractionType(): OrbInteractionType {
    const currentMode = RANDOM_INTERACTION_MODES[this.randomInteractionModeIndex];

    if (currentMode === "click") {
      return "click";
    }

    if (currentMode === "swipe") {
      return "swipe";
    }

    if (currentMode === "no-click") {
      return "no-click";
    }

    if (currentMode === "click+no-click") {
      return Phaser.Math.Between(0, 1) === 0 ? "click" : "no-click";
    }

    return Phaser.Math.Between(0, 1) === 0 ? "swipe" : "no-click";
  }

  private isValidRandomSpawnPosition(spawnConfig: OrbConfig, reservedSpawnConfigs: OrbConfig[]) {
    const spawnX = spawnConfig.travelStartX ?? spawnConfig.x;
    const spawnY = spawnConfig.travelStartY ?? spawnConfig.y;
    const spawnRadius = spawnConfig.radius;

    for (const orb of this.activeOrbs) {
      const orbPosition = orb.getPosition();
      const requiredDistance = spawnRadius + orb.getRadius() + spawnRadius;
      const distance = Phaser.Math.Distance.Between(
        spawnX,
        spawnY,
        orbPosition.x,
        orbPosition.y,
      );

      if (distance < requiredDistance) {
        return false;
      }
    }

    for (const reservedConfig of reservedSpawnConfigs) {
      const reservedX = reservedConfig.travelStartX ?? reservedConfig.x;
      const reservedY = reservedConfig.travelStartY ?? reservedConfig.y;
      const requiredDistance = spawnRadius + reservedConfig.radius + spawnRadius;
      const distance = Phaser.Math.Distance.Between(
        spawnX,
        spawnY,
        reservedX,
        reservedY,
      );

      if (distance < requiredDistance) {
        return false;
      }
    }

    return true;
  }

  private ensureOrbRespawn() {
    if (this.activeOrbs.length > 0 || this.pendingOrbSpawn) {
      return;
    }

    this.scheduleTestOrb(1000);
  }

  private playHitstop() {
    if (this.hitstopTimer) {
      window.clearTimeout(this.hitstopTimer);
    }

    const currentGameSpeed = this.getCurrentGameSpeed();
    this.tweens.timeScale = currentGameSpeed * 0.08;
    this.hitstopTimer = window.setTimeout(() => {
      this.tweens.timeScale = this.getCurrentGameSpeed();
      this.hitstopTimer = undefined;
    }, 65);
  }

  playOrbSpawnSound() {
    this.soundController.playOrbSpawn();
  }

  playOrbDespawnSound() {
    this.soundController.playOrbDespawn();
  }

  playNoClickOrbDespawnSound() {
    this.soundController.playNoClickExpiry();
  }

  playOrbHitSound() {
    this.soundController.playOrbHit();
  }

  playOrbSliceSound() {
    this.soundController.playOrbSlice();
  }

  playFragmentCollectSound() {
    this.soundController.playFragmentCollect();
  }

  private startLevelPlayback(timeline: TimelineData) {
    this.isPreparingLevelPlayback = true;

    if (!this.levelAudioConfig?.src) {
      this.scheduleTimelineLevel(timeline);
      return;
    }

    this.startLevelAudio(() => {
      this.scheduleTimelineLevel(timeline);
    });
  }

  private startLevelAudio(onStarted?: () => void) {
    if (this.mode !== "editor-level" || !this.levelAudioConfig?.src) {
      onStarted?.();
      return;
    }

    this.stopLevelAudio();
    const audio = new Audio(this.levelAudioConfig.src);
    audio.preload = "auto";
    audio.loop = false;
    this.levelAudioElement = audio;
    this.syncLevelAudioRate();

    const offsetSeconds = Math.max(this.levelAudioConfig.offsetMs ?? 0, 0) / 1000;
    const applyOffset = () => {
      if (offsetSeconds <= 0) {
        return;
      }

      const duration = Number.isFinite(audio.duration) ? audio.duration : undefined;
      audio.currentTime = duration !== undefined
        ? Phaser.Math.Clamp(offsetSeconds, 0, duration)
        : offsetSeconds;
    };

    if (audio.readyState >= 1) {
      applyOffset();
    } else {
      audio.addEventListener("loadedmetadata", applyOffset, { once: true });
    }

    let hasStarted = false;
    const markStarted = () => {
      if (hasStarted) {
        return;
      }

      hasStarted = true;
      onStarted?.();
    };

    audio.addEventListener("playing", markStarted, { once: true });
    audio.addEventListener("canplay", () => {
      if (!audio.paused) {
        markStarted();
      }
    }, { once: true });

    void audio.play().then(() => {
      markStarted();
    }).catch(() => {
      // Autoplay can be blocked until the next user input; fall back to immediate scheduling.
      markStarted();
    });
  }

  private syncLevelAudioRate() {
    if (!this.levelAudioElement) {
      return;
    }

    const playbackRate = this.getCurrentGameSpeed();
    this.levelAudioElement.playbackRate = playbackRate;
    (this.levelAudioElement as any).preservesPitch = false;
    (this.levelAudioElement as any).mozPreservesPitch = false;
    (this.levelAudioElement as any).webkitPreservesPitch = false;
  }

  private pauseLevelAudio() {
    this.levelAudioElement?.pause();
  }

  private resumeLevelAudio() {
    if (!this.levelAudioElement || this.hasShownLevelComplete) {
      return;
    }

    this.syncLevelAudioRate();
    void this.levelAudioElement.play().catch(() => {
      // Ignore playback rejections; the next explicit user gesture can retry.
    });
  }

  private stopLevelAudio() {
    if (!this.levelAudioElement) {
      return;
    }

    this.levelAudioElement.pause();
    this.levelAudioElement.currentTime = 0;
    this.levelAudioElement.src = "";
    this.levelAudioElement.load();
    this.levelAudioElement = undefined;
  }
}

class TapTempoScene extends BaseScene {
  private audioElement?: HTMLAudioElement;
  private clipStartAtMs?: number;
  private tapTimesMs: number[] = [];
  private statusText?: any;
  private estimateText?: any;
  private anchorText?: any;
  private tapsText?: any;
  private countdownText?: any;
  private countdownEvent?: any;
  private hasStarted = false;
  private isFinished = false;

  constructor() {
    super("tap-tempo");
  }

  create() {
    this.cameras.main.setBackgroundColor(0x020617);
    this.events.once("shutdown", () => {
      this.stopAudio();
    });

    this.add.rectangle(WIDTH / 2, HEIGHT / 2, 620, 360, 0x0b1120, 0.96).setStrokeStyle(2, 0xffffff, 0.14);

    this.add.text(WIDTH / 2, 118, "Clockwork Hearts Tap Tempo", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "30px",
      color: COLORS.text,
    }).setOrigin(0.5);

    this.statusText = this.add.text(WIDTH / 2, 170, "Click or press Space to start the 20-second clip.", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "18px",
      color: "#cbd5e1",
      align: "center",
      wordWrap: { width: 540 },
    }).setOrigin(0.5);

    this.estimateText = this.add.text(WIDTH / 2, 250, "Estimated BPM: --", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "32px",
      color: COLORS.accentHover,
    }).setOrigin(0.5);

    this.anchorText = this.add.text(WIDTH / 2, 286, "Beat Offset: --", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "18px",
      color: "#cbd5e1",
    }).setOrigin(0.5);

    this.tapsText = this.add.text(WIDTH / 2, 316, "Taps: 0", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "18px",
      color: "#94a3b8",
    }).setOrigin(0.5);

    this.countdownText = this.add.text(WIDTH / 2, 346, "Window: 20.0s", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "18px",
      color: "#94a3b8",
    }).setOrigin(0.5);

    this.add.text(WIDTH / 2, 408, "Tap with the pulse. Esc returns to the menu. Enter replays after the clip.", {
      fontFamily: "Trebuchet MS, Verdana, sans-serif",
      fontSize: "16px",
      color: "#64748b",
      align: "center",
      wordWrap: { width: 560 },
    }).setOrigin(0.5);

    this.input.on("pointerdown", () => {
      this.handleTap();
    });

    this.input.keyboard?.on("keydown-SPACE", () => {
      this.handleTap();
    });

    this.input.keyboard?.on("keydown-ENTER", () => {
      if (this.isFinished) {
        this.restartClip();
      }
    });

    this.input.keyboard?.on("keydown-ESC", () => {
      this.scene.start("main-menu");
    });

    this.createPlayerCursor();
  }

  update() {
    this.updatePlayerCursor();
    if (!this.hasStarted || this.isFinished || !this.clipStartAtMs) {
      return;
    }

    const elapsedMs = performance.now() - this.clipStartAtMs;
    const remainingMs = Math.max(CLOCKWORK_HEARTS_TAP_WINDOW_MS - elapsedMs, 0);
    this.countdownText?.setText(`Window: ${(remainingMs / 1000).toFixed(1)}s`);
    if (remainingMs <= 0) {
      this.finishClip();
    }
  }

  private handleTap() {
    this.soundController.resume();
    if (!this.hasStarted) {
      this.startClip();
    }

    if (!this.hasStarted || this.isFinished || !this.clipStartAtMs) {
      return;
    }

    const tapTimeMs = performance.now() - this.clipStartAtMs;
    if (tapTimeMs < 0 || tapTimeMs > CLOCKWORK_HEARTS_TAP_WINDOW_MS) {
      return;
    }

    this.tapTimesMs.push(tapTimeMs);
    this.tapsText?.setText(`Taps: ${this.tapTimesMs.length}`);
    this.updateCalibrationPreview();
  }

  private startClip() {
    this.stopAudio();
    this.tapTimesMs = [];
    this.hasStarted = true;
    this.isFinished = false;
    this.clipStartAtMs = performance.now();
    this.tapsText?.setText("Taps: 0");
    this.estimateText?.setText("Estimated BPM: --");
    this.anchorText?.setText("Beat Offset: --");
    this.statusText?.setText("Tap in time with the song for 20 seconds.");
    this.countdownText?.setText("Window: 20.0s");

    const audio = new Audio(CLOCKWORK_HEARTS_AUDIO_SRC);
    audio.preload = "auto";
    audio.currentTime = 0;
    this.audioElement = audio;
    void audio.play().catch(() => {
      this.statusText?.setText("Playback is blocked. Click again to retry.");
      this.hasStarted = false;
      this.clipStartAtMs = undefined;
    });
  }

  private finishClip() {
    if (this.isFinished) {
      return;
    }

    this.isFinished = true;
    this.stopAudio();
    const calibration = this.computeCalibration();
    if (calibration) {
      saveClockworkHeartsTapCalibration(calibration);
      this.estimateText?.setText(`Estimated BPM: ${calibration.bpm.toFixed(1)}`);
      this.anchorText?.setText(`Beat Offset: ${Math.round(calibration.anchorMs)}ms`);
      this.statusText?.setText("Clip finished. Calibration saved. Press Enter to replay or Esc to return.");
    } else {
      this.statusText?.setText("Clip finished. Not enough stable taps to save calibration.");
    }
    this.countdownText?.setText("Window: complete");
  }

  private restartClip() {
    this.hasStarted = false;
    this.isFinished = false;
    this.clipStartAtMs = undefined;
    this.statusText?.setText("Click or press Space to start the 20-second clip.");
    this.countdownText?.setText("Window: 20.0s");
    this.estimateText?.setText("Estimated BPM: --");
    this.anchorText?.setText("Beat Offset: --");
    this.tapsText?.setText("Taps: 0");
  }

  private computeCalibration() {
    if (this.tapTimesMs.length < 4) {
      return undefined;
    }

    const sortedTapTimes = [...this.tapTimesMs].sort((left, right) => left - right);
    const intervals: number[] = [];
    for (let index = 1; index < sortedTapTimes.length; index += 1) {
      const interval = sortedTapTimes[index] - sortedTapTimes[index - 1];
      if (interval >= 280 && interval <= 1800) {
        intervals.push(interval);
      }
    }

    if (intervals.length < 2) {
      return undefined;
    }

    intervals.sort((left, right) => left - right);
    const median = intervals[Math.floor(intervals.length / 2)];
    let bpm = 60000 / median;
    while (bpm < 60) {
      bpm *= 2;
    }
    while (bpm > 180) {
      bpm /= 2;
    }

    const beatMs = 60000 / bpm;
    let sumX = 0;
    let sumY = 0;
    for (const tapTimeMs of sortedTapTimes) {
      const phase = ((tapTimeMs % beatMs) + beatMs) % beatMs;
      const angle = (phase / beatMs) * Math.PI * 2;
      sumX += Math.cos(angle);
      sumY += Math.sin(angle);
    }

    let angle = Math.atan2(sumY, sumX);
    if (angle < 0) {
      angle += Math.PI * 2;
    }

    return {
      bpm,
      anchorMs: (angle / (Math.PI * 2)) * beatMs,
      tapTimesMs: sortedTapTimes,
      recordedAt: new Date().toISOString(),
    } satisfies ClockworkHeartsTapCalibration;
  }

  private updateCalibrationPreview() {
    const calibration = this.computeCalibration();
    if (!calibration) {
      return;
    }

    this.estimateText?.setText(`Live BPM: ${calibration.bpm.toFixed(1)}`);
    this.anchorText?.setText(`Beat Offset: ${Math.round(calibration.anchorMs)}ms`);
  }

  private stopAudio() {
    this.audioElement?.pause();
    if (this.audioElement) {
      this.audioElement.currentTime = 0;
      this.audioElement.src = "";
      this.audioElement.load();
    }
    this.audioElement = undefined;
  }
}

const config = {
  type: Phaser.AUTO,
  width: WIDTH,
  height: HEIGHT,
  parent: "game-root",
  scene: [MainMenuScene, TapTempoScene, GameScene, LevelEditorScene],
};

new Phaser.Game(config);



























