Unicode true
RequestExecutionLevel user
Name "MeowLauncher Max"
Icon "..\src\assets\mrad.ico"
UninstallIcon "..\src\assets\mrad.ico"
OutFile "${OUTPUT_FILE}"
InstallDir "C:\Game\Mrad"
; Solid LZMA: measured on the 874 MB lean payload, the setup drops from
; 404.1 MiB (zlib) to 294.1 MiB. Installation is slower to unpack, so keep the
; dictionary bounded and verify with a silent install after changing it.
SetCompressor /SOLID lzma
SetCompressorDictSize 64
SetOverwrite on
; Installed launcher directory is version-less: Mrad Launcher, not a version id.
!define LAUNCHER_DIR "Mrad Launcher"
!include "LogicLib.nsh"
!include "FileFunc.nsh"
!addplugindir /x86-unicode "..\vendor\mrad-installer-ui"
Var Installing
Var InstallFailed
Var CreateShortcut
Var RequestedDirectory
Var StageDirectory
Var RetiringDirectory

; Remove only leftovers this product can own. Old installers used ns*.tmp in
; the install root for the previous-version backup; those dirs contain the
; product install marker. Our own staging lives in .mrad-installer and is
; always removable.
Function MeowCleanupRoot
  StrCmp $INSTDIR "" done
  RMDir /r "$INSTDIR\.mrad-installer"
  Delete "$INSTDIR\${LAUNCHER_DIR}\.mrad-installer-stage"
  FindFirst $0 $1 "$INSTDIR\ns*.tmp"
  loop:
    StrCmp $1 "" doneFind
    IfFileExists "$INSTDIR\$1\.mrad-launcher-install.ini" 0 next
    RMDir /r "$INSTDIR\$1"
    next:
    FindNext $0 $1
    Goto loop
  doneFind:
    FindClose $0
  done:
FunctionEnd

Function .onInit
  Call MeowCleanupRoot
FunctionEnd

Page custom SetupPage
Page instfiles
UninstPage uninstConfirm
UninstPage instfiles

Function SetupPage
  StrCpy $RequestedDirectory $INSTDIR
  HideWindow
  NSIS-UI-Plugin::InitSetupUI "MeowLauncher Max" "${LAUNCHER_VERSION}" "Mrad Launcher" "320817738" "1"
  Pop $R8
  NSIS-UI-Plugin::SetInstallDirectory "$RequestedDirectory"
  StrCpy $INSTDIR $RequestedDirectory
  NSIS-UI-Plugin::SetRequireSpace "${PAYLOAD_SIZE}" "0"
  GetFunctionAddress $0 BeginInstall
  NSIS-UI-Plugin::BindButtonClickedEventToNsisFunc "setup" $0
  GetFunctionAddress $0 OpenLauncher
  NSIS-UI-Plugin::BindButtonClickedEventToNsisFunc "open_launcher" $0
  NSIS-UI-Plugin::BindButtonClickedEventToNsisFunc "setup_open_launcher" $0
  GetFunctionAddress $0 CloseSetup
  NSIS-UI-Plugin::BindButtonClickedEventToNsisFunc "close" $0
  NSIS-UI-Plugin::ShowSetupPage
  Quit
FunctionEnd

Function BeginInstall
  StrCmp $Installing "1" done
  NSIS-UI-Plugin::GetInstallDirectory "0"
  Pop $INSTDIR
  NSIS-UI-Plugin::IsCreateDesktopShortcutEnabled
  Pop $CreateShortcut
  StrCpy $Installing "1"
  ; The page may have changed the root; clean leftovers there too.
  Call MeowCleanupRoot
  GetFunctionAddress $0 InstallFiles
  BgWorker::CallAndWait
  StrCpy $Installing "0"
  StrCmp $InstallFailed "1" failed
  NSIS-UI-Plugin::SetInstallProgress "1000" "1000" "1000"
  NSIS-UI-Plugin::NsisExtractFilesFinished
  Goto done
  failed:
  NSIS-UI-Plugin::ShowInstallErrorTips
  done:
FunctionEnd

