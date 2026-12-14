param([string]$Jobs = "$PSScriptRoot/source-jobs.local.json")
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies @([System.Drawing.Bitmap].Assembly.Location,[System.Drawing.Rectangle].Assembly.Location,'System.Runtime','System.Runtime.InteropServices','System.ComponentModel.Primitives',"$PSHOME/System.Private.Windows.GdiPlus.dll","$PSHOME/System.Private.Windows.Core.dll") -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
public static class ArtExport {
 public static int Cut(Bitmap b,int ideal,int radius,int start,int end,bool vertical) {
  for(int d=0;d<=radius;d++) foreach(int p in new int[]{ideal-d,ideal+d}) {
   if(p<=0 || p>=(vertical?b.Width:b.Height)-1)continue;
   bool clear=true;
   for(int q=start;q<end;q++)if((vertical?b.GetPixel(p,q):b.GetPixel(q,p)).A>16){clear=false;break;}
   if(clear)return p;
  }
  return ideal;
 }
 public static Rectangle Bounds(Bitmap b, Rectangle r) {
  int l=r.Right,t=r.Bottom,rr=-1,bb=-1;
  for(int y=r.Top;y<r.Bottom;y++) for(int x=r.Left;x<r.Right;x++)
   if(b.GetPixel(x,y).A>8){l=Math.Min(l,x);t=Math.Min(t,y);rr=Math.Max(rr,x);bb=Math.Max(bb,y);}
  if(rr<0) throw new Exception("Empty frame");
  return Rectangle.FromLTRB(l,t,rr+1,bb+1);
 }
 public static void Pack(string input,string output,int cols,int rows,int w,int h,bool terrain,int outCols,int anchorY,int maxArtHeight) {
  using(var src=new Bitmap(input)) {
   if(!terrain && src.GetPixel(0,0).A>16) throw new Exception("Opaque background: "+input);
   int count=cols*rows, outRows=count/outCols;
   var bounds=new Rectangle[count]; float scale=1000;
   var ys=new int[rows+1];ys[rows]=src.Height;
   for(int r=1;r<rows;r++)ys[r]=terrain?r*src.Height/rows:Cut(src,r*src.Height/rows,src.Height/rows/5,0,src.Width,false);
   for(int i=0;i<count;i++) {
    int x=i%cols,y=i/cols;
    int left=x==0?0:(terrain?x*src.Width/cols:Cut(src,x*src.Width/cols,src.Width/cols/4,ys[y],ys[y+1],true));
    int right=x==cols-1?src.Width:(terrain?(x+1)*src.Width/cols:Cut(src,(x+1)*src.Width/cols,src.Width/cols/4,ys[y],ys[y+1],true));
    var cell=Rectangle.FromLTRB(left,ys[y],right,ys[y+1]);
    if(!terrain) {
     int clipped=0;
     for(int sx=cell.Left;sx<cell.Right;sx++){if(src.GetPixel(sx,cell.Top).A>160)clipped++;if(src.GetPixel(sx,cell.Bottom-1).A>160)clipped++;}
     for(int sy=cell.Top;sy<cell.Bottom;sy++){if(src.GetPixel(cell.Left,sy).A>160)clipped++;if(src.GetPixel(cell.Right-1,sy).A>160)clipped++;}
     if(clipped>0)throw new Exception("Source frame "+i+" touches boundary ("+clipped+" pixels); inspect cropping before export");
    }
    bounds[i]=terrain?cell:Bounds(src,cell);
    if(!terrain){float maxW=w==256?208:w-16; float maxH=maxArtHeight;scale=Math.Min(scale,Math.Min(maxW/bounds[i].Width,maxH/bounds[i].Height));}
   }
   using(var dst=new Bitmap(outCols*w,outRows*h,PixelFormat.Format32bppArgb))
   using(var g=Graphics.FromImage(dst)) {
    g.Clear(Color.Transparent);g.InterpolationMode=InterpolationMode.HighQualityBicubic;g.PixelOffsetMode=PixelOffsetMode.HighQuality;
    for(int i=0;i<count;i++) {
     var b=bounds[i]; int x=i%outCols*w,y=i/outCols*h;
     float dw=terrain?w:b.Width*scale,dh=terrain?h:b.Height*scale;
     float dx=x+(w-dw)/2,dy=terrain?y:(anchorY>=0?y+anchorY-dh:y+(h-dh)/2);
     using(var cellImage=new Bitmap(w,h,PixelFormat.Format32bppArgb))
     using(var cg=Graphics.FromImage(cellImage))
     using(var attr=new ImageAttributes()) {
      cg.Clear(Color.Transparent);cg.InterpolationMode=InterpolationMode.HighQualityBicubic;cg.PixelOffsetMode=PixelOffsetMode.HighQuality;
      attr.SetWrapMode(WrapMode.TileFlipXY);cg.DrawImage(src,Rectangle.Round(new RectangleF(dx-x,dy-y,dw,dh)),b.X,b.Y,b.Width,b.Height,GraphicsUnit.Pixel,attr);
      int adjustY=anchorY>=0&&!terrain?anchorY-Bounds(cellImage,new Rectangle(0,0,w,h)).Bottom:0;
      g.DrawImageUnscaled(cellImage,x,y+adjustY);
     }
    }
    dst.Save(output,ImageFormat.Png);
   }
  }
 }
 public static int[] Check(string input,int cols,int rows) {
  using(var b=new Bitmap(input)) {
   int cw=b.Width/cols,ch=b.Height/rows,empty=0,edge=0,minMargin=10000,minBottom=10000,maxBottom=0;
   for(int r=0;r<rows;r++) for(int c=0;c<cols;c++) {
    var bounds=Bounds(b,new Rectangle(c*cw,r*ch,cw,ch));
    int margin=Math.Min(Math.Min(bounds.Left-c*cw,(c+1)*cw-bounds.Right),Math.Min(bounds.Top-r*ch,(r+1)*ch-bounds.Bottom));
    minMargin=Math.Min(minMargin,margin);minBottom=Math.Min(minBottom,bounds.Bottom-r*ch);maxBottom=Math.Max(maxBottom,bounds.Bottom-r*ch);
    if(margin==0)edge++;
   }
   for(int y=0;y<b.Height;y++)for(int x=0;x<b.Width;x++)if(b.GetPixel(x,y).A==0)empty++;
   return new int[]{b.Width,b.Height,empty,edge,minMargin,minBottom,maxBottom};
  }
 }
}
'@
$repo = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries = Get-Content -LiteralPath $Jobs -Raw | ConvertFrom-Json
if(Test-Path "$PSScriptRoot/localjobs"){
 $entries += @(Get-ChildItem "$PSScriptRoot/localjobs" -Filter '*.json' | ForEach-Object { Get-Content -LiteralPath $_.FullName -Raw | ConvertFrom-Json })
 $entries = @($entries | Group-Object id | ForEach-Object { $_.Group[-1] })
}
$specs=Import-Csv (Join-Path $repo 'docs/art-assets.csv')
$report = @()
$failures=@()
foreach ($entry in $entries) {
 try {
 $terrain=$entry.kind -eq 'terrain';$sprite=$entry.kind -in @('characters','monsters')
 $w=96;$h=96
 $spec=$specs | Where-Object id -eq $entry.id | Select-Object -First 1
 if($spec){$w=[int]$spec.width;$h=[int]$spec.height}
 if($terrain -or $sprite){$w=256;$h=256}
 $anchor=-1;$maxArtHeight=$h-16
 if($sprite){$anchor=216;$maxArtHeight=174}
 elseif($entry.kind -eq 'npcs'){$anchor=147;$maxArtHeight=126}
 elseif($entry.kind -eq 'buildings'){$anchor=$h-6;$maxArtHeight=$h-16}
 elseif($entry.kind -eq 'props'){
  $anchor=switch($h){128 {120} 72 {68} 160 {148} 260 {236} default {$h-8}}
  $maxArtHeight=$anchor-8
 }
 $dest=Join-Path $repo ('public/assets/'+$entry.file)
 New-Item -ItemType Directory -Force -Path ([IO.Path]::GetDirectoryName($dest)) | Out-Null
 $cols=$entry.cols;$rows=$entry.rows;if($terrain -or $entry.kind -eq 'npcs'){$cols=$entry.cols*$entry.rows;$rows=1}
 [ArtExport]::Pack($entry.source,$dest,$entry.cols,$entry.rows,$w,$h,$terrain,$cols,$anchor,$maxArtHeight)
 $qa=[ArtExport]::Check($dest,$cols,$rows)
 $report += [pscustomobject]@{id=$entry.id;file=$entry.file;cell=@($w,$h);frames=$cols;directions=$rows;size=@($qa[0],$qa[1]);transparentPixels=$qa[2];framesTouchingEdge=$qa[3];minimumMargin=$qa[4];bottomRange=@($qa[5],$qa[6]);status='technical export; visual and animation review required'}
 } catch { $failures += [pscustomobject]@{id=$entry.id;reason=$_.Exception.Message}; Write-Warning "$($entry.id): $($_.Exception.Message)" }
}
ConvertTo-Json -InputObject @($failures) -Depth 5 | Set-Content -Encoding UTF8 -LiteralPath "$PSScriptRoot/failures.local.json"
$report | ConvertTo-Json -Depth 6 | Set-Content -Encoding UTF8 -LiteralPath "$PSScriptRoot/manifest.json"
Write-Output "Exported $($report.Count) sheets; $($failures.Count) failures. See manifest.json and failures.local.json."
