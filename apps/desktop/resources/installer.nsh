!include "StrFunc.nsh"
!ifdef BUILD_UNINSTALLER
  ${UnStrRep}
  !define VCStrRep '${UnStrRep}'
!else
  ${StrRep}
<<<<<<< 276e6b39d0472a10295f0ffa7f709aedad8ceeda
  !define VCStrRep '${StrRep}'
=======
  !define T3StrRep '${StrRep}'
  Var t3AppWasRunning
>>>>>>> 75eafc51f8e3bf5ac944c8716ae7b99e537fcdc8
!endif

!macro customAppRunningMessages
  !ifndef BUILD_UNINSTALLER
    StrCpy $t3AppWasRunning 1
  !endif
  Push $0
  Push $1
  ${If} $IsPowerShellAvailable == 0
<<<<<<< 276e6b39d0472a10295f0ffa7f709aedad8ceeda
    System::Call 'kernel32::SetEnvironmentVariable(t "VIBECODINGER_INSTALL_DIR", t "$INSTDIR")'
    nsExec::ExecToStack `"$PowerShellPath" -NoProfile -NonInteractive -C "Get-CimInstance -ClassName Win32_Process | Where-Object { $$_.ExecutablePath -and [IO.Path]::GetDirectoryName($$_.ExecutablePath) -eq $$env:VIBECODINGER_INSTALL_DIR } | ForEach-Object { [IO.Path]::GetFileNameWithoutExtension($$_.ExecutablePath) } | Where-Object { $$_ -in 'VibeCodinger (Alpha)', 'VibeCodinger (Beta)', 'VibeCodinger (Nightly)' } | Select-Object -First 1 | ForEach-Object { [Console]::Write($$_) }"`
=======
    System::Call 'kernel32::SetEnvironmentVariable(t "T3CODE_INSTALL_DIR", t "$INSTDIR")'
    nsExec::ExecToStack /TIMEOUT=${POWERSHELL_TIMEOUT_MS} `"$PowerShellPath" -NoProfile -NonInteractive -C "Get-CimInstance -ClassName Win32_Process | Where-Object { $$_.ExecutablePath -and [IO.Path]::GetDirectoryName($$_.ExecutablePath) -eq $$env:T3CODE_INSTALL_DIR } | ForEach-Object { [IO.Path]::GetFileNameWithoutExtension($$_.ExecutablePath) } | Where-Object { $$_ -in 'T3 Code (Alpha)', 'T3 Code (Beta)', 'T3 Code (Nightly)' } | Select-Object -First 1 | ForEach-Object { [Console]::Write($$_) }"`
>>>>>>> 75eafc51f8e3bf5ac944c8716ae7b99e537fcdc8
    Pop $0
    Pop $1
    System::Call 'kernel32::SetEnvironmentVariable(t "VIBECODINGER_INSTALL_DIR", p 0)'
    ${If} $0 == 0
      ${If} $1 == "VibeCodinger (Alpha)"
      ${OrIf} $1 == "VibeCodinger (Beta)"
      ${OrIf} $1 == "VibeCodinger (Nightly)"
        ${VCStrRep} $appRunningMessage $appRunningMessage "${PRODUCT_NAME}" $1
        ${VCStrRep} $appClosingMessage $appClosingMessage "${PRODUCT_NAME}" $1
        ${VCStrRep} $appCannotBeClosedMessage $appCannotBeClosedMessage "${PRODUCT_NAME}" $1
      ${EndIf}
    ${EndIf}
  ${EndIf}
  Pop $1
  Pop $0
!macroend

!macro customInstall
  !ifndef DO_NOT_CREATE_START_MENU_SHORTCUT
    ${IfNot} ${FileExists} "$newStartMenuLink"
      !insertmacro createMenuDirectory
      CreateShortCut "$newStartMenuLink" "$appExe" "" "$appExe" 0 "" "" "${APP_DESCRIPTION}"
      ClearErrors
      WinShell::SetLnkAUMI "$newStartMenuLink" "${APP_ID}"
    ${EndIf}
  !endif

  # The template relaunches after a silent install only with --force-run, which WinGet does not pass.
  ${If} ${Silent}
  ${AndIfNot} ${isForceRun}
  ${AndIf} $t3AppWasRunning == 1
    HideWindow
    ${StdUtils.ExecShellAsUser} $0 "$launchLink" "open" ""
  ${EndIf}
!macroend
