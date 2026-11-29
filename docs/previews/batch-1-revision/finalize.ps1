$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$manifest=@(Get-Content "$PSScriptRoot/manifest.json" -Raw | ConvertFrom-Json)
$specs=@(Import-Csv (Join-Path $repo 'docs/art-assets.csv') | Where-Object priority -eq 'P1')
$actions=@('idle','walk','attack','hit','death')
$counts=@(4,8,6,2,6)
$missing=@()
foreach($s in $specs){
 if($s.category -eq 'monsters'){foreach($a in $actions){if("$($s.id)_$a" -notin $manifest.id){$missing+="$($s.id)_$a"}}}
 elseif($s.id -notin $manifest.id){$missing+=$s.id}
}
if($missing.Count){throw "Cannot finalize: missing successful exports: $($missing -join ', ') "}
$final=@($manifest | Where-Object file -notlike 'monsters/*')
$animation=@($manifest | Where-Object file -match '^(characters|npcs)/')
foreach($s in ($specs | Where-Object category -eq 'monsters')){
 $atlas=[System.Drawing.Bitmap]::new(2048,3328)
 $g=[System.Drawing.Graphics]::FromImage($atlas);$g.Clear([System.Drawing.Color]::Transparent)
 $maps=@();$start=0
 for($a=0;$a -lt $actions.Count;$a++){
  $entry=$manifest | Where-Object id -eq "$($s.id)_$($actions[$a])" | Select-Object -First 1
  $src=[System.Drawing.Bitmap]::new((Join-Path $repo ('public/assets/'+$entry.file)))
  for($d=0;$d -lt 4;$d++){for($f=0;$f -lt $counts[$a];$f++){
   $index=$start+$d*$counts[$a]+$f
   $g.DrawImage($src,[System.Drawing.Rectangle]::new(($index%8)*256,[int][Math]::Floor($index/8)*256,256,256),[System.Drawing.Rectangle]::new($f*256,$d*256,256,256),[System.Drawing.GraphicsUnit]::Pixel)
  }}
  $src.Dispose()
  $maps += [pscustomobject]@{action=$actions[$a];firstFrame=$start;framesPerDirection=$counts[$a];directions=@('south','east','north','west')}
  $anim=$entry | Select-Object *
  $anim | Add-Member -NotePropertyName atlasFirstFrame -NotePropertyValue $start
  $anim | Add-Member -NotePropertyName atlasColumns -NotePropertyValue 8
  $anim.file=$s.filename
  $animation+=$anim
  $start+=4*$counts[$a]
 }
 $target=Join-Path $repo ('public/assets/'+$s.filename)
 $atlas.Save($target,[System.Drawing.Imaging.ImageFormat]::Png)
 $g.Dispose();$atlas.Dispose()
 $final += [pscustomobject]@{id=$s.id;file=$s.filename;cell=@(256,256);frames=104;directions=4;size=@(2048,3328);atlasColumns=8;atlasRows=13;anchor=@(128,216);actions=$maps;status='exported for art and mobile review'}
}
# Remove only this pipeline's intermediate action files after canonical atlases exist.
$assetRoot=[IO.Path]::GetFullPath((Join-Path $repo 'public/assets/monsters'))+[IO.Path]::DirectorySeparatorChar
foreach($e in ($manifest | Where-Object file -like 'monsters/*')){
 $p=[IO.Path]::GetFullPath((Join-Path $repo ('public/assets/'+$e.file)))
 if(!$p.StartsWith($assetRoot,[StringComparison]::OrdinalIgnoreCase)){throw "Unexpected intermediate path"}
 if($e.file -notin $specs.filename){Remove-Item -LiteralPath $p}
}
$final=@($final | Sort-Object id)
foreach($e in $final){$e | Add-Member -NotePropertyName sha256 -NotePropertyValue ((Get-FileHash -LiteralPath (Join-Path $repo ('public/assets/'+$e.file)) -Algorithm SHA256).Hash.ToLower())}
$final | ConvertTo-Json -Depth 10 | Set-Content "$PSScriptRoot/manifest.json" -Encoding UTF8
$animation | ConvertTo-Json -Depth 10 | Set-Content "$PSScriptRoot/animation-manifest.json" -Encoding UTF8
$coverage=foreach($s in $specs){$e=$final | Where-Object id -eq $s.id;[pscustomobject]@{id=$s.id;name=$s.name_zh;category=$s.category;file=$s.filename;width=$e.size[0];height=$e.size[1];sha256=$e.sha256;review='pending art/mobile acceptance'}}
$coverage | Export-Csv "$PSScriptRoot/coverage.csv" -NoTypeInformation -Encoding UTF8
$jobs=@((Get-Content "$PSScriptRoot/source-jobs.local.json" -Raw | ConvertFrom-Json))+@(Get-ChildItem "$PSScriptRoot/localjobs" -Filter '*.json' | ForEach-Object {Get-Content $_.FullName -Raw | ConvertFrom-Json})
$jobs | Group-Object id | ForEach-Object {$_.Group[-1] | Select-Object id,name,prompt,revisionPrompt,cleanupPrompt} | ConvertTo-Json -Depth 8 | Set-Content "$PSScriptRoot/prompts.json" -Encoding UTF8
Write-Output "Finalized $($final.Count) canonical P1 PNGs; 104 frames per monster atlas; coverage and hashes written."
