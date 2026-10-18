var i = ((n) => (
    (n[(n.Success = 0)] = "Success"),
    (n[(n.ThirdErr = 2)] = "ThirdErr"),
    (n[(n.Timeout = 3)] = "Timeout"),
    (n[(n.ErrFileOp = 4)] = "ErrFileOp"),
    (n[(n.ErrNoCheckResult = 5)] = "ErrNoCheckResult"),
    (n[(n.ErrNoNewVersion = 6)] = "ErrNoNewVersion"),
    (n[(n.ErrUpgraderNotReady = 7)] = "ErrUpgraderNotReady"),
    (n[(n.ErrGrayInfoLack = 8)] = "ErrGrayInfoLack"),
    (n[(n.ErrAnotherInstanceRunning = 9)] = "ErrAnotherInstanceRunning"),
    (n[(n.Busy = 100)] = "Busy"),
    (n[(n.Unknown = 101)] = "Unknown"),
    n
  ))(i || {}),
  E = ((n) => ((n[(n.Diff = 1)] = "Diff"), (n[(n.Dolphin = 2)] = "Dolphin"), n))(E || {}),
  u = ((n) => (
    (n[(n.startUpgrade = 0)] = "startUpgrade"),
    (n[(n.showUpgradeWindow = 1)] = "showUpgradeWindow"),
    (n[(n.openNewVersionLauncher = 2)] = "openNewVersionLauncher"),
    n
  ))(u || {});
export { E as L, u as S, i as U };
