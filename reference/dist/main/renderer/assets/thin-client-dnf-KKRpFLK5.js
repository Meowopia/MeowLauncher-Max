var o = ((e) => (
    (e.GetRequiredDiskSpace = "getRequiredDiskSpace"),
    (e.GetDownloadPackageSize = "getDownloadPackageSize"),
    (e.GetDownloadState = "getDownloadState"),
    (e.GetDownloadedFileSize = "getDownloadedFileSize"),
    (e.GetHotspotDownloadPackageSize = "getHotspotDownloadPackageSize"),
    (e.GetExtensionDownloadPackageSize = "getExtensionDownloadPackageSize"),
    (e.GetDownloadedFileList = "getDownloadedFileList"),
    (e.StartInstall = "startInstall"),
    (e.StartUpgrade = "startUpgrade"),
    (e.StartFix = "startFix"),
    (e.Pause = "pause"),
    (e.Resume = "resume"),
    (e.CancelDownload = "cancelDownload"),
    (e.CleanupThinClientProcess = "cleanupThinClientProcess"),
    (e.SetMicroDownloadSpeedLimit = "setMicroDownloadSpeedLimit"),
    (e.SetMicroInGameDownloadSpeedLimit = "setMicroInGameDownloadSpeedLimit"),
    (e.IsDownloadCenterAvailable = "isDownloadCenterAvailable"),
    (e.GetResourceLabelList = "getResourceLabelList"),
    (e.SetResourceDownloadPriority = "setResourceDownloadPriority"),
    (e.SetSelectedDownloadLabels = "setSelectedDownloadLabels"),
    (e.DeleteResource = "deleteResource"),
    e
  ))(o || {}),
  a = ((e) => (
    (e.Idle = "idle"),
    (e.Downloading = "downloading"),
    (e.Paused = "paused"),
    (e.HotspotResourcesCompleted = "hotspot-resources-completed"),
    (e.OptionalResourcesPendingDownload = "optional-resources-pending-download"),
    (e.OptionalResourcesCompleted = "optional-resources-completed"),
    (e.Queued = "queued"),
    e
  ))(a || {}),
  d = ((e) => (
    (e.INSTALL_PROGRESS = "install-progress"),
    (e.INSTALL_RESULT = "install-result"),
    (e.UPGRADE_PROGRESS = "upgrade-progress"),
    (e.UPGRADE_RESULT = "upgrade-result"),
    (e.EXTENSION_UPGRADE_COMPLETE = "extension-upgrade-complete"),
    (e.FIX_PROGRESS = "fix-progress"),
    (e.FIX_RESULT = "fix-result"),
    (e.DOWNLOAD_CENTER_DOWNLOAD_PROGRESS = "download-center-download-progress"),
    (e.DOWNLOAD_CENTER_DOWNLOAD_RESULT = "download-center-download-result"),
    (e.DOWNLOAD_CENTER_DELETE_RESULT = "download-center-delete-result"),
    (e.DOWNLOAD_AUTO_PAUSE = "download-auto-pause"),
    (e.DOWNLOAD_AUTO_RESUME = "download-auto-resume"),
    e
  ))(d || {}),
  r = ((e) => (
    (e.OtherGameRunning = "other-game-running"),
    (e.InGamePaused = "in-game-paused"),
    (e.ExtensionUpdateDonePaused = "extension-update-done-paused"),
    (e.GameLaunchFailed = "game-launch-failed"),
    (e.OptionalResourcesDownloadDonePaused = "optional-resources-download-done-paused"),
    e
  ))(r || {}),
  p = ((e) => ((e.Extension = "extension"), (e.Hotspot = "hotspot"), (e.Full = "full"), e))(p || {}),
  t = ((e) => (
    (e.Pending = "pending"),
    (e.Downloading = "downloading"),
    (e.Paused = "paused"),
    (e.Completed = "completed"),
    (e.Canceled = "canceled"),
    (e.Deleting = "deleting"),
    e
  ))(t || {});
const g = 5;
var l = ((e) => ((e.UserCanceled = "user-canceled"), (e.VersionUpdateDetected = "version-update-detected"), e))(
  l || {},
);
export { l as C, g as D, a as T, o as a, d as b, r as c, t as d, p as e };
