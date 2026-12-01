# Asteroid Erosion 0.2.6 candidate verification

Qualified locally on 1 December 2026 for EveJS 261130.2 Native, Node 26.13.1,
EVE 24.02 build 3724492 and CCP SDE archive 3720952. Base: public 0.2.5,
commit f84f4034545118cbe69766a578f1e4daf0445568. No publication is implied.

261130.2 changes its native login builder by removing gameplay-owned synchronous
account flushes. The old exact-source guard correctly refuses that new source.
This candidate adds only the reviewed stock hash and its exact GridCheck
client-agent variant. Unknown source still fails closed, including source with
a valid marker but different bytes. The native expression envelope, integer-zero
signature, staff-health role gate and outgoing packet hook retain their ABI.
No synchronous flushes are reintroduced.

Client, radius-math, source-hook and configuration files remain byte-identical
to 0.2.5. Older version declarations remain. The reviewed mining hooks are unchanged despite
other native persistence helpers changing. Native grouped saves now own disk
durability. The new scene routing supports eligible docked structure viewers;
focused actual-source checks cover ready, failed and released viewers. The
native terminal asteroid effect and removal boundary remain unchanged.

An isolated Windows Native schema-36 server uses GridCheck 0.3.6 at upstream
b413bc29172e818a167ea225245051a769e306a7, with the existing flat-warp adapter
5f14f80b04416d47d8194ba80dde91b101938f69. A separate QA plugin projects native
ore state and calls the allowed CmdMineRepeatedly gateway method. It does not
write mining state or simulate a retail model. This plugin is not in the mod ZIP.

Actual headless laser cycles on a finite 333-unit mission rock produce
333 -> 255 -> 177 stock and 500 -> 457.441244959 -> 405.022996086 metre radii.
A full cold server restart preserves the 177 remainder, reconstructed radius,
156 cargo and both ledger entries. Two real mining drones consume the remaining
177 units; depletion, 333 cargo and all four ledger entries survive another
cold restart. SQLite quick_check passes with zero foreign-key violations.

A fresh rock mined concurrently by a native Civilian Miner and one Mining
Drone I produces separate 78- and 156-unit deliveries: 333 -> 255 -> 99 stock,
500 -> 457.441244959 -> 333.708286780 metre radii. Cargo and durable ledger
conserve the extracted ore. The first two-drone partial-stock scenario timed
out because both drones depleted its small fixture in one tick; the corrected
single-drone scenario passes. That failed expectation is retained as evidence.

Native reset/re-entry exposed a second issue: a surviving mission entity's
already-shrunken radius was recaptured as its original when the native cache
was rebuilt. The runtime now remembers its own presentation in a WeakMap keyed
by that exact entity object, repairing only a matching recapture with unchanged
ore identity and original quantity. A replacement entity owns its fresh baseline.
No ore quantities, save schemas, source guards or native reset policy change.
Focused actual-source checks reproduce the old double shrink and cover repeated
cache rebuilds, fresh objects with reused IDs and a changed ore identity.
The fixed native server retains exactly 99 units and a 333.708286780 metre
radius through two real resets and warp departure/re-entry. A final fixed-code
laser/drone run passes 99 -> 21 -> 0 stock and native terminal removal; after
the drone's return delivery, both finite rocks total 666 cargo with matching
durable ledger entries. Natural-belt mining also shrinks correctly; explicit
native reset restores that belt's full stock and original radius.

Native-source regression fixtures cover 261115.2 and 261130.2: ore and waste,
fixed-radius mission rocks, failed persistence, repository reload, two-observer
tick delivery through native wire encoding, gas/ice exclusions, removal and
login composition. Synthetic repositories do not establish native disk durability;
the headless cold-restart checks above provide that separate evidence.
Final fixture results: 40 checks pass on 261130.2 and 37 on 261115.2; three
historical installation checks are skipped on each. Client replay passes 42
checks per client build, plus three native-release and twelve settings checks.
The ten packaging-contract checks pass. An isolated rerun resolves a concurrent
test-fixture scratch-path collision; this required no additional product change.

The exact shipped 3724492 code archive was compared with 3396210 across 21
selected modules. Asteroid assembly/model scaling, the relevant dispatch APIs
and Carbon UI controls remain compatible. Native release adds global-object
cleanup; native DISSOLVE remains effect 2 with 33-second timing. The dust
resource is byte-identical across builds and matches both resource indexes.
Controlled client effects/preferences and menu replays use converted native
methods and fake engine/model/scene objects.

Headless GridCheck records native mining effects, destruction and ball removal,
but its client model does not execute retail SetBallRadius/model scaling.
Actual 3724492 rendering, all four finish styles, dust appearance, MODS-menu
interaction and combined-mod retail reconnect remain unverified for this target.
The shared menu requires the Launcher's bootstrap. Linux/Wine/Proton and Docker
have no new runtime proof; the manifest declares Native only. Earlier runtime
results apply to their earlier stack.

The release builder validates the exact 13-file ZIP whitelist, matching updater
sidecar, stable version, checksums, config preservation and menu contract.
No private source, QA plugin, client archive or test state is packaged. Updating
preserves config.json and per-character visual preferences; no mod save migration
is required. Close EVE and stop the server before any later approved installation.
