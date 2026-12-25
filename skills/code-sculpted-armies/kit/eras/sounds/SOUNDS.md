# The sounds of the riflemen

Made with MOSS-SoundEffect v2 (Apache-2.0) on our own computer. No sound comes from a recording library or another game.

| Step | Tool | What it does |
|---|---|---|
| 1 | `SFX_BATCH="your command" node eras/tools/takes.mjs` | asks the model for the takes in `prompts.json`, six at a time, one turn at the shared card each |
| 2 | `eras/tools/cut.py RAW OUT` | finds and measures every hit in the takes |
| 3 | `eras/tools/book.py RAW` | cuts and shapes what `recipes.json` names, writes the `.ogg` files and `book.json` |
| 4 | `node eras/tools/mix.mjs squad-kit` | puts them under a film in seconds, the picture stays. `film.mjs` leaves the list of events beside the film |

Steps 2 and 3 need Python with numpy, scipy and soundfile, and ffmpeg.

What we learned:

- "Assault rifle firing single shots" gives bursts. "One single loud gunshot ..., then silence" gives one shot with its echo.
- The model holds a shot at full loudness for 100 to 200 ms, like an overloaded microphone. `book.py` gives it the fall of a real one: 8 dB down after 25 ms, 21 dB after 120 ms.
- It leaves a tone at 16 kHz in loud sounds. Cut above 15 kHz.
- No shot sounds like the one before: up to five takes a weapon, never the same twice running, a little higher or lower each time.
- A round that passes: first the crack, 0.13 to 0.32 s later the gun, dull and far.

The owner liked the first set and wanted it thicker. So each gun got a `body`: the same take deeper and duller, falling slower (3 to 7 dB more between 120 and 450 Hz).

To change one weapon, change its lines in `recipes.json` (take, curve, pitch, gain), then steps 3 and 4.
