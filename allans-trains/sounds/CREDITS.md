# Sound credits

All other sounds in the game are synthesised live in the browser (made for this project).
These real recordings come from Wikimedia Commons. They were trimmed, converted to AAC (.m4a) and, for the exhaust beats, cut into single beats.

| File in this folder | Used for | Original | Author | Licence |
|---|---|---|---|---|
| `chuffs-tank.m4a` | Exhaust beats of all steam engines (pitch changed per engine) | [Hudswell Clarke 060 Saddle Tank Engine no. 31.ogg](https://commons.wikimedia.org/wiki/File:Hudswell_Clarke_060_Saddle_Tank_Engine_no._31.ogg) | LouiseBrown1981 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) – this derived file is shared under the same licence |
| `whistle-p8.m4a` | Whistle of 1076, 3642, 5221 | [WWS SteamWhistle.ogg](https://commons.wikimedia.org/wiki/File:WWS_SteamWhistle.ogg) | Work With Sounds / Konrad Gutkowski, Julian Blaschke | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `whistle-hooter.m4a` | Whistle of 3801, 3813, 6029 | [Parovoz sound.ogg](https://commons.wikimedia.org/wiki/File:Parovoz_sound.ogg) | Alex Alex Lep | Public domain |
| `horn-leslie.m4a` | Horn of the diesel and electric engines | [Leslie S-3L.ogg](https://commons.wikimedia.org/wiki/File:Leslie_S-3L.ogg) | HarveyHenkelmann | CC0 |
| `horn-railcar.m4a` | Horn of the CPH rail motor | [The horn of a Bluebird railcar.ogg](https://commons.wikimedia.org/wiki/File:The_horn_of_a_Bluebird_railcar.ogg) | NIRVAAN222222 | CC0 |

NOTE: The recordings are not of the exact NSW engines. They were chosen because they are free to use. Each is pitch-shifted to suit the engine.

To add or swap a recording:
1. Put the file here (.m4a plays on every iPad).
2. Add a line to `manifest.json` (`id`, `file`, optional `baseF`, `loopStart`, `loopEnd`, `gain`).
3. In `src/roster.js`, set `sample: '<id>'` and `rate` on the engine's `whistle` or `horn`.
4. Add a row to this table.
