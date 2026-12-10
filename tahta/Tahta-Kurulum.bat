@echo off
title Tahta Kilidi Kurulumu - Baris Ogretmen
set "D=%LOCALAPPDATA%\TahtaKilit"
set "KAYNAK=%~f0"
if not exist "%D%" mkdir "%D%"
echo.
echo   ==========================================
echo     TAHTA KILIDI KURULUMU  (Baris Ogretmen)
echo   ==========================================
echo.
echo   Kilit ekranindaki X dugmesi icin bir CIKIS SIFRESI belirleyin.
echo   (QR ile acmak icin sifre gerekmez; sifre yalniz X icindir.)
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$t=[IO.File]::ReadAllText($env:KAYNAK); $i=$t.IndexOf('###'+'AJAN###'); [IO.File]::WriteAllText((Join-Path $env:D 'ajan.ps1'), $t.Substring($i), (New-Object Text.UTF8Encoding $true))"
:sor
set "PIN="
set /p "PIN=  Cikis sifresi (4-8 rakam): "
powershell -NoProfile -ExecutionPolicy Bypass -File "%D%\ajan.ps1" -Kur
if errorlevel 3 goto sor
echo   Kurulum bitti. Bir tusa basin.
pause >nul
exit /b

###AJAN###
# Tahta Kilidi ajani - Baris Ogretmen (baris-ogretmen.github.io/site-1)
# Kilitliyken: Edge/Chrome kiosk, tam ekran, en ustte; kapatilirsa geri acilir.
# Acikken: gizli dinleyici pencere; telefondan "Kilitle" gelince kiosk geri gelir.
param([switch]$Kur, [switch]$Kaldir, [switch]$Kilitle, [string]$Pin = '')

$ErrorActionPreference = 'SilentlyContinue'
$SITE = 'https://baris-ogretmen.github.io/site-1/tahta-kilit.html'
$D    = Join-Path $env:LOCALAPPDATA 'TahtaKilit'
$PROF = Join-Path $D 'profil'
$BASLANGIC = Join-Path ([Environment]::GetFolderPath('Startup')) 'TahtaKilit.vbs'
$KENDI = Join-Path $D 'ajan.ps1'
New-Item -ItemType Directory -Force -Path $D | Out-Null
if (-not $Pin -and $env:PIN) { $Pin = $env:PIN.Trim() }

