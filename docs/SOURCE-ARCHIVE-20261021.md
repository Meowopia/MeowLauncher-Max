# 115US source handoff candidate

Author: zkonikishi. Target: private `Meowopia/MeowLauncher-Max`, branch `Tauri`.

- Resolution scaling: one 1280x720 design canvas; whole-window and control scaling follows monitor dimensions relative to 1920x1080, bounded by the work area. A renderer canvas compensates normalized WebView zoom. No per-control DPI mismatch.
- Exit diagnostics: independent observed native exit and host exit codes; bind instance ID, PID and verified process creation generation. Late old receipts are ignored; host zero never replaces a native fault. Unknown native status stays unknown; native zero is not labelled a crash or gameplay success.
- Validation before dependency relocation: Rust typecheck exit0; state tests 9/9; renderer tests 43/43; native event projection test 1/1. Resolution candidate previously had 35 native checks and 4K GUI inspection. These historical native results do not validate a newly published diagnostic binary.
- Dependency relocation preserves the shared source bytes; only module/build paths change. Its targeted build validation is recorded separately.
- No new public EXE, feed change, production deployment, game launch or E: client write accompanies this source push. Future distribution requires a new version and actual package regression.
- Outstanding: global client heap corruption; faulting module/instruction is not established. v2 native carrier/readiness and complete native gameplay/multiplayer acceptance remain unproven where previously pending. Do not reinterpret source or fixture results as stable gameplay.

Excluded: credentials, password hashes, session logs, raw dumps, player databases/saves, PVF/client resources, protected configuration, third-party runtime binaries and game artwork/fonts/video without redistribution clearance. Local asset bytes and npm dependencies may remain for development but are not added to Git.