Function InstallFiles
  StrCpy $InstallFailed "0"
  StrCpy $StageDirectory ""
  StrCpy $RetiringDirectory ""
  ; Only a new/empty directory or this product's existing installation is valid.
  StrCmp $INSTDIR "" failed
  ${GetRoot} "$INSTDIR" $1
  StrCmp $INSTDIR $1 failed
  StrCmp $INSTDIR "$1\" failed
  IfFileExists "$INSTDIR\${LAUNCHER_DIR}\.mrad-launcher-install.ini" ownInstallation
  ; Allow shared game/profile siblings, but never overwrite an unowned launcher directory.
  IfFileExists "$INSTDIR\${LAUNCHER_DIR}\*" failed validated
  ownInstallation:
  ReadINIStr $1 "$INSTDIR\${LAUNCHER_DIR}\.mrad-launcher-install.ini" "Product" "Name"
  StrCmp $1 "Mrad Launcher" 0 failed
  validated:
  ; Prepare on the same volume. The active version is not touched until verified.
  CreateDirectory "$INSTDIR"
  ${DriveSpace} "$INSTDIR" "/D=F /S=B" $0
  System::Int64Op $0 < ${PAYLOAD_SIZE}
  Pop $0
  StrCmp $0 "1" failed
  CreateDirectory "$INSTDIR\.mrad-installer"
  IfErrors failed
  GetTempFileName $StageDirectory "$INSTDIR\.mrad-installer"
  Delete "$StageDirectory"
  CreateDirectory "$StageDirectory"
  IfErrors failed
  FileOpen $0 "$StageDirectory\.mrad-installer-stage" w
  FileWrite $0 "Mrad Launcher staging"
  FileClose $0
  ClearErrors
  !include "${PAYLOAD_INCLUDE}"
  IfErrors failed
  InitPluginsDir
  SetOutPath "$PLUGINSDIR"
  File "/oname=verify-install.ps1" "verify-install.ps1"
  nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "$PLUGINSDIR\verify-install.ps1" -Stage "$StageDirectory"'
  Pop $0
  Pop $1
  StrCmp $0 "0" 0 failed
  WriteINIStr "$StageDirectory\.mrad-launcher-install.ini" "Product" "Name" "Mrad Launcher"
  WriteINIStr "$StageDirectory\.mrad-launcher-install.ini" "Product" "Version" "${LAUNCHER_VERSION}"
  WriteUninstaller "$StageDirectory\Uninstall Mrad Launcher.exe"
  IfErrors failed
  ; No full backup is retained. Move the old install aside on the same volume,
  ; put the verified staging in place, then delete the old directory.
  IfFileExists "$INSTDIR\${LAUNCHER_DIR}\*" 0 commit
  GetTempFileName $RetiringDirectory "$INSTDIR\.mrad-installer"
  Delete "$RetiringDirectory"
  Rename "$INSTDIR\${LAUNCHER_DIR}" "$RetiringDirectory"
  IfErrors failed
  commit:
  ClearErrors
  Rename "$StageDirectory" "$INSTDIR\${LAUNCHER_DIR}"
  IfErrors rollback
  StrCpy $StageDirectory ""
  Delete "$INSTDIR\${LAUNCHER_DIR}\.mrad-installer-stage"
  ; Commit succeeded. Delete the old copy now; if a running launcher holds its
  ; files, leave only a tiny marker for the next .onInit retry.
  StrCmp $RetiringDirectory "" cleanupDone
  ClearErrors
  RMDir /r "$RetiringDirectory"
  IfErrors cleanupPending
  StrCpy $RetiringDirectory ""
  Goto cleanupDone
  cleanupPending:
  FileOpen $0 "$INSTDIR\.mrad-install-cleanup-pending" w
  FileWrite $0 "$RetiringDirectory"
  FileClose $0
  cleanupDone:
  RMDir "$INSTDIR\.mrad-installer"
  CreateDirectory "$INSTDIR\Mrad Core"
  CreateDirectory "$INSTDIR\Mrad Client"
  CreateDirectory "$INSTDIR\AppData"
  IfErrors failed
  IfSilent updateShortcut
  StrCmp $CreateShortcut "1" 0 noShortcut
  updateShortcut:
  SetOutPath "$INSTDIR\${LAUNCHER_DIR}"
  CreateShortCut "$DESKTOP\Mrad.lnk" "$INSTDIR\${LAUNCHER_DIR}\Mrad Launcher.exe" "" "$INSTDIR\${LAUNCHER_DIR}\mrad.ico"
  noShortcut:
  Delete "$INSTDIR\.mrad-install-failed.json"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MradLauncher" "DisplayName" "MeowLauncher Max"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MradLauncher" "DisplayVersion" "${LAUNCHER_VERSION}"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MradLauncher" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MradLauncher" "UninstallString" '"$INSTDIR\${LAUNCHER_DIR}\Uninstall Mrad Launcher.exe"'
  SetErrorLevel 0
  Return
  rollback:
  ; New version could not be moved in; put the old directory back if possible.
  StrCmp $RetiringDirectory "" failed
  Rename "$RetiringDirectory" "$INSTDIR\${LAUNCHER_DIR}"
  IfErrors failed
  StrCpy $RetiringDirectory ""
  Goto failed
  failed:
  ; Never leave staged payload or a full old copy behind.
  StrCmp $StageDirectory "" noStage
  RMDir /r "$StageDirectory"
  StrCpy $StageDirectory ""
  noStage:
  StrCmp $RetiringDirectory "" noRetiring
  IfFileExists "$INSTDIR\${LAUNCHER_DIR}\*" 0 restoreRetiring
  RMDir /r "$RetiringDirectory"
  Goto noRetiring
  restoreRetiring:
  Rename "$RetiringDirectory" "$INSTDIR\${LAUNCHER_DIR}"
  IfErrors keepRetiring
  StrCpy $RetiringDirectory ""
  keepRetiring:
  noRetiring:
  RMDir "$INSTDIR\.mrad-installer"
  ; Small diagnostic marker only; no payload and no old-version copy.
  FileOpen $0 "$INSTDIR\.mrad-install-failed.json" w
  FileWrite $0 '{"product":"Mrad Launcher","stage":"InstallFiles","code":"install-failed"}'
  FileClose $0
  StrCpy $InstallFailed "1"
  SetErrorLevel 2
