// From the repo root with Node, DejaVu Sans Mono and ffmpeg installed:
// npm install --prefix ./scripts --no-save --package-lock=false @napi-rs/canvas@1.2.1
// node scripts/ascii.cjs   (add --still to skip GIFs)
const {createCanvas} = require('@napi-rs/canvas')
const {spawn} = require('node:child_process')
const {once} = require('node:events')
const fs = require('node:fs')
const glyphs={
  N:['110011','111011','111011','110111','110111','110011','110011'],
  U:['110011','110011','110011','110011','110011','110011','011110'],
  M:['1100011','1110111','1111111','1101011','1100011','1100011','1100011'],
  A:['011110','110011','110011','111111','110011','110011','110011'],
  C:['011110','110011','110000','110000','110000','110011','011110'],
  L:['110000','110000','110000','110000','110000','110000','111111'],
  I:['111111','001100','001100','001100','001100','001100','111111']
}
const W=1200, TAU=2*Math.PI
const ink='#182339', paper='#fff2d6', red='#ef5034'
const sin=Math.sin, round=Math.round
function rect(c,x,y,w,h,color){
  c.fillStyle=color
  c.fillRect(round(x)*5,round(y)*5,round(w)*5,round(h)*5)
}
function text(c,x,y,s,size,color=ink){
  c.fillStyle=color
  c.font='bold '+size+'px "DejaVu Sans Mono"'
  c.textBaseline='middle'
  c.fillText(s,x*5,y*5)
}
function disc(c,x,y,r,color){
  for(let i=-r;i<=r;i++){
    const w=round(Math.sqrt(r*r-i*i))
    rect(c,x-w,y+i,w*2+1,1,color)
  }
}
function tree(c,x,y,h,color){
  rect(c,x,y-h,1,h,color)
  for(let i=1;i<h;i++){
    const w=Math.round(i*.29*(.60+.14*(i%4)))
    rect(c,x-w,y-h+i,2*w+1,1,color)
  }
}
function ridge(c,base,amplitude,phase,color,edge){
  for(let x=0;x<240;x++){
    const y=round(base+amplitude*(sin(x*.045+phase)+.4*sin(x*.12+phase)+.14*sin(x*.42)+.07*sin(x*1.7)))
    rect(c,x,y,1,90-y,color)
    if(edge && x%2===0)text(c,x,y+1,x%6?'/':'^',12,edge)
  }
}
function title(c,t){
  text(c,11,13,'> Numan Hayder',34)
  if(t*4%1<.65)rect(c,70,10,3,6,red)
  for(const [i,letter] of [...'NUMANCLI'].entries()){
    glyphs[letter].forEach((row,j)=>{
      for(let k=0;k<row.length;k++)if(row[k]==='1'){
        const x=11+i*16+k*2,y=21+j*3
        rect(c,x+1,y+1,2,3,'#e9b58e')
      }
    })
  }
  for(const [i,letter] of [...'NUMANCLI'].entries()){
    glyphs[letter].forEach((row,j)=>{
      for(let k=0;k<row.length;k++)if(row[k]==='1'){
        const x=11+i*16+k*2,y=21+j*3
        rect(c,x,y,2,3,i>4?red:ink)
        text(c,x+.15,y+1.55,'#',14,i>4?'#ff8450':'#39485a')
      }
    })
  }
}
function sunrise(c,t){
  rect(c,0,0,240,90,paper)
  disc(c,187,32,23,red)
  for(const [x,y,w] of [[148,24,26],[198,35,40],[177,41,26],[130,9,22],[209,16,19]]){
    const dx=round(3*sin(TAU*t+x))
    rect(c,x+dx,y,w,1,'#ffce9a')
    rect(c,x+dx+5,y-1,w*.5,1,'#ffce9a')
    rect(c,x+dx-5,y+2,w*.4,1,'#ffce9a')
  }
  for(let i=0;i<5;i++){
    const x=round(250-300*((t+.27+i*.034)%1))
    const y=round(5+Math.min(1,Math.max(0,(x-85)/50))*(10+6*sin(x*.036))+i%3*1.2)
    const flap=round(sin(TAU*t*7+i))
    text(c,x,y,flap===1?'\\_/':flap===0?'---':'/‾\\',14,ink)
  }
  title(c,t)
  ridge(c,54,7,2,'#f5ad78','#ffce93')
  ridge(c,59,8,1,'#c46b58','#e38c69')
  ridge(c,65,6,0,'#694657','#995966')
  for(let x=0;x<240;x+=3)tree(c,x,70,round(4+2*sin(x*43)), '#44374d')
  rect(c,0,70,240,20,'#fa9968')
  for(let i=0;i<10;i++){
    const y=71+i*2
    const dx=round(3*sin(TAU*t+i))
    const span=round(12+6*sin(i*24+TAU*t))
    rect(c,187+dx-span,y,2*span,1,i%2?'#ffce8e':paper)
    for(let j=0;j<8;j++){
      text(c,(j*31+i*17)%244+dx,y,'~'.repeat(2+(j+i)%6),16,j%3?'#df7160':'#ffdc94')
    }
  }
  for(let x=0;x<240;x++){
    const y=Math.min(69+x*.21,52+(240-x)*.65)+sin(x*.23)*1.5
    rect(c,x,y,1,Math.max(0,91-y),ink)
    if(x%4===0 && y<88)tree(c,x,round(y+2),round(7+4*sin(x*13)+Math.max(0,16-x, x-218)),ink)
  }
  // A cabin on the near bank.
  rect(c,31,67,17,14,ink)
  for(let j=0;j<7;j++)rect(c,36-j,61+j,7+j*2,1,ink)
  rect(c,42,59,2,6,ink)
  for(let i=0;i<3;i++){
    const q=(t+i/3)%1
    text(c,42+q*4,58-10*q,'~',14,'#ad6859')
  }
  for(let i=0;i<3;i++)rect(c,33+i*5,69,3,3,i===1?red:'#ffcc78')
}
function night(c,t){
  rect(c,0,0,240,38,ink)
  for(let i=0;i<82;i++){
    const x=i*73%240,y=(i*i*17+i*11)%23
    if(x<122 && y>4 && y<17) continue
    text(c,x,y,sin(TAU*t+i)>.91?'+':'.',13,'#a0b8cc')
  }
  disc(c,191,11,7,paper)
  disc(c,188,9,6,ink)
  text(c,10,11,'~/numancli $ exit',32,paper)
  if(t*4%1<.65)rect(c,77,8,3,6,'#ff9560')
  ridge(c,24,3,1,'#34425e')
  for(let x=0;x<240;x+=4)tree(c,x,36,round(6+4*sin(x*7)), '#10182b')
  rect(c,0,30,240,2,'#0c1424')
  for(let x=0;x<240;x+=20)rect(c,x,31,2,7,'#0c1424')
  for(let i=0;i<4;i++){
    const x=round(378*((t+.66)%1))-136+34*i
    rect(c,x,22,33,8,'#0c1424')
    rect(c,x+1,21,31,1,'#d27960')
    rect(c,x,28,33,1,red)
    for(let j=0;j<6;j++)rect(c,x+2+j*5,23,4,3,(j+i)%4?'#ffbf77':'#764f55')
    if(i===3)rect(c,x+32,26,2,1,paper)
  }
}
async function render(name,height,draw){
  const canvas=createCanvas(W,height), c=canvas.getContext('2d')
  const base='assets/'+name
  draw(c,0)
  fs.writeFileSync(base+'.png',canvas.toBuffer('image/png'))
  if(process.argv.includes('--still')) return
  const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',W+'x'+height,
    '-framerate','10','-i','-','-filter_complex',
    '[0:v]split[a][b];[a]palettegen=stats_mode=full:reserve_transparent=1[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
    '-loop','0',base+'.gif'],{stdio:['pipe','ignore','inherit']})
  const exit=once(ff,'close')
  for(let frame=0;frame<80;frame++){
    draw(c,frame/80)
    if(!ff.stdin.write(canvas.data())) await once(ff.stdin,'drain')
  }
  ff.stdin.end()
  if((await exit)[0])throw Error('ffmpeg failed')
}
// Project tiles use the same five-pixel grid as the landscapes.
function tile(name,title,caption,bg,art){
  const canvas=createCanvas(600,210), c=canvas.getContext('2d')
  rect(c,0,0,120,42,bg)
  text(c,6,16,title,41)
  text(c,6,28,caption,31)
  const box=(x,y,w,h,color=ink)=>rect(c,x+84,y+6,w,h,color)
  art(c,box)
  fs.writeFileSync('assets/'+name+'.png',canvas.toBuffer('image/png'))
}
function projects(){
  tile('linux','terminal-linux','Agent desktop','#a9dfcd',(c,b)=>{
    b(3,4,28,20);b(1,2,28,20);b(2,3,26,18,paper)
    b(4,5,22,13,ink);text(c,90,17,'>_',34,'#a9dfcd')
    b(10,22,10,4);b(6,26,18,2);b(22,19,3,1,red)
  })
  tile('num','nummode','Skill routing','#ffb790',(c,b)=>{
    for(let j=0;j<3;j++){
      for(let x=-14;x<=14;x++){
        const y=2+6*j+Math.abs(x)*.43
        b(x+15,y,1,15-Math.abs(x)*.86)
        if(Math.abs(x)<13)b(x+15,y+1,1,12-Math.abs(x)*.86,[red,'#ff975d',paper][j])
      }
    }
    text(c,96.5,27,'#',35)
  })
  tile('away','Away CLI','Phone approvals','#c9c3f8',(c,b)=>{
    b(7,1,17,30);b(8,2,15,28,paper);b(9,5,13,21,ink)
    b(13,27,5,2);b(14,3,3,1)
    b(14,8,17,12);b(15,9,15,10,'#a9dfcd')
    b(16,19,3,3,ink);b(17,19,1,2,'#a9dfcd')
    for(let i=0;i<8;i++)b(18+i,i<3?13+i:19-i,2,2)
  })
  tile('island','Lost Island','Sway controls','#f8d880',(c,b)=>{
    disc(c,102,18,10,red)
    for(let j=0;j<6;j++)b(3+j*2,26-j,28-j*4,1)
    tree(c,95,29,17,ink);tree(c,101,29,12,ink)
    text(c,84,35,'~~  ~~~',31)
  })
}
async function main(){
  projects()
  await render('sunrise',450,sunrise)
  await render('night',190,night)
}
main().catch(err=>{console.error(err);process.exitCode=1})
