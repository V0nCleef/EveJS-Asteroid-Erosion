"use strict";

const { isOreAsteroid, radiusForState } = require("./radius");

function createRuntime({ config, active = () => true, buildRadiusPayload, buildSendOptions, canReceive, isReady, warn = () => {} }) {
  const metrics = { resized: 0, published: 0, queued: 0 };
  // Native cache rebuilds can retain a dungeon entity but recapture its current
  // radius as the baseline. Remember only this runtime's own presentation on
  // that exact object, so it cannot become the original radius a second time.
  const presented = new WeakMap();
  return {
    metrics,
    present(entity, state) {
      // Authored mission rocks can intentionally retain their native size.
      if (!active() || !isOreAsteroid(entity, state) || entity.miningFixedRadius === true) return;
      const previous = presented.get(entity);
      if (previous && Number(state.originalRadius) === previous.radius &&
          Number(state.originalQuantity) === previous.quantity &&
          Number(state.yieldTypeID) === previous.yieldTypeID) {
        state.originalRadius = previous.originalRadius;
      }
      const radius = radiusForState(state, config);
      if (radius !== null && state.remainingQuantity > 0) {
        entity.radius = radius;
        presented.set(entity, {radius, originalRadius: Number(state.originalRadius),
          quantity: Number(state.originalQuantity), yieldTypeID: Number(state.yieldTypeID)});
      }
    },
    publish(scene, entity, state, previousRadius, options = {}) {
      if (!active() || !isOreAsteroid(entity, state) || entity.miningFixedRadius === true || state.remainingQuantity <= 0 || options.broadcast === false) return;
      if (!Number.isFinite(entity.radius) || Math.abs(entity.radius - previousRadius) < 0.000001) return;
      // 261028.1 owns stamps and recipients in the native tick history. Queue
      // once for the Ball; routing after the bubble update handles arrivals,
      // departures, SetState readiness and missed-batch recovery.
      if (typeof scene?.queueBallHistory === "function") {
        metrics.resized += 1;
        try {
          const stamp = scene.queueBallHistory(entity, [{
            payload: buildRadiusPayload(entity.itemID, entity.radius),
          }]);
          if (stamp !== false && stamp !== null) metrics.queued += 1;
        } catch (error) { warn(error); }
        return;
      }
      if (!(scene?.sessions instanceof Map) || typeof scene.sendDestinyUpdates !== "function") return;
      metrics.resized += 1;
      // Static balls need explicit materialization checks: the native movement
      // broadcast treats unknown/non-dynamic balls as globally deliverable.
      for (const session of scene.sessions.values()) {
        if (!isReady(session) || !canReceive(scene, session, entity)) continue;
        try {
          const stamp = scene.getCurrentSessionDestinyStamp(session);
          const sent = scene.sendDestinyUpdates(session, [{
            stamp, payload: buildRadiusPayload(entity.itemID, entity.radius),
          }], false, buildSendOptions());
          if (sent !== false && sent !== null) metrics.published += 1;
        } catch (error) { warn(error); }
      }
    },
  };
}

module.exports = { createRuntime };
