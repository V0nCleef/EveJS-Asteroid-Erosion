# Asteroid Erosion 0.2.7 verification

This release adds only the EveJS 261223.2 Native compatibility
declaration, matching release checks and documentation. No publication is
requested. Runtime, configuration and client files are byte-identical to public
0.2.6, release source da61acd1f449840688e8145a7f71c497d865e2a1.

The supplied EveJS-261223.2.zip SHA-256 is
33c9794dd58407f16d9972de68eba634adb48c489ec5ecba51f2fe86b0b9d417.
It requires the same EVE client build 3724492 and Node ^26.13.1. The accompanying
release notes require the official game-data rebuild; no world/data migration
was attempted by this mod qualification.

The complete miningRuntimeState.js is unchanged from 261130.2. Both owned
functions retain their exact accepted hashes. The native login builder also
retains its accepted 261130.2 hash. No hash was added and no source guard was
weakened. Unknown source, duplicate attachment and changed packet shapes still
fail closed. The client's READY marker and menu API remain unchanged.

Native-source fixture checks cover ore/waste conservation, successive shrinking,
fixed-radius exclusions, cache-rebuild baseline retention, failed persistence,
repository reload, native tick/wire radius delivery, depletion/removal and login
composition. New actual-source fixtures exercise retained structure-view parks:
after native undock completion, radius updates reach the pilot and observer;
forgetting the retained park suppresses stale pilot updates while the other
observer continues. These use synthetic scenes/sessions and fake repositories.

The scene changes concern retained ballparks during structure undock. The
native terminal destruction/removal methods, radius action/wire codec, mining
math and cargo-commit boundary are unchanged. The native mining-drone recall
and TiDi fixes described upstream retain native ownership and are not rewritten.

This is offline qualification only. No server, listener, game database,
GridCheck engine or retail client was started. Actual 261223.2 startup,
full-process mining/restart, graphics/dust/finish styles, MODS-menu interaction,
combined-mod retail reconnect and simultaneous retail observers remain open.
Historical 261130.2 native/headless results belong to that earlier stack.

Declared backend remains Native. No new Linux/Wine/Proton or Docker runtime
coverage is claimed; Docker is not declared. Older version declarations,
Launcher API 1/minimum 1.0.69, menu API 1 and config.json preservation are kept.
The package's exact 13-file whitelist and paired updater metadata/checksums are
verified. No private references, test state or upstream source are packaged.
