param([ValidateSet('P2','P3')][string]$Priority='P2',[switch]$AllowPartial)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries=@(Get-Content "$PSScriptRoot/manifest.json" -Raw|ConvertFrom-Json)
$expected=if($Priority -eq 'P2'){145}else{156}
if(!$AllowPartial -and $entries.Count -ne $expected){throw "Incomplete $Priority assets: $($entries.Count)/$expected"}
$font=[System.Drawing.Font]::new('Consolas',10)
$brush=[System.Drawing.Brushes]::White
$cols=4;$tw=250;$th=182;$rows=[int][Math]::Ceiling($entries.Count/$cols)
$sheet=[System.Drawing.Bitmap]::new(1000,$rows*$th)
$g=[System.Drawing.Graphics]::FromImage($sheet);$g.Clear([System.Drawing.Color]::FromArgb(27,38,48))
for($i=0;$i -lt $entries.Count;$i++){
 $e=$entries[$i];$x=($i%$cols)*$tw;$y=[int][Math]::Floor($i/$cols)*$th
 $src=[System.Drawing.Bitmap]::new("$repo/public/assets/$($e.file)")
 $g.DrawString($e.id,$font,$brush,$x+4,$y+3)
 $g.FillRectangle([System.Drawing.Brushes]::WhiteSmoke,$x+125,$y+24,121,150)
 $sw=[int]$e.cell[0];$sh=[int]$e.cell[1];$scale=[Math]::Min(112.0/$sw,140.0/$sh)
 $dw=[int]($sw*$scale);$dh=[int]($sh*$scale);$rect=[System.Drawing.Rectangle]::new(0,0,$sw,$sh)
 foreach($dx in @(0,125)){$g.DrawImage($src,[System.Drawing.Rectangle]::new($x+$dx+[int]((121-$dw)/2),$y+28+[int]((140-$dh)/2),$dw,$dh),$rect,[System.Drawing.GraphicsUnit]::Pixel)}
 $src.Dispose()
}
$g.Dispose();$sheet.Save("$PSScriptRoot/../batch-$($Priority.Substring(1)).png",[System.Drawing.Imaging.ImageFormat]::Png)
$pages=[int][Math]::Ceiling($rows/6)
for($p=0;$p -lt $pages;$p++){
 $h=[Math]::Min(1092,$sheet.Height-$p*1092)
 $b=$sheet.Clone([System.Drawing.Rectangle]::new(0,$p*1092,1000,$h),[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
 $b.Save("$PSScriptRoot/contact-$($p+1).png",[System.Drawing.Imaging.ImageFormat]::Png);$b.Dispose()
}
$sheet.Dispose();$font.Dispose()
Write-Output "Contact sheet: $($entries.Count) assets / $pages mobile pages"