# Masaustu kisayolu: calisan ajana "kilitle" de
if ($Kilitle) { Set-Content -Path (Join-Path $D 'kilitle.txt') -Value '1' -Encoding ASCII; Start-Process wscript.exe -ArgumentList ('"' + $BASLANGIC + '"'); exit }
function Gunluk($m) { try { Add-Content -Path (Join-Path $D 'gunluk.txt') -Value ((Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + '  ' + $m) } catch {} }

function Oldur {
  # Yalniz bizim profil klasorumuzle acilan tarayici pencerelerini kapat (ogretmenin normal tarayicisina dokunma)
  Get-CimInstance Win32_Process -Filter "Name='msedge.exe' OR Name='chrome.exe'" |
    Where-Object { $_.CommandLine -and $_.CommandLine.Contains($PROF) } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
}
function AjanlariDurdur {
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" |
    Where-Object { $_.CommandLine -and $_.CommandLine.Contains('ajan.ps1') -and $_.ProcessId -ne $PID -and $_.CommandLine -notmatch '-Kur|-Kaldir' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
}

# ---------- KALDIR ----------
if ($Kaldir) {
  AjanlariDurdur; Start-Sleep -Milliseconds 500; Oldur
  Remove-Item -Force $BASLANGIC
  & schtasks.exe /Delete /TN 'TahtaKilit' /F 2>$null | Out-Null
  Remove-Item -Force (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Tahtayi Kilitle.lnk')
  Gunluk 'kaldirildi'
  Write-Host ''; Write-Host '  Tahta Kilidi kaldirildi. Tahta artik kilitlenmeyecek.'; Write-Host ''
  exit
}

# ---------- KUR ----------
if ($Kur) {
  $idDosya = Join-Path $D 'id.txt'
  if (-not (Test-Path $idDosya)) {
    $harf = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'.ToCharArray()
    $id = 'Tahta-' + (-join (1..4 | ForEach-Object { $harf[(Get-Random -Maximum $harf.Length)] }))
    Set-Content -Path $idDosya -Value $id -Encoding ASCII
  }
  $pinYeni = $false
  # Sifre kodda yok: kurulumda yazilir (bos birakilirsa yalniz daha once kurulmussa eskisi kalir)
  if ($Pin -match '^\d{4,8}$') { Set-Content -Path (Join-Path $D 'pin.txt') -Value $Pin -Encoding ASCII }
  elseif ($Pin -or -not (Test-Path (Join-Path $D 'pin.txt'))) { Write-Host '  Sifre 4-8 rakam olmali. Tekrar yazin.'; exit 3 }
  if (-not (Test-Path (Join-Path $D 'sure.txt'))) { Set-Content -Path (Join-Path $D 'sure.txt') -Value '45' -Encoding ASCII }
  # Windows acilinca gizlice baslat
  $vbs = 'Set s=CreateObject("WScript.Shell")' + "`r`n" + 's.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""' + $KENDI + '""", 0, False'
  Set-Content -Path $BASLANGIC -Value $vbs -Encoding Unicode   # Turkce kullanici adlari icin UTF-16
  # Bekci: her dakika ajan calisiyor mu bak (calisiyorsa ikinci kopya hemen cikar)
  & schtasks.exe /Create /F /TN 'TahtaKilit' /SC MINUTE /MO 1 /TR ('wscript.exe \"' + $BASLANGIC + '\"') 2>$null | Out-Null
  # Masaustu: elle kilitleme kisayolu (ajan zaten calisiyorsa kilit ekranini getirir)
  try {
    $w = New-Object -ComObject WScript.Shell
    $k = $w.CreateShortcut((Join-Path ([Environment]::GetFolderPath('Desktop')) 'Tahtayi Kilitle.lnk'))
    $k.TargetPath = 'powershell.exe'; $k.Arguments = '-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $KENDI + '" -Kilitle'; $k.IconLocation = 'shell32.dll,47'; $k.Save()
  } catch {}
  AjanlariDurdur; Oldur
  Start-Process wscript.exe -ArgumentList ('"' + $BASLANGIC + '"')
  $id = (Get-Content $idDosya | Select-Object -First 1).Trim()
  Gunluk ('kuruldu ' + $id)
  $pk = (Get-Content (Join-Path $D 'pin.txt') | Select-Object -First 1).Trim()
  Write-Host ''; Write-Host ('  Kurulum tamam. Bu tahtanin kimligi: ' + $id)
  Write-Host ('  CIKIS SIFRESI: ' + $pk + '   (X dugmesi icin)'); Write-Host '  Tahta simdi kilitlenecek. Acmak icin ekrandaki QR kodu telefonla okutun.'; Write-Host ''
  exit
}

# ---------- AJAN ----------
# Ayni anda tek ajan (masaustu kisayoluna basilinca calisan ajana "kilitle" der)
$tek = New-Object System.Threading.Mutex($false, 'Local\TahtaKilitAjani')
$ok = $false
try { $ok = $tek.WaitOne(0) } catch [System.Threading.AbandonedMutexException] { $ok = $true }
if (-not $ok) { exit }   # ajan zaten calisiyor (bekci her dakika bunu dener)

Add-Type @"
using System; using System.Text; using System.Runtime.InteropServices;
public static class TK {
  [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr a, int x, int y, int cx, int cy, uint f);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  public static string Baslik(IntPtr h) { var s = new StringBuilder(4096); GetWindowText(h, s, 4096); return s.ToString(); }
}
"@

$ID   = (Get-Content (Join-Path $D 'id.txt') | Select-Object -First 1).Trim()
$PINK = (Get-Content (Join-Path $D 'pin.txt') | Select-Object -First 1).Trim()
$SURE = 45; try { $SURE = [int]((Get-Content (Join-Path $D 'sure.txt') | Select-Object -First 1).Trim()) } catch {}
$sonGidDosya = Join-Path $D 'son.txt'
$sonGid = ''; if (Test-Path $sonGidDosya) { $sonGid = (Get-Content $sonGidDosya | Select-Object -First 1) }

function Tarayici {
  $yol = @(
    (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
    (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
    (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'),
    (Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'),
    (Join-Path $env:LOCALAPPDATA 'Google\Chrome\Application\chrome.exe')
  ) | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
  return $yol
}
$TAR = Tarayici
if (-not $TAR) { Gunluk 'Edge ya da Chrome bulunamadi'; exit }
$EDGE = $TAR -like '*msedge.exe'
$ORTAK = @('--user-data-dir="' + $PROF + '"', '--no-first-run', '--no-default-browser-check', '--disable-session-crashed-bubble', '--hide-crash-restore-bubble', '--disable-features=Translate', '--autoplay-policy=no-user-gesture-required')

$durum = ''; $hw = [IntPtr]::Zero; $basla = Get-Date; $pinBitis = $null; $bosBitis = $null; $sonKontrol = Get-Date
$yedekKip = $false; $yanlis = 0; $pinYasak = Get-Date
$YEDEK = Join-Path $D 'yedek.html'

# Internet yokken kullanilan yerel kilit ekrani (acil sifre burada da sorulur)
$yedekHtml = @'
<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>TK|K-BEKLE</title>
<style>body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a;color:#e2e8f0;font-family:Segoe UI,system-ui,sans-serif;user-select:none}
h1{font-size:44px;margin:0 0 10px}p{font-size:22px;color:#94a3b8;text-align:center;max-width:820px}
#x{position:fixed;top:18px;right:22px;width:64px;height:64px;border-radius:50%;border:0;background:#334155;color:#fff;font-size:34px;font-weight:700;cursor:pointer}
#s{width:110px;height:110px;border-radius:26px;background:#2563eb;display:flex;align-items:center;justify-content:center;font-size:60px;margin-bottom:26px;cursor:pointer}</style></head>
<body><button id="x" title="Cikis (acil sifre)">&#10005;</button><div id="s">&#127891;</div><h1>Tahta kilitli</h1><p>&#304;nternet ba&#287;lant&#305;s&#305; yok, QR &#351;u an &#231;al&#305;&#351;maz. Ba&#287;lant&#305; gelince kilit ekran&#305; kendili&#287;inden yenilenir.<br>Acil a&#231;mak i&#231;in sa&#287; &#252;stteki &#10005; d&#252;&#287;mesine bas&#305;n.</p>
<script>function sor(){var p=prompt('\u00c7\u0131k\u0131\u015f \u015fifresi:','');if(p){document.title='TK|K-PIN|'+String(p).replace(/\D/g,'').slice(0,8);setTimeout(function(){document.title='TK|K-BEKLE'},3000);}}var n=0,t;document.getElementById('x').onclick=sor;document.getElementById('s').onclick=function(){n++;clearTimeout(t);t=setTimeout(function(){n=0},2000);if(n>=5){n=0;sor();}};</script></body></html>
'@
Set-Content -Path $YEDEK -Value $yedekHtml -Encoding UTF8

function Cevrimici {
  try { $null = Invoke-WebRequest -UseBasicParsing -Method Head -Uri $SITE -TimeoutSec 5 -ErrorAction Stop; return $true } catch { return $false }
}
function TemizKapanis {
  # Zorla kapatildiktan sonra "sayfalari geri yukle" cubugu cikmasin
  foreach ($f in @((Join-Path $PROF 'Default\Preferences'))) {
    if (Test-Path $f) { try { $j = [IO.File]::ReadAllText($f); $j = $j -replace '"exit_type":"[A-Za-z]+"', '"exit_type":"Normal"' -replace '"exited_cleanly":false', '"exited_cleanly":true'; [IO.File]::WriteAllText($f, $j) } catch {} }
  }
}

function Gec([string]$yeni, [string]$ek = '') {
  Oldur; Start-Sleep -Milliseconds 400; TemizKapanis
  $script:hw = [IntPtr]::Zero; $script:basla = Get-Date; $script:durum = $yeni
  if ($yeni -eq 'BOS') { Gunluk 'durum BOS (internet yok, acik)'; return }
  if ($yeni -eq 'KILIT') {
    $adres = $SITE + '?sinif=' + $ID + '&mod=kiosk'
    if ($script:yedekKip) { $adres = 'file:///' + ($YEDEK -replace '\\', '/') }
    $a = @('--kiosk', ('"' + $adres + '"')) + $ORTAK
    if ($EDGE) { $a += '--edge-kiosk-type=fullscreen' }
  } else {
    $a = @(('--app="' + $SITE + '?sinif=' + $ID + '&mod=dinle&sure=' + $SURE + $ek + '"'), '--window-size=320,240', '--window-position=0,0') + $ORTAK
  }
  Start-Process -FilePath $TAR -ArgumentList $a
  Gunluk ('durum ' + $yeni)
}
function Bul {
  $p = Get-Process msedge, chrome | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -like '*TK|*' } | Select-Object -First 1
  if ($p) { return $p.MainWindowHandle } else { return [IntPtr]::Zero }
}

Gec 'KILIT'
while ($true) {
  Start-Sleep -Milliseconds 700

  # Masaustundeki "Tahtayi Kilitle" kisayolu
  $kd = Join-Path $D 'kilitle.txt'
  if (Test-Path $kd) { Remove-Item -Force $kd; if ($durum -ne 'KILIT') { Gec 'KILIT' } ; continue }

  # Pencere yoksa bul; 25 sn icinde cikmazsa yeniden ac (biri kapattiysa da burasi geri acar)
  if ($hw -eq [IntPtr]::Zero -or -not [TK]::IsWindow($hw)) {
    $hw = [IntPtr]::Zero
    $b = Bul
    if ($b -ne [IntPtr]::Zero) {
      $hw = $b
      if ($durum -eq 'DINLE') { [void][TK]::ShowWindow($hw, 0) }   # gizle
    } elseif ($durum -eq 'BOS') {
      # Internet yokken acildi: baglanti gelince dinleyiciye gec; sure dolunca kilitle
      if (($pinBitis -and (Get-Date) -gt $pinBitis) -or ($bosBitis -and (Get-Date) -gt $bosBitis)) { $pinBitis = $null; $bosBitis = $null; Gec 'KILIT' }
      elseif (((Get-Date) - $sonKontrol).TotalSeconds -gt 60) { $sonKontrol = Get-Date; if (Cevrimici) { Gec 'DINLE' '&ac=1' } }
    } elseif (((Get-Date) - $basla).TotalSeconds -gt 15 -and -not (Cevrimici)) {
      # Sayfa internetten gelemiyor
      if ($durum -eq 'KILIT') { if (-not $yedekKip) { $yedekKip = $true; Gunluk 'internet yok: yerel kilit ekrani' }; Gec 'KILIT' }
      else { if (-not $bosBitis) { $bosBitis = (Get-Date).AddMinutes($SURE) }; Gec 'BOS' }
    } elseif (((Get-Date) - $basla).TotalSeconds -gt 25 -or (((Get-Date) - $basla).TotalSeconds -gt 3 -and -not (Get-CimInstance Win32_Process -Filter "Name='msedge.exe' OR Name='chrome.exe'" | Where-Object { $_.CommandLine -and $_.CommandLine.Contains($PROF) }))) {
      Gec $durum
    }
    continue
  }

  $t = [TK]::Baslik($hw)
  # Yerel kilit ekranindayken 15 sn'de bir internete bak (sabah Wi-Fi gec baglanir); gelince gercek kilit ekranina don
  if ($durum -eq 'KILIT' -and $yedekKip -and ((Get-Date) - $sonKontrol).TotalSeconds -gt 15) { $sonKontrol = Get-Date; if (Cevrimici) { $yedekKip = $false; Gec 'KILIT'; continue } }
  # Sayfa baska yere gittiyse (baslikta TK| yok) 10 sn sonra kilit sayfasini yeniden ac
  if ($t -notlike '*TK|*') { if (((Get-Date) - $basla).TotalSeconds -gt 10) { Gec $durum } ; continue }
  if ($durum -eq 'KILIT') {
    # Kilit ekrani her zaman en ustte (HWND_TOPMOST, tasima/boyut degistirme yok, goster)
    if ([TK]::IsIconic($hw)) { [void][TK]::ShowWindow($hw, 9); [void][TK]::SetForegroundWindow($hw) }   # Win+D / Win+M
    [void][TK]::SetWindowPos($hw, [IntPtr](-1), 0, 0, 0, 0, 0x0043)
    if ($t -like '*TK|K-ACIK*') { Gec 'DINLE' }
    elseif ($t -match 'TK\|K-PIN\|(\d+)') {
      $girilen = $Matches[1]
      if ((Get-Date) -lt $pinYasak) { }
      elseif ($girilen -eq $PINK) {
        $yanlis = 0; $pinBitis = (Get-Date).AddMinutes($SURE); Gunluk 'acil sifre ile acildi'
        if ($yedekKip) { Gec 'BOS' } else { Gec 'DINLE' '&ac=1' }
      } elseif ($girilen -ne $sonYanlis) {
        $yanlis++; Gunluk 'yanlis acil sifre'
        if ($yanlis -ge 3) { $yanlis = 0; $pinYasak = (Get-Date).AddMinutes(5) }
      }
      $sonYanlis = $girilen
    } else { $sonYanlis = $null }
  } else {
    if ($t -like '*TK|D-KILIT*') { $pinBitis = $null; $bosBitis = $null; Gec 'KILIT'; continue }
    if ($pinBitis -and (Get-Date) -gt $pinBitis) { $pinBitis = $null; Gec 'KILIT'; continue }
    $bosBitis = $null
    if ($t -match 'TK\|D-GIT\|([A-Za-z0-9]+)\|(\S+)') {
      $gid = $Matches[1]; $hedef = $Matches[2]
      if ($gid -ne $sonGid) {
        $sonGid = $gid; Set-Content -Path $sonGidDosya -Value $gid -Encoding ASCII
        if ($hedef -eq 'RESIM') { Start-Process ($SITE + '?sinif=' + $ID + '&mod=goster') }
        elseif ($hedef -match '^https?://') { Start-Process $hedef }
        Gunluk ('gonderi ' + $gid)
      }
    }
  }
}
