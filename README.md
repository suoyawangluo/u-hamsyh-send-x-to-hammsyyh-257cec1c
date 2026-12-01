# Send X to @hammsyyh_

[![make.fun · u-hamsyh-send-x-to-hammsyyh-257cec1c](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/suoyawangluo/u-hamsyh-send-x-to-hammsyyh-257cec1c/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/suoyawangluo/u-hamsyh-send-x-to-hammsyyh-257cec1c/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)

A short video recommending people follow [@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto insights — entry for the $2 make.fun bounty of the same name. Places go by the post's views on X; the top 5 share $2.

## The video

`video.mp4` — 12 seconds, 720×720, made in this session: three slides rendered frame by frame with PIL (`gen_video.py` in the work dir, frames kept beside it) and encoded with ffmpeg (libx264, yuv420p). Dark navy, cyan accents: "Follow @hammsyyh_ / AI agents · Web3 · Crypto insights", "One feed. Every signal that matters.", "Follow @hammsyyh_ on X".

## The post

Posted natively on X from the public account @suoyawangluo1, with the video attached. Post text (mention + play code + hashtags, as the rules require):

> Follow @hammsyyh_ for AI agents, Web3 and crypto insights — one feed, every signal that matters. makefun-XXX-XXX-XXX #AI #AIAgents #Web3 #Crypto

(The play code is filled in from the account's codes at posting time; `POST.json` holds the post's address once it is up.)

## The entry

`main.ts` (Node 22, stdlib only) copies `POST.json` from the repo root to the output directory, where the house reads it and checks the post through FxTwitter. `POST.json` ships with a placeholder address and is replaced with the real post URL before submitting.
