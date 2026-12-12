# Hungry Vivu 2.0 sound (piece P6)

Made on 2026-12-11 with ElevenLabs, in the web app, on Nik's paid Starter plan. Everything here ships with the game: the game never calls ElevenLabs or any other service while a child plays. The build copies this folder beside the script (dist/audio, site/audio) and carries manifest.json's numbers inside the script.

| Path | What it is |
|---|---|
| voice/ | 666 clips, one for each line in learning/lists/clips.csv and named as there. A line the game says is made of one clip or of two ("Yes!" and "Seven!"): learning/src/clips.mjs works out which. Voice: Clara (ElevenLabs), model Eleven v4, warm and slow, numbers said as words, letters by their names. MP3, mono, 64 kbps, 44.1 kHz; each levelled to -16 LUFS (BS.1770) with true peaks under -1 dBTP. 21 minutes, 10.6 MB. |
| sfx.mp3 | The effects in one sprite, 27 s, mono, 112 kbps: press (2 takes), thud (2), pop (3), fall (2), squeak (2), card (2), tick, halo (2), puff, rise, the marimba bar tuned to the ten notes of the meal scale (C5 D5 E5 G5 A5 C6 D6 E6 G6 A6) and the small bell tuned to C6 D6 E6 G6 A6 C7 D7 E7 G7. A sync click at 50 ms lets the game find every sound to the sample whatever a browser's MP3 decoder adds. |
| music/ | The four beds, one per sky: morning (ukulele and whistle, 96 bpm, 50 s loop), day (marimba and plucked strings, 104 bpm, 34.6 s), dusk (soft electric piano, 84 bpm, 34.3 s), night (music box, 60 bpm, 36 s). All in C major. MP3 stereo 96 kbps, each levelled to -28 LUFS. Each file holds half a second of the loop's end before it and of its start after it, so the loop is seamless wherever the decoder puts the file's start. |
| manifest.json | Each clip's length in seconds, where each effect sits in the sprite, and where each bed loops. |
| (built) voice-bundles/ | The build also joins the 666 clips, byte for byte, into seven files (common, number, sum, take, letter, sound, word) in dist/audio and site/audio, for a host that caps how many files a site may hold. The review page reads those (`audio: { voice: 'bundles' }`); by default the game reads voice/ and turns to the bundles only if voice/ is missing. |

Vivu's own sounds (chomp, yum, hmm, giggle, yawn, snore, murmur) are not here: they are made in the browser by src/audio.mjs, as in P3. So is a stand-in for every sound here, played until its file has loaded and on a page that ships the script without this folder.

## How it was made

- Voice: the lines of clips.csv with their numbers written as words (14,036 characters), in two ElevenLabs Studio projects of 333 chapters each (a project holds at most 500), one chapter per clip; model Eleven v4, text normalisation off, voice Clara (picked by Nik from three voices saying the same five lines). Exported as WAV chapters, then trimmed, given a gentle compressor and levelled. Every clip was checked for length against its words and for long gaps; none was missing or odd.
- Effects: ElevenLabs Sound Effects, 4 takes for each of 14 prompts (mouth, rubber and wood; no synth zaps, no buzzer). The best take of each was chosen from its spectrogram and cut to one event; the marimba bar (C4 in the take) and the bell (E7) were retuned by resampling to every note the game plays (within 6 cents). Levels keep the balance the P3 stand-ins had in play, 4 dB lower, so the effects sit under the voice.
- Music: Eleven Music, 2 takes per bed, instrumental. The take in C major at the bed's tempo was chosen; the loop was found where the music matches itself best, aligned to the sample and joined with a one-beat crossfade.
- The tools are in hungry-vivu-2.0-sound/tools (hvaudio.py: loudness, trimming, levelling; voice_batch.py; make_sfx.py; make_loops.py; make_manifest.py). Rebuild this folder with make_manifest.py, then run tools/build.mjs.

## What the licences allow (read 2026-12-11)

- A paid ElevenLabs plan includes a commercial licence, and content made while the plan was paid may be used commercially for good. The plan was paid when all of this was made.
- Sound effects may be used commercially in a game or an app as part of it, not handed out as separate sound files or as a sound library. They ship inside one sprite, inside the game.
- Music (Eleven Music terms of 9 October 2026): the Starter plan allows commercial use online and offline except in film, TV, radio and "Studio Games". An indie game, one with lifetime revenue under $500,000 from a developer whose games made under $1 million in the last financial year, is not a Studio Game. If Hungry Vivu ever passes either line, there are 60 days to move to a plan that covers Studio Games or to stop using the music (copies already handed out may stay). No credit line is needed on Starter. The music may not be streamed or sold on its own.
