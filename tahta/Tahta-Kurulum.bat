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
powershell -NoProfile -ExecutionPolicy Bypass -Command "$t=[IO.File]::ReadAllText($env:KAYNAK); $i=$t.IndexOf('###'+'AJAN###'); [IO.File]::WriteAllText((Join-Path $env:D 'ajan.ps1'), $t.Substring($i), (New-Object Text.UTF8Encoding $true))"
powershell -NoProfile -ExecutionPolicy Bypass -File "%D%\ajan.ps1" -Kur
if errorlevel 1 (
  echo.
  echo   Kurulum yapilmadi. Bir tusa basin.
  pause >nul
  exit /b
)
timeout /t 3 >nul
rem Indirilenler klasorunden calistiysa kurulum dosyasini geride birakma
echo "%~dp0" | find /i "\Downloads\" >nul && (del "%~f0" 2>nul & exit /b)
exit /b

###AJAN###
# Tahta Kilidi ajani - Baris Ogretmen (baris-ogretmen.github.io/site-1)
# SURUM 7.1
# Kilitliyken: Edge/Chrome kiosk, tam ekran, en ustte; arkasinda masaustunu orten perde; kapatilirsa geri acilir.
# Acikken: gizli dinleyici pencere; telefondan "Kilitle" gelince kiosk geri gelir.
param([switch]$Kur, [switch]$Kaldir, [switch]$Kilitle)

$ErrorActionPreference = 'SilentlyContinue'
$SITE = 'https://baris-ogretmen.github.io/site-1/tahta-kilit.html'
$D    = Join-Path $env:LOCALAPPDATA 'TahtaKilit'
$PROF = Join-Path $D 'profil'
$BASLANGIC = Join-Path ([Environment]::GetFolderPath('Startup')) 'TahtaKilit.vbs'
$KENDI = Join-Path $D 'ajan.ps1'
$VBS = Join-Path $D 'baslat.vbs'
$PINDOSYA = Join-Path $D 'pin.txt'
$KALDIRILDI = Join-Path $D 'kaldirildi.txt'
$LNK = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Tahtayi Kilitle.lnk'
$SERI = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\Serialize'
New-Item -ItemType Directory -Force -Path $D | Out-Null

# Masaustu kisayolu: calisan ajana "kilitle" de
if ($Kilitle) { Set-Content -Path (Join-Path $D 'kilitle.txt') -Value '1' -Encoding ASCII; Start-Process wscript.exe -ArgumentList ('"' + $VBS + '"'); exit }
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

# Sifre duz yazi saklanmaz: tuzlu ozet (P2|tuz|ozet). Eski surumun duz yazisi ilk acilista ozete cevrilir.
function Ozet([string]$p, [string]$tuz) {
  $k = New-Object System.Security.Cryptography.Rfc2898DeriveBytes($p, [Text.Encoding]::ASCII.GetBytes($tuz), 60000)
  return [Convert]::ToBase64String($k.GetBytes(24))
}
function PinYaz([string]$p) { $tuz = [guid]::NewGuid().ToString('N'); Set-Content -Path $PINDOSYA -Value ('P2|' + $tuz + '|' + (Ozet $p $tuz)) -Encoding ASCII }
function PinOku { if (Test-Path $PINDOSYA) { return ([string](Get-Content $PINDOSYA | Select-Object -First 1)).Trim() } else { return '' } }
function PinDogru([string]$p) {
  $s = PinOku
  if (-not $s -or $p -notmatch '^\d{4,8}$') { return $false }
  if ($s.StartsWith('P2|')) { $b = $s.Split('|'); return ((Ozet $p $b[1]) -ceq $b[2]) }
  return ($p -ceq $s)
}
function GizliSor([string]$soru) {
  $g = Read-Host -Prompt $soru -AsSecureString
  $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($g)
  try { return ([string][Runtime.InteropServices.Marshal]::PtrToStringBSTR($b)).Trim() } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}
