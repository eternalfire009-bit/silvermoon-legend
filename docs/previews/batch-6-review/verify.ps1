param([string]$RepoRoot=(Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -Path (Join-Path $PSScriptRoot 'ImageChecks.cs') -ReferencedAssemblies System.Drawing
$qa=Get-Content (Join-Path $PSScriptRoot 'qa.json') -Raw -Encoding UTF8 | ConvertFrom-Json
if($qa.Count -ne 6){throw 'Expected 6 assets'}
foreach($a in $qa){
 $p=Join-Path $RepoRoot $a.file
 if((Get-FileHash $p -Algorithm SHA256).Hash.ToLower() -ne $a.sha256){throw "Hash mismatch: $($a.id)"}
 $b=[Drawing.Bitmap]::new($p)
 if($b.Width -ne $a.size[0] -or $b.Height -ne $a.size[1]){throw "Size mismatch: $($a.id)"}
 $b.Dispose()
 $hashes=[ImageChecks]::Frames($p,256)
 if(@($hashes|Select-Object -Unique).Count -ne $hashes.Count){throw "Duplicate frames: $($a.id)"}
 $alpha=[ImageChecks]::Alpha($p)
 if($alpha[1] -ne 0){throw "Low alpha residue: $($a.id)"}
 if($a.id -eq 'boss_valakas'){
  $bounds=[ImageChecks]::Bounds($p,256)
  for($i=0;$i -lt 104;$i++){
   if($i -ge 48 -and $i -lt 72){
    $d=[int][math]::Floor(($i-48)/6);$ratio=$bounds[$i*6+3]/$bounds[$d*4*6+3]
    if($ratio -lt .9 -or $bounds[$i*6+4] -ne 216){throw "Attack size/anchor $i"}
    if($bounds[$i*6] -le 0 -or $bounds[$i*6+1] -le 0 -or ($bounds[$i*6]+$bounds[$i*6+2]) -ge 256){throw "Clipped attack $i"}
   }elseif($hashes[$i] -ne $a.baselineFrameHashes[$i]){throw "Unrequested frame changed: $i"}
  }
 }else{
  if($alpha[2] -ne 0){throw "Nonopaque terrain: $($a.id)"}
  if([ImageChecks]::EdgeMismatches($p) -ne 0){throw "Terrain edge mismatch: $($a.id)"}
 }
 Write-Output "PASS $($a.id)"
}
$files=@(& git -C $RepoRoot diff --name-only a866adcda318263caac0bedbf2078b763a8174ee --)
if($LASTEXITCODE -ne 0){throw 'Git scope check failed'}
$assetFiles=@($qa|ForEach-Object{$_.file})
foreach($file in $files){if($file -notin $assetFiles -and $file -notlike 'docs/previews/batch-6-review/*' -and $file -ne 'docs/previews/batch-6.png'){throw "Out-of-scope change: $file"}}
& git -C $RepoRoot diff --check
if($LASTEXITCODE -ne 0){throw 'Whitespace check failed'}
Write-Output 'PASS: 6 assets; 24 attack frames; 80 unchanged frames; 5 x 16 terrain edge combinations; scope excludes src/'