FunctionEnd

Function OpenLauncher
  StrCmp $InstallFailed "1" done
  IfFileExists "$INSTDIR\${LAUNCHER_DIR}\Mrad Launcher.exe" 0 done
  SetOutPath "$INSTDIR\${LAUNCHER_DIR}"
  Exec '"$INSTDIR\${LAUNCHER_DIR}\Mrad Launcher.exe"'
  Quit
  done:
FunctionEnd
Function CloseSetup
  StrCmp $Installing "1" done
  Quit
  done:
FunctionEnd

Function .onInstSuccess
  StrCmp $StageDirectory "" noStage
  RMDir /r "$StageDirectory"
  StrCpy $StageDirectory ""
  noStage:
  StrCmp $RetiringDirectory "" noRetiring
  ClearErrors
  RMDir /r "$RetiringDirectory"
  IfErrors keepRetiring
  StrCpy $RetiringDirectory ""
  Delete "$INSTDIR\.mrad-install-cleanup-pending"
  keepRetiring:
  noRetiring:
  RMDir "$INSTDIR\.mrad-installer"
FunctionEnd

Function .onInstFailed
  StrCmp $StageDirectory "" noStage
  RMDir /r "$StageDirectory"
  StrCpy $StageDirectory ""
  noStage:
  StrCmp $RetiringDirectory "" noRetiring
  RMDir /r "$RetiringDirectory"
  StrCpy $RetiringDirectory ""
  noRetiring:
  RMDir "$INSTDIR\.mrad-installer"
FunctionEnd

Function .onGUIEnd
  StrCmp $StageDirectory "" done
  RMDir /r "$StageDirectory"
  StrCpy $StageDirectory ""
  done:
FunctionEnd

Section
  IfSilent 0 done
  Call InstallFiles
  done:
SectionEnd

Function un.onInit
  ${GetParent} "$EXEDIR" $INSTDIR
FunctionEnd

Section "Uninstall"
  ReadINIStr $0 "$INSTDIR\${LAUNCHER_DIR}\.mrad-launcher-install.ini" "Product" "Name"
  StrCmp $0 "Mrad Launcher" 0 invalid
  ; Explicit packaged files only: preserve Core, profiles and user-added files.
  !include "${UNINSTALL_INCLUDE}"
  Delete "$INSTDIR\${LAUNCHER_DIR}\.mrad-launcher-install.ini"
  Delete "$INSTDIR\${LAUNCHER_DIR}\Uninstall Mrad Launcher.exe"
  RMDir "$INSTDIR\${LAUNCHER_DIR}"
  ReadRegStr $0 HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MradLauncher" "UninstallString"
  StrCmp $0 '"$EXEDIR\Uninstall Mrad Launcher.exe"' 0 keepRegistration
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MradLauncher"
  Delete "$DESKTOP\Mrad.lnk"
  keepRegistration:
  ; Preserve Mrad Core, Mrad Client and AppData, even when empty.
  RMDir "$INSTDIR"
  Goto done
  invalid:
  SetErrorLevel 2
  Abort
  done:
SectionEnd