# Kurulu tahtada degisiklik yapmadan once mevcut sifre sorulur (3 hak)
function YetkiSor {
  if (-not (PinOku)) { return $true }
  foreach ($i in 1..3) {
    if (PinDogru (GizliSor '  Bu tahtanin mevcut sifresi')) { return $true }
    Gunluk 'kurulum/kaldirma: yanlis sifre'; Write-Host '  Sifre yanlis.'; Start-Sleep -Seconds 3
  }
  return $false
}
# Acilista baslama + her dakika bekci (biri silinirse digeri geri yazar)
# Masaustundeki "Tahtayi Kilitle" kisayolu (ajan calisiyorsa kilit ekranini getirir). Silinirse ajan bir dakika icinde geri koyar.
function Kisayol {
  try {
    $w = New-Object -ComObject WScript.Shell
    $k = $w.CreateShortcut($LNK)
    $k.TargetPath = 'powershell.exe'; $k.Arguments = '-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $KENDI + '" -Kilitle'; $k.IconLocation = 'shell32.dll,47'; $k.Save()
  } catch {}
}
function Kalici([bool]$gorevDe) {
  if (Test-Path $KALDIRILDI) { exit }
  $v = 'Set s=CreateObject("WScript.Shell")' + "`r`n" + 's.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""' + $KENDI + '""", 0, False'
  foreach ($f in @($VBS, $BASLANGIC)) { if ($gorevDe -or -not (Test-Path $f)) { Set-Content -Path $f -Value $v -Encoding Unicode } }   # Turkce kullanici adlari icin UTF-16
  if (-not (Test-Path $LNK)) { Kisayol; Gunluk 'kisayol yerine kondu' }
  if ($gorevDe) {
    & schtasks.exe /Create /F /TN 'TahtaKilit' /SC MINUTE /MO 1 /TR ('wscript.exe \"' + $VBS + '\"') 2>$null | Out-Null
    # Windows acilista baslangic programlarini bekletmesin (kilit hemen gelsin)
    if (-not (Test-Path $SERI)) { New-Item -Path $SERI -Force | Out-Null }
    New-ItemProperty -Path $SERI -Name 'StartupDelayInMSec' -Value 0 -PropertyType DWord -Force | Out-Null
  }
}

# ---------- KALDIR ----------
if ($Kaldir) {
  if (-not (YetkiSor)) { Write-Host '  Kaldirilmadi.'; exit 3 }
  Set-Content -Path $KALDIRILDI -Value '1' -Encoding ASCII   # bu isaret varken ajan baslamaz, kendini onarmaz
  foreach ($tur in 1..2) {
    & schtasks.exe /Delete /TN 'TahtaKilit' /F 2>$null | Out-Null
    Remove-Item -Force $BASLANGIC, $VBS
    AjanlariDurdur; Oldur; Start-Sleep -Seconds 2
  }
  Remove-Item -Force $BASLANGIC
  Remove-Item -Force $VBS
  Remove-Item -Force $PINDOSYA
  Remove-ItemProperty -Path $SERI -Name 'StartupDelayInMSec'
  & schtasks.exe /Delete /TN 'TahtaKilit' /F 2>$null | Out-Null
  Remove-Item -Force $LNK
  Gunluk 'kaldirildi'
  Write-Host ''; Write-Host '  Tahta Kilidi kaldirildi. Tahta artik kilitlenmeyecek.'; Write-Host ''
  exit
}

