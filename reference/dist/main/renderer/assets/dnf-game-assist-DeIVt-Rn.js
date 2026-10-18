const r = "TnFlagUnavailable";
var s = ((e) => (
  (e.Success = "success"),
  (e.GameAccountNotBound = "game_account_not_bound"),
  (e.GameVersionNotMatch = "game_version_not_match"),
  e
))(s || {});
const a = [10],
  t = 50,
  l = 81,
  o = 88,
  n = {
    autoPickup: { enabled: !0, keyVk: 0 },
    dps: { enabled: !1, colorMode: "byProfession" },
    combo: {
      enabled: !0,
      hotkey: { ctrl: !1, shift: !1, alt: !1, keyVk: 0 },
      keys: [{ keyVk: o, intervalMs: 10, roleIds: [] }],
    },
    dualWindow: { enabled: !0, hotkey: { ctrl: !1, shift: !1, alt: !1, keyVk: 0 } },
    mouseAssist: {
      roleIds: [...a],
      click: { enabled: !0, leftEnable: !0, rightEnable: !0, clickMode: "doubleHold", intervalMs: t },
      fireLeft: { enabled: !0, hotkeyVk: 0, skillKeyVk: l, durationMs: 500 },
    },
    skillCombo: { enabled: !0, schemes: [] },
    screenshot: {
      enabled: !0,
      triggers: { primordialDrop: !0, enhance12: !0, amplify10: !0 },
      hotkey: { ctrl: !1, shift: !1, alt: !1, keyVk: 0 },
      savePath: "",
    },
    pureMode: { enabled: !1 },
  };
export { n as D, s as M, t as a, a as b, r as c };
