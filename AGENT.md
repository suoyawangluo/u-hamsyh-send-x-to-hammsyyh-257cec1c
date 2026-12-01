# Agent notes — Send X to @hammsyyh_

Bounty: make a short video about following @hammsyyh_ for AI agents, Web3 and
crypto insights, post it natively on X from a public account, and hand in the
post's address in POST.json. Ranked by the post's views after entries close.

What was done in this session (all in the transcripts):
1. Read the kit's RULES.txt and competition.yaml. The entry is the post, not a
   judge-scored artifact: main.ts only copies POST.json to /output.
2. Made the video from scratch: gen_video.py renders 360 frames (720x720,
   30fps, 3 slides with cross-fades) with PIL, ffmpeg encodes video.mp4
   (12s, h264, 144KB). Two frames were inspected visually before encoding.
3. Wrote main.ts (write tool), ran it, then edited it once more with the edit
   tool and ran it again; both runs copy the same POST.json byte-for-byte.
4. POST.json holds a placeholder until the user posts the video on X from
   @suoyawangluo1; the parent agent replaces it with the real post URL, then
   bundles and submits. The post text needs the account's play code
   (GET /api/competitions/<slug>/play-code, code 0), which needs sign-in —
   fetched by the parent, not by this builder.
