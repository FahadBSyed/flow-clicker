#!/usr/bin/env python3

import struct
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
MIDI_PATH = ROOT / "clockwork-hearts.midi"
OUTPUT_PATH = ROOT / "levels" / "clockwork-hearts-midi-data.js"
SONG_DURATION_MS = 390_949


def read_vlq(buffer: bytes, pos: int) -> tuple[int, int]:
    value = 0
    while True:
        byte = buffer[pos]
        pos += 1
        value = (value << 7) | (byte & 0x7F)
        if (byte & 0x80) == 0:
            return value, pos


def parse_midi_note_ons(path: Path) -> list[tuple[int, int, int]]:
    data = path.read_bytes()
    pos = 0

    if data[pos:pos + 4] != b"MThd":
        raise ValueError("Invalid MIDI header")

    header_length = struct.unpack(">I", data[pos + 4:pos + 8])[0]
    midi_format, track_count, _division = struct.unpack(">HHH", data[pos + 8:pos + 14])
    if midi_format not in (0, 1):
        raise ValueError(f"Unsupported MIDI format: {midi_format}")
    pos = 8 + header_length

    note_ons: list[tuple[int, int, int]] = []
    track_end_tick = 0

    for _ in range(track_count):
        if data[pos:pos + 4] != b"MTrk":
            raise ValueError("Invalid MIDI track header")

        track_length = struct.unpack(">I", data[pos + 4:pos + 8])[0]
        track = data[pos + 8:pos + 8 + track_length]
        pos += 8 + track_length

        track_pos = 0
        absolute_tick = 0
        running_status = None

        while track_pos < len(track):
            delta, track_pos = read_vlq(track, track_pos)
            absolute_tick += delta
            track_end_tick = max(track_end_tick, absolute_tick)

            status = track[track_pos]
            if status < 0x80:
                if running_status is None:
                    raise ValueError("Encountered MIDI running status with no prior status byte")
                status = running_status
            else:
                track_pos += 1
                running_status = status

            if status == 0xFF:
                meta_type = track[track_pos]
                track_pos += 1
                meta_length, track_pos = read_vlq(track, track_pos)
                track_pos += meta_length
                if meta_type == 0x2F:
                    break
                continue

            if status in (0xF0, 0xF7):
                sysex_length, track_pos = read_vlq(track, track_pos)
                track_pos += sysex_length
                continue

            event_type = status & 0xF0
            if event_type in (0x80, 0x90, 0xA0, 0xB0, 0xE0):
                note = track[track_pos]
                velocity = track[track_pos + 1]
                track_pos += 2
                if event_type == 0x90 and velocity > 0:
                    note_ons.append((absolute_tick, note, velocity))
                continue

            if event_type in (0xC0, 0xD0):
                track_pos += 1
                continue

            raise ValueError(f"Unsupported MIDI event: 0x{status:02X}")

    if track_end_tick <= 0:
        raise ValueError("No MIDI timing data found")

    scaled_notes: list[tuple[int, int, int]] = []
    for tick, note, velocity in note_ons:
        time_ms = round((tick / track_end_tick) * SONG_DURATION_MS)
        scaled_notes.append((time_ms, note, velocity))

    scaled_notes.sort(key=lambda entry: (entry[0], entry[1], entry[2]))
    return scaled_notes


def main() -> None:
    notes = parse_midi_note_ons(MIDI_PATH)
    payload = ",".join(f"[{time_ms},{note},{velocity}]" for time_ms, note, velocity in notes)
    OUTPUT_PATH.write_text(
        f"window.FLOW_CLICKER_CLOCKWORK_HEARTS_MIDI_NOTES = [{payload}];\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(notes)} notes to {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
