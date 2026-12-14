param([ValidateSet('P2','P3')][string]$Priority='P2')
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies @([System.Drawing.Bitmap].Assembly.Location,[System.Drawing.Rectangle].Assembly.Location,'System.Runtime','System.Runtime.InteropServices','System.ComponentModel.Primitives',"$PSHOME/System.Private.Windows.GdiPlus.dll","$PSHOME/System.Private.Windows.Core.dll") -Path "$PSScriptRoot/ArtPack.cs"
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries=@(Get-Content "$PSScriptRoot/manifest.json" -Raw|ConvertFrom-Json)
$specs=@(Import-Csv "$repo/docs/art-assets.csv"|Where-Object priority -eq $Priority)
$errors=@();$results=@()
if($entries.Count -ne $specs.Count){$errors+="Incomplete: $($entries.Count)/$($specs.Count)"}
if(@($entries.id|Sort-Object -Unique).Count -ne $entries.Count){$errors+='Duplicate IDs'}
foreach($s in $specs){
 $e=$entries|Where-Object id -eq $s.id|Select-Object -First 1
 if(!$e -or $e.file -ne $s.filename){$errors+="Missing/path mismatch: $($s.id)";continue}
 $p="$repo/public/assets/$($e.file)"
 if(!(Test-Path -LiteralPath $p)){$errors+="Missing PNG: $($s.id)";continue}
 $issues=@()
 try{$v=[ArtPack]::Check($p,$e.cell[0],$e.cell[1])}catch{$errors+="$($s.id): $($_.Exception.Message)";continue}
 $sha=(Get-FileHash -LiteralPath $p -Algorithm SHA256).Hash.ToLower()
 if($sha -ne $e.sha256){$issues+='sha256 mismatch'}
 if($v[0] -ne $e.size[0] -or $v[1] -ne $e.size[1]){$issues+='size mismatch'}
 $sprite=$s.category -in @('characters','monsters','bosses')
 $n=if($sprite){104}else{$e.frames*$e.directions}
 if($v[2] -ne $n){$issues+='frame count'}
 if($s.category -ne 'terrain' -and ($v[3] -gt 0 -or $v[7] -eq 0)){$issues+='alpha/margin'}
 if($e.anchor[1] -ge 0 -and ($v[5] -ne $e.anchor[1] -or $v[6] -ne $e.anchor[1])){$issues+='anchor mismatch'}
 if($sprite){
  if(($e.actions.framesPerDirection -join ',') -ne '4,8,6,2,6' -or ($e.actions.action -join ',') -ne 'idle,walk,attack,hit,death' -or ($e.actions.firstFrame -join ',') -ne '0,16,48,72,80'){$issues+='action manifest'}
 }elseif($s.category -eq 'terrain'){
  if($e.cell[0] -ne 256 -or $e.frames -ne 4){$issues+='terrain variants'}
 }elseif($e.cell[0] -ne [int]$s.width -or $e.cell[1] -ne [int]$s.height){$issues+='CSV cell size'}
 if($issues.Count){$errors+="$($s.id): $($issues -join ', ')"}
 $results+=[pscustomobject]@{id=$s.id;pass=($issues.Count -eq 0);size=@($v[0],$v[1]);frames=$v[2];minimumMargin=$v[4];bottomRange=@($v[5],$v[6]);transparentPixels=$v[7];bytes=(Get-Item $p).Length;sha256=$sha}
}
$animations=@(Get-Content "$PSScriptRoot/animation-manifest.json" -Raw|ConvertFrom-Json)
$gifResults=@()
foreach($a in $animations){
 $p="$PSScriptRoot/animations/$($a.id).gif"
 if(!(Test-Path -LiteralPath $p)){$errors+="Missing GIF $($a.id)";continue}
 $im=[System.Drawing.Image]::FromFile($p)
 $count=$im.GetFrameCount([System.Drawing.Imaging.FrameDimension]::Time);$im.Dispose()
 if($count -ne $a.frames*$a.directions){$errors+="GIF frames $($a.id)"}
 $gifResults+=[pscustomobject]@{id=$a.id;frames=$count;bytes=(Get-Item $p).Length}
}
$report=[pscustomobject]@{scope='Technical PNG/atlas/GIF checks; visual and mobile review remain separate';priority=$Priority;assets=$results.Count;passed=@($results|Where-Object pass).Count;errors=$errors;canonicalBytes=($results.bytes|Measure-Object -Sum).Sum;animationBytes=($gifResults.bytes|Measure-Object -Sum).Sum;results=$results;animations=$gifResults}
$report|ConvertTo-Json -Depth 9|Set-Content "$PSScriptRoot/qa.json" -Encoding utf8
if($errors.Count){throw ($errors -join '; ')}
Write-Output "PASS $Priority $($results.Count) assets, $($gifResults.Count) animation previews"