# ---------- KUR ----------
if ($Kur) {
  if (-not (YetkiSor)) { exit 3 }
  $idDosya = Join-Path $D 'id.txt'
  if (-not (Test-Path $idDosya)) {
    $harf = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'.ToCharArray()
    $id = 'Tahta-' + (-join (1..4 | ForEach-Object { $harf[(Get-Random -Maximum $harf.Length)] }))
    Set-Content -Path $idDosya -Value $id -Encoding ASCII
  }
  # Sifre kodda yok: kurulumda yazilir. Yeniden kurulumda bos birakilirsa eskisi kalir.
  $varMi = [bool](PinOku)
  while ($true) {
    $p1 = GizliSor $(if ($varMi) { '  Yeni sifre (ayni kalsin: yalniz Enter)' } else { '  Sifre belirleyin (4-8 rakam)' })
    if ($varMi -and -not $p1) { break }
    if ($p1 -notmatch '^\d{4,8}$') { Write-Host '  Sifre 4-8 rakam olmali. Tekrar yazin.'; continue }
    if ($p1 -cne (GizliSor '  Ayni sifreyi bir daha yazin')) { Write-Host '  Iki yazim ayni degil. Tekrar yazin.'; continue }
    PinYaz $p1; break
  }
  if (-not (Test-Path (Join-Path $D 'sure.txt'))) { Set-Content -Path (Join-Path $D 'sure.txt') -Value '45' -Encoding ASCII }
  Remove-Item -Force $KALDIRILDI
  Kalici $true
  if (-not (Test-Path $VBS) -or -not (Test-Path $BASLANGIC)) { Write-Host '  Baslangic dosyalari yazilamadi.'; exit 4 }
  & schtasks.exe /Query /TN 'TahtaKilit' 2>$null | Out-Null
  if ($LASTEXITCODE -ne 0) { Write-Host '  Not: bekci gorevi kurulamadi (okul ayari olabilir). Kilit yine calisir.'; Gunluk 'bekci gorevi yok' }
  Kisayol
  AjanlariDurdur; Oldur
  Start-Process wscript.exe -ArgumentList ('"' + $VBS + '"')
  try { (Get-Item $D -Force).Attributes = 'Directory,Hidden' } catch {}
  $id = (Get-Content $idDosya | Select-Object -First 1).Trim()
  Gunluk ('kuruldu ' + $id)
  Write-Host ''; Write-Host ('  Kurulum tamam (Surum 7.1). Bu tahta: ' + $id); Write-Host ''
  exit 0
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
Add-Type -ReferencedAssemblies System.Windows.Forms, System.Drawing @"
using System; using System.Drawing; using System.Threading; using System.Windows.Forms; using System.Runtime.InteropServices;
public static class TP {
  [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr a, int x, int y, int cx, int cy, uint f);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr h, int n);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint a, uint b, bool f);
  [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();
  [DllImport("user32.dll")] public static extern bool RegisterHotKey(IntPtr h, int id, uint m, uint vk);
  [DllImport("user32.dll")] public static extern bool UnregisterHotKey(IntPtr h, int id);
  public static uint Pid(IntPtr h) { uint p; GetWindowThreadProcessId(h, out p); return p; }
  public static void OneGetir(IntPtr h) {
    uint p; uint on = GetWindowThreadProcessId(GetForegroundWindow(), out p); uint ben = GetCurrentThreadId();
    bool b = on != 0 && on != ben && AttachThreadInput(ben, on, true);
    SetForegroundWindow(h);
    if (b) AttachThreadInput(ben, on, false);
  }
}
// Perde: kilitliyken kilit ekraninin hemen arkasinda, masaustunun onunde durur. Kilit penceresi kapansa bile masaustu gorunmez.
public class Perde : Form {
  public static volatile bool Kilitli; public static volatile IntPtr Kiosk; public static volatile string Girilen; public static volatile string Mesaj;
  Label yazi, gosterge, mesaj; Panel tus; string pin = "";
  // Yalniz kilitliyken: Alt+F4, Alt+Tab, Alt+Shift+Tab, Alt+Esc, Alt+Space, Ctrl+Esc, Ctrl+Shift+Esc, Ctrl+W/F4/N/T, Ctrl+Shift+N/W, F1, F11, Win+...
  static readonly uint[] T = { 1,0x73, 1,9, 5,9, 1,0x1B, 1,0x20, 2,0x1B, 6,0x1B, 2,0x57, 2,0x73, 2,0x4E, 2,0x54, 6,0x4E, 6,0x57, 0,0x70, 0,0x7A, 8,0x44, 8,0x4D, 8,0x45, 8,0x52, 8,0x58, 8,9, 8,0x49, 8,0x53 };
  public static void Baslat() {
    var t = new Thread(delegate() { var p = new Perde(); IntPtr h = p.Handle; var z = new System.Windows.Forms.Timer(); z.Interval = 200; z.Tick += delegate { try { p.Bak(); } catch { } }; z.Start(); p.Bak(); Application.Run(); });
    t.SetApartmentState(ApartmentState.STA); t.IsBackground = true; t.Start();
  }
  Perde() {
    FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; BackColor = Color.FromArgb(15, 23, 42); ForeColor = Color.White; KeyPreview = true; AutoScaleMode = AutoScaleMode.None; Text = "Tahta kilitli";
    yazi = new Label(); yazi.Text = "Tahta kilitli"; yazi.Font = new Font("Segoe UI", 40, FontStyle.Bold, GraphicsUnit.Pixel); yazi.TextAlign = ContentAlignment.MiddleCenter; yazi.Dock = DockStyle.Fill;
    var x = Dugme("\u00D7", 64, 64); x.Anchor = AnchorStyles.Top | AnchorStyles.Right; x.Location = new Point(ClientSize.Width - 86, 18); x.Click += delegate { TusAc(!tus.Visible); };
    tus = new Panel(); tus.Size = new Size(324, 500); tus.BackColor = Color.FromArgb(30, 41, 59); tus.Visible = false;
    gosterge = new Label(); gosterge.Font = new Font("Segoe UI", 34, FontStyle.Bold, GraphicsUnit.Pixel); gosterge.TextAlign = ContentAlignment.MiddleCenter; gosterge.SetBounds(12, 10, 300, 50);
    mesaj = new Label(); mesaj.Font = new Font("Segoe UI", 17, FontStyle.Bold, GraphicsUnit.Pixel); mesaj.ForeColor = Color.FromArgb(252, 165, 165); mesaj.TextAlign = ContentAlignment.MiddleCenter; mesaj.SetBounds(12, 60, 300, 30);
    tus.Controls.Add(gosterge); tus.Controls.Add(mesaj);
    string[] a = { "1", "2", "3", "4", "5", "6", "7", "8", "9", "Sil", "0", "Tamam" };
    for (int i = 0; i < 12; i++) { string s = a[i]; var b = Dugme(s, 94, 92); b.Location = new Point(12 + (i % 3) * 103, 96 + (i / 3) * 100); b.Click += delegate { Bas(s); }; tus.Controls.Add(b); }
    Controls.Add(tus); Controls.Add(x); Controls.Add(yazi);
  }
  Button Dugme(string s, int w, int h) {
    var b = new Button(); b.Text = s; b.Size = new Size(w, h); b.FlatStyle = FlatStyle.Flat; b.BackColor = s == "Tamam" ? Color.FromArgb(22, 163, 74) : Color.FromArgb(51, 65, 85); b.ForeColor = Color.White; b.TabStop = false;
    b.Font = new Font("Segoe UI", s.Length > 2 ? 20 : 30, FontStyle.Bold, GraphicsUnit.Pixel); return b;
  }
  void TusAc(bool ac) { pin = ""; gosterge.Text = ""; Mesaj = null; tus.Location = new Point((ClientSize.Width - tus.Width) / 2, Math.Max(0, (ClientSize.Height - tus.Height) / 2)); tus.Visible = ac; if (ac) tus.BringToFront(); }
  void Bas(string s) {
    if (s == "Tamam") { if (pin.Length >= 4) { Mesaj = ""; Girilen = pin; } pin = ""; }
    else if (s == "Sil") { if (pin.Length > 0) pin = pin.Substring(0, pin.Length - 1); }
    else if (pin.Length < 8) pin += s;
    gosterge.Text = new string('\u25CF', pin.Length);
  }
  protected override bool ProcessCmdKey(ref Message m, Keys k) {
    if (tus.Visible) {
      Keys c = k & Keys.KeyCode;
      if (c >= Keys.D0 && c <= Keys.D9) Bas(((char)c).ToString()); else if (c >= Keys.NumPad0 && c <= Keys.NumPad9) Bas(((int)(c - Keys.NumPad0)).ToString());
      else if (c == Keys.Back) Bas("Sil"); else if (c == Keys.Enter) Bas("Tamam"); else if (c == Keys.Escape) TusAc(false);
    }
    return true;
  }
  protected override CreateParams CreateParams { get { var c = base.CreateParams; c.ExStyle |= 0x88; return c; } }   // Alt+Tab listesinde gorunme, hep ustte
  protected override void OnFormClosing(FormClosingEventArgs e) { if (e.CloseReason != CloseReason.WindowsShutDown) e.Cancel = true; base.OnFormClosing(e); }
  void Bak() {
    if (!Kilitli) {
      if (Visible) { Hide(); TusAc(false); for (int i = 0; i < T.Length / 2; i++) TP.UnregisterHotKey(Handle, i + 1); }
      return;
    }
    Rectangle ekran = SystemInformation.VirtualScreen;
    if (Bounds != ekran) Bounds = ekran;
    if (!Visible) { Show(); for (int i = 0; i < T.Length / 2; i++) TP.RegisterHotKey(Handle, i + 1, T[2 * i], T[2 * i + 1]); }
    mesaj.Text = Mesaj ?? "";
    IntPtr k = Kiosk, on = TP.GetForegroundWindow();
    if (k != IntPtr.Zero && TP.IsWindow(k)) {
      if (TP.IsIconic(k)) TP.ShowWindow(k, 9);
      if ((TP.GetWindowLong(Handle, -20) & 8) == 0) TP.SetWindowPos(Handle, new IntPtr(-1), 0, 0, 0, 0, 0x0013);   // perde de hep ustte
      TP.SetWindowPos(k, new IntPtr(-1), 0, 0, 0, 0, 0x0053);
      if (on != IntPtr.Zero && TP.Pid(on) != TP.Pid(k)) TP.OneGetir(k);
    } else {
      TP.SetWindowPos(Handle, new IntPtr(-1), 0, 0, 0, 0, 0x0013);
      if (on != Handle) TP.OneGetir(Handle);
    }
  }
}
"@
$perdeVar = [bool]('Perde' -as [type])
# Perde bu tahtada calismazsa kilit yine eski yontemle surer
if ($perdeVar) { [Perde]::Kilitli = $true; [Perde]::Baslat() } else { Gunluk 'perde acilamadi'; Add-Type 'public class Perde { public static bool Kilitli; public static System.IntPtr Kiosk; public static string Girilen; public static string Mesaj; }' }

