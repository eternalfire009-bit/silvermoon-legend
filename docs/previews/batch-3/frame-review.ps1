$ErrorActionPreference='Stop';Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$manifest=@(Get-Content "$PSScriptRoot/manifest.json" -Raw|ConvertFrom-Json)
$animations=@(Get-Content "$PSScriptRoot/animation-manifest.json" -Raw|ConvertFrom-Json)
$font=[Drawing.Font]::new('Consolas',8);New-Item -ItemType Directory -Force "$PSScriptRoot/frames"|Out-Null
$pages=@()
foreach($e in $manifest){
 $acts=@($animations|Where-Object file -eq $e.file);if(!$acts.Count){continue}
 $total=($acts|ForEach-Object {$_.frames*$_.directions}|Measure-Object -Sum).Sum
 $b=[Drawing.Bitmap]::new(880,20+[int][Math]::Ceiling($total/8)*125);$g=[Drawing.Graphics]::FromImage($b);$g.Clear([Drawing.Color]::FromArgb(30,40,50));$g.DrawString($e.id,$font,[Drawing.Brushes]::White,4,2)
 $src=[Drawing.Bitmap]::new("$repo/public/assets/$($e.file)");$i=0;$cw=[int]$e.cell[0];$ch=[int]$e.cell[1]
 foreach($a in $acts){for($d=0;$d -lt $a.directions;$d++){for($f=0;$f -lt $a.frames;$f++){
  $n=$d*$a.frames+$f;$x=($i%8)*110;$y=20+[int][Math]::Floor($i/8)*125
  if($null -ne $a.atlasFirstFrame){$n+=$a.atlasFirstFrame;$cols=8}else{$cols=$src.Width/$cw}
  $g.DrawImage($src,[Drawing.Rectangle]::new($x,$y+15,110,110),[Drawing.Rectangle]::new(($n%$cols)*$cw,[int][Math]::Floor($n/$cols)*$ch,$cw,$ch),[Drawing.GraphicsUnit]::Pixel)
  $label=($a.id -replace ('^'+[regex]::Escape($e.id)+'_?'),'');if(!$label){$label='frame'}
  $g.DrawString("$label $d $f",$font,[Drawing.Brushes]::White,$x+2,$y);$i++
 }}}
 $out="$PSScriptRoot/frames/$($e.id).png";$b.Save($out,[Drawing.Imaging.ImageFormat]::Png);$src.Dispose();$g.Dispose();$b.Dispose();$pages+=[pscustomobject]@{id=$e.id;frames=$i;file="frames/$($e.id).png"}
}
$font.Dispose();$pages|ConvertTo-Json|Set-Content "$PSScriptRoot/frame-pages.json" -Encoding utf8
Write-Output "Frame review sheets: $($pages.Count); frames: $(($pages.frames|Measure-Object -Sum).Sum)"
