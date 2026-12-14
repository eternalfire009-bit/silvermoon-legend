$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries=@(Get-Content "$PSScriptRoot/manifest.json" -Raw | ConvertFrom-Json)
$proof=Join-Path $PSScriptRoot 'proofs'
New-Item -ItemType Directory -Force -Path $proof | Out-Null
$font=[System.Drawing.Font]::new('Consolas',9)
$pages=@()
foreach($group in ($entries | Group-Object {$_.file.Split('/')[0]})){
 $list=@($group.Group)
 for($start=0;$start -lt $list.Count;$start+=24){
  $part=@($list | Select-Object -Skip $start -First 24)
  $out=[System.Drawing.Bitmap]::new(1000,[int]([Math]::Ceiling($part.Count/4)*190))
  $g=[System.Drawing.Graphics]::FromImage($out);$g.Clear([System.Drawing.Color]::FromArgb(22,31,40))
  for($i=0;$i -lt $part.Count;$i++){
   $e=$part[$i];$x=($i%4)*250;$y=[int][Math]::Floor($i/4)*190
   $g.DrawString($e.id,$font,[System.Drawing.Brushes]::White,$x+5,$y+5)
   $src=[System.Drawing.Bitmap]::new((Join-Path $repo ('public/assets/'+$e.file)))
   $rect=[System.Drawing.Rectangle]::new(0,0,$e.cell[0],$e.cell[1])
   $g.FillRectangle([System.Drawing.Brushes]::WhiteSmoke,$x+125,$y+25,120,135)
   $scale=[Math]::Min(120.0/$e.cell[0],128.0/$e.cell[1]);if($e.cell[0] -eq 96){$scale=1}
   $dw=[int]($e.cell[0]*$scale);$dh=[int]($e.cell[1]*$scale)
   foreach($off in @(0,125)){$dest=[System.Drawing.Rectangle]::new($x+$off+[int]((120-$dw)/2),$y+28+[int]((128-$dh)/2),$dw,$dh);$g.DrawImage($src,$dest,$rect,[System.Drawing.GraphicsUnit]::Pixel)}
   $label=if($e.atlasColumns){"$($e.cell -join 'x') | 104 poses /4dir"}else{"$($e.cell -join 'x') | $($e.frames) x $($e.directions)"}; $g.DrawString($label,$font,[System.Drawing.Brushes]::LightGray,$x+5,$y+166)
   $src.Dispose()
  }
  $name="$($group.Name)-$([int]($start/24)+1).png";$out.Save((Join-Path $proof $name),[System.Drawing.Imaging.ImageFormat]::Png)
  $pages+=$name;$g.Dispose();$out.Dispose()
 }
}
# One compact overview; aspect ratios preserved.
$out=[System.Drawing.Bitmap]::new(2400,[int]([Math]::Ceiling($entries.Count/20)*130))
$g=[System.Drawing.Graphics]::FromImage($out);$g.Clear([System.Drawing.Color]::FromArgb(35,43,53))
for($i=0;$i -lt $entries.Count;$i++){
 $e=$entries[$i];$x=($i%20)*120;$y=[int][Math]::Floor($i/20)*130
 $src=[System.Drawing.Bitmap]::new((Join-Path $repo ('public/assets/'+$e.file)))
 $s=[Math]::Min(110.0/$e.cell[0],100.0/$e.cell[1]);$w=[int]($s*$e.cell[0]);$h=[int]($s*$e.cell[1])
 $g.DrawImage($src,[System.Drawing.Rectangle]::new($x+[int]((120-$w)/2),$y,$w,$h),[System.Drawing.Rectangle]::new(0,0,$e.cell[0],$e.cell[1]),[System.Drawing.GraphicsUnit]::Pixel)
 $g.DrawString(($e.id -replace '^eq_',''),$font,[System.Drawing.Brushes]::White,[System.Drawing.RectangleF]::new($x,$y+101,120,29))
 $src.Dispose()
}
$out.Save((Join-Path $PSScriptRoot '../batch-1-revision.png'),[System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$out.Dispose();$font.Dispose()
$pages | ConvertTo-Json -AsArray | Set-Content "$PSScriptRoot/proof-index.json"
Write-Output "Created $($pages.Count) proof pages and overview for $($entries.Count) exported sheets."