if (Test-Path $KALDIRILDI) { exit }
$ID   = (Get-Content (Join-Path $D 'id.txt') | Select-Object -First 1).Trim()
$eskiPin = PinOku; if ($eskiPin -match '^\d{4,8}$') { PinYaz $eskiPin }   # duz yazidan ozete
Kalici $true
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
if (-not $TAR) { [Perde]::Kilitli = $false; Gunluk 'Edge ya da Chrome bulunamadi'; exit }
$EDGE = $TAR -like '*msedge.exe'
$ORTAK = @('--user-data-dir="' + $PROF + '"', '--no-first-run', '--no-default-browser-check', '--disable-session-crashed-bubble', '--hide-crash-restore-bubble', '--disable-features=Translate,CalculateNativeWinOcclusion', '--disable-pinch', '--overscroll-history-navigation=0', '--autoplay-policy=no-user-gesture-required')

$durum = ''; $hw = [IntPtr]::Zero; $basla = Get-Date; $pinBitis = $null; $bosBitis = $null; $sonKontrol = Get-Date
$yedekKip = $false; $yanlis = 0; $pinYasak = Get-Date; $sonYanlis = $null; $vardi = $false; $sonOnarim = Get-Date
$YEDEK = Join-Path $D 'yedek.html'

# Internet yokken kullanilan yerel kilit ekrani (acil sifre burada da sorulur)
$yedekHtml = @'
<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>TK|K-BEKLE</title>
<style>*{box-sizing:border-box}body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a;color:#e2e8f0;font-family:Segoe UI,system-ui,sans-serif;user-select:none;overflow:hidden}
h1{font-size:44px;margin:0 0 10px}p{font-size:22px;color:#94a3b8;margin:0}button{border:0;cursor:pointer;font-family:inherit;color:#fff}
#x{position:fixed;top:18px;right:22px;width:64px;height:64px;border-radius:50%;background:#334155;font-size:30px;font-weight:700}
#s{width:110px;height:110px;border-radius:26px;background:#2563eb;display:flex;align-items:center;justify-content:center;font-size:60px;margin-bottom:26px}
#o{position:fixed;inset:0;background:rgba(2,6,23,.8);display:none;align-items:center;justify-content:center}#o.a{display:flex}#k{background:#1e293b;border-radius:28px;padding:22px;width:340px;text-align:center}
#g{height:44px;font-size:30px;letter-spacing:8px}#m{height:26px;color:#fca5a5;font-weight:700}#t{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#t button{height:78px;border-radius:18px;background:#334155;font-size:30px;font-weight:800}#t .y{background:#16a34a;font-size:20px}#t .i{font-size:20px}</style></head>
<body><button id="x">&#10005;</button><div id="s">&#127891;</div><h1>Tahta kilitli</h1><p>&#304;nternet ba&#287;lant&#305;s&#305; bekleniyor&#8230;</p>
<div id="o"><div id="k"><div id="g"></div><div id="m"></div><div id="t"></div></div></div>
<script>(function(){var d=document,o=d.getElementById('o'),g=d.getElementById('g'),m=d.getElementById('m'),t=d.getElementById('t'),p='',z,n=0,w=0;
function y(){g.textContent=p.replace(/./g,'\u25CF')}
function b(c){if(c==='Sil')p=p.slice(0,-1);else if(c==='Tamam'){if(p.length<4||z||Date.now()<w)return;d.title='TK|K-PIN|'+p;p='';m.textContent='\u2026';z=setTimeout(function(){z=0;d.title='TK|K-BEKLE';if(++n>=3){n=0;w=Date.now()+60000;m.textContent='Biraz bekleyin';setTimeout(function(){m.textContent=''},60000)}else m.textContent='\u015eifre yanl\u0131\u015f'},3000)}else if(p.length<8)p+=c;y()}
['1','2','3','4','5','6','7','8','9','Sil','0','Tamam'].forEach(function(c){var e=d.createElement('button');e.textContent=c;if(c.length>1)e.className=c==='Sil'?'i':'y';e.onclick=function(){b(c)};t.appendChild(e)});
function ac(v){p='';y();if(!z&&Date.now()>=w)m.textContent='';o.className=v?'a':''}
d.getElementById('x').onclick=function(){ac(true)};o.onclick=function(e){if(e.target===o)ac(false)};
d.oncontextmenu=function(e){e.preventDefault()};d.onkeydown=function(e){e.preventDefault();if(!o.className)return;if(/^[0-9]$/.test(e.key))b(e.key);else if(e.key==='Backspace')b('Sil');else if(e.key==='Enter')b('Tamam');else if(e.key==='Escape')ac(false)}})();</script></body></html>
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
  [Perde]::Kiosk = [IntPtr]::Zero; [Perde]::Girilen = $null; [Perde]::Kilitli = ($yeni -eq 'KILIT')
  Oldur; Start-Sleep -Milliseconds 400; TemizKapanis
  $script:vardi = $false; $script:hw = [IntPtr]::Zero; $script:basla = Get-Date; $script:durum = $yeni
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

# Sifre denemesi (kilit ekranindan ya da perdeden). 3 yanlista 1 dakika bekletir.
function PinDene([string]$g) {
  if ((Get-Date) -lt $script:pinYasak) { [Perde]::Mesaj = 'Biraz bekleyin'; return $false }
  if (PinDogru $g) {
    $script:yanlis = 0; $script:pinBitis = (Get-Date).AddMinutes($SURE); Gunluk 'acil sifre ile acildi'
    Oldur; [Perde]::Kilitli = $false   # internet yoklamasi surerken ogretmeni bekletme
    if ($script:yedekKip -or -not (Cevrimici)) { Gec 'BOS' } else { Gec 'DINLE' '&ac=1' }
    return $true
  }
  $script:yanlis++; Gunluk 'yanlis acil sifre'; [Perde]::Mesaj = ([string][char]0x15E + 'ifre yanl' + [char]0x131 + [char]0x15F)
  if ($script:yanlis -ge 3) { $script:yanlis = 0; $script:pinYasak = (Get-Date).AddMinutes(1); [Perde]::Mesaj = 'Biraz bekleyin' }
  return $false
}

Gec 'KILIT'
while ($true) {
  Start-Sleep -Milliseconds 400
  if (((Get-Date) - $sonOnarim).TotalSeconds -gt 60) { $sonOnarim = Get-Date; Kalici $false }
  if ($durum -eq 'KILIT') {
    Get-Process Taskmgr | Stop-Process -Force
    $pg = [Perde]::Girilen
    if ($pg) { [Perde]::Girilen = $null; if (PinDene $pg) { continue } }
  }

  # Masaustundeki "Tahtayi Kilitle" kisayolu
  $kd = Join-Path $D 'kilitle.txt'
  if (Test-Path $kd) { Remove-Item -Force $kd; if ($durum -ne 'KILIT') { Gec 'KILIT' } ; continue }

  # Pencere yoksa bul; 25 sn icinde cikmazsa yeniden ac (biri kapattiysa da burasi geri acar)
  if ($hw -eq [IntPtr]::Zero -or -not [TK]::IsWindow($hw)) {
    $hw = [IntPtr]::Zero
    $b = Bul
    if ($b -ne [IntPtr]::Zero) {
      $hw = $b; $vardi = $true
      if ($durum -eq 'DINLE') { [void][TK]::ShowWindow($hw, 0) } else { [Perde]::Kiosk = $hw }   # gizle / perdenin onune al
    } elseif ($vardi -and $durum -ne 'BOS') {
      Gec $durum   # pencere vardi, biri kapatti: hemen geri ac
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
    # En ustte tutma ve odagi geri alma isini perde yapar (200 ms'de bir); perde yoksa burasi
    if (-not $perdeVar) {
      if ([TK]::IsIconic($hw)) { [void][TK]::ShowWindow($hw, 9); [void][TK]::SetForegroundWindow($hw) }
      [void][TK]::SetWindowPos($hw, [IntPtr](-1), 0, 0, 0, 0, 0x0043)
    }
    if ($t -like '*TK|K-ACIK*') { Gec 'DINLE' }
    elseif ($t -match 'TK\|K-PIN\|(\d+)') {
      $girilen = $Matches[1]
      if ($girilen -ne $sonYanlis) { $sonYanlis = $girilen; if (PinDene $girilen) { $sonYanlis = $null } }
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
