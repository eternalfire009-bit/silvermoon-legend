$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies @([System.Drawing.Bitmap].Assembly.Location,[System.Drawing.Rectangle].Assembly.Location,'System.Runtime','System.Runtime.InteropServices','System.ComponentModel.Primitives',"$PSHOME/System.Private.Windows.GdiPlus.dll","$PSHOME/System.Private.Windows.Core.dll") -TypeDefinition @'
using System;
using System.Drawing;
public static class AssetAudit {
 public static int[] Scan(string path,int cw,int ch) {
  using(var b=new Bitmap(path)){
   int cols=b.Width/cw,rows=b.Height/ch,empty=0,edge=0,minMargin=10000,minBottom=10000,maxBottom=0,trans=0;
   for(int r=0;r<rows;r++)for(int c=0;c<cols;c++){
    int l=cw,t=ch,rr=-1,bb=-1;
    for(int y=0;y<ch;y++)for(int x=0;x<cw;x++){
     int a=b.GetPixel(c*cw+x,r*ch+y).A;
     if(a==0)trans++;
     if(a>8){l=Math.Min(l,x);t=Math.Min(t,y);rr=Math.Max(rr,x);bb=Math.Max(bb,y);}
    }
    if(rr<0){empty++;continue;}
    int margin=Math.Min(Math.Min(l,cw-rr-1),Math.Min(t,ch-bb-1));
    if(margin==0)edge++;
    minMargin=Math.Min(minMargin,margin);minBottom=Math.Min(minBottom,bb+1);maxBottom=Math.Max(maxBottom,bb+1);
   }
   return new int[]{b.Width,b.Height,empty,edge,minMargin,minBottom,maxBottom,trans};
  }
 }
}
'@
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$manifest=@(Get-Content "$PSScriptRoot/manifest.json" -Raw | ConvertFrom-Json)
$specs=@(Import-Csv (Join-Path $repo 'docs/art-assets.csv') | Where-Object priority -eq 'P1')
if($manifest.Count -ne 238){throw "Expected238 entries, got $($manifest.Count)"}
$results=@();$errors=@()
foreach($s in $specs){
 $e=$manifest | Where-Object id -eq $s.id | Select-Object -First 1
 if(!$e -or $e.file -ne $s.filename){$errors+="Missing/path mismatch $($s.id)";continue}
 $path=Join-Path $repo ('public/assets/'+$e.file)
 if(!(Test-Path -LiteralPath $path)){$errors+="Missing PNG $($s.id)";continue}
 $q=[AssetAudit]::Scan($path,$e.cell[0],$e.cell[1])
 $terrain=$s.category -eq 'terrain';$sprite=$s.category -in @('characters','monsters')
 $hash=(Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLower()
 $issues=@()
 if($q[0] -ne $e.size[0] -or $q[1] -ne $e.size[1]){$issues+='size'}
 if($hash -ne $e.sha256){$issues+='hash'}
 if($q[2] -ne 0){$issues+='empty frames'}
 if(!$terrain -and ($q[3] -ne 0 -or $q[7] -eq 0)){$issues+='alpha/margin'}
 if($sprite -and ($q[5] -ne 216 -or $q[6] -ne 216)){$issues+='anchor'}
 if($s.category -eq 'npcs' -and ($q[5] -ne 147 -or $q[6] -ne 147)){$issues+='NPC anchor'}
 if($issues.Count){$errors+="$($s.id): $($issues -join ',')"}
 $results += [pscustomobject]@{id=$s.id;size=@($q[0],$q[1]);framesScanned=[int](($q[0]/$e.cell[0])*($q[1]/$e.cell[1]));emptyFrames=$q[2];visibleFramesTouchingEdge=$q[3];minimumVisibleMargin=$q[4];visibleBottomRange=@($q[5],$q[6]);fullyTransparentPixels=$q[7];sha256=$hash;pass=($issues.Count -eq 0)}
}
$gifResults=@()
$expectedAnimations=@(Get-Content "$PSScriptRoot/animation-manifest.json" -Raw | ConvertFrom-Json)
foreach($gif in (Get-ChildItem "$PSScriptRoot/animations" -Filter '*.gif')){
 $b=[System.Drawing.Image]::FromFile($gif.FullName)
 $count=$b.GetFrameCount([System.Drawing.Imaging.FrameDimension]::Time)
 $gifResults += [pscustomobject]@{file=$gif.Name;frames=$count;width=$b.Width;height=$b.Height}
 if($count -lt 2){$errors+="Nonanimated GIF $($gif.Name)"}
 $expected=$expectedAnimations | Where-Object id -eq $gif.BaseName | Select-Object -First 1
 if(!$expected -or $count -ne ($expected.frames*$expected.directions)){$errors+="Unexpected GIF frame count $($gif.Name)"}
 $b.Dispose()
}
if($gifResults.Count -ne 59){$errors+="Expected59 GIFs, found $($gifResults.Count)"}
$report=[pscustomobject]@{scope='Technical PNG/atlas/GIF checks; not mobile art acceptance';alphaVisibilityThreshold=8;assets=$results.Count;passed=@($results | Where-Object pass).Count;animationPreviews=$gifResults.Count;errors=$errors;results=$results;gifs=$gifResults}
$report | ConvertTo-Json -Depth 8 | Set-Content "$PSScriptRoot/qa.json" -Encoding UTF8
if($errors.Count){throw ($errors -join '; ')}
Write-Output "PASS: $($results.Count) canonical assets, $($gifResults.Count) animated GIFs, dimensions/alpha/margins/anchors/hashes verified."
