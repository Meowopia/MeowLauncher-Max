Unicode true
RequestExecutionLevel user
Name "MeowLauncher Max"
Icon "..\src\assets\mrad.ico"
OutFile "..\reports\MeowLauncher-Max-Setup-preview.exe"
InstallDir "C:\Game\Mrad"
!addplugindir /x86-unicode "..\vendor\mrad-installer-ui"
Page custom SetupPage
Function SetupPage
  HideWindow
  NSIS-UI-Plugin::InitSetupUI "MeowLauncher Max" "${LAUNCHER_VERSION}" "Mrad Launcher" "320817738" "1"
  Pop $R8
  NSIS-UI-Plugin::SetInstallDirectory "$INSTDIR"
  NSIS-UI-Plugin::SetRequireSpace "1200000000" "0"
  GetFunctionAddress $0 PreviewInstall
  NSIS-UI-Plugin::BindButtonClickedEventToNsisFunc "setup" $0
  GetFunctionAddress $0 CloseSetup
  NSIS-UI-Plugin::BindButtonClickedEventToNsisFunc "close" $0
  NSIS-UI-Plugin::ShowSetupPage
  Quit
FunctionEnd
Function PreviewInstall
  NSIS-UI-Plugin::ShowInstallErrorTips "当前为安装界面预览，未写入安装文件。"
FunctionEnd
Function CloseSetup
  Quit
FunctionEnd
Section
SectionEnd
