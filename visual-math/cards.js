'use strict';
const ink='#1e3655',aqua='#06776f',hot='#c34a25',pale='#b4e6da',gold='#ffdf9f',gray='#97aabe';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),pt=(x,y)=>x+','+y;
function svg(s){return '<svg viewBox="0 0 200 114" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function line(x,y,u,v,c=ink,w=2.5,d=''){return '<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'}
function txt(x,y,s,z=15,c=ink){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,sans-serif" font-weight="600" font-size="'+z+'" fill="'+c+'">'+String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>'}
function dot(x,y,r=4,c=hot,b=c,w=1.5){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+b+'" fill="'+c+'" stroke-width="'+w+'"/>'}
function rect(x,y,w,h,c='none',b=ink,t=2){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="'+b+'" stroke-width="'+t+'" fill="'+c+'"/>'}
function poly(s,c=pale,b=ink,w=2.5){return '<polygon points="'+s+'" stroke="'+b+'" stroke-width="'+w+'" fill="'+c+'"/>'}
function reg(n,r=42,x=100,y=56,u=0){return poly(seq(n,i=>pt(x+r*Math.sin(i*2*Math.PI/n+u),y-r*Math.cos(i*2*Math.PI/n+u))+' '))}
function arrow(x,y,u,v,both=false,c=ink){let tip=(x,y,u,v)=>'<g transform="translate('+u+' '+v+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')">'+poly('0,0 -9,-4 -9,4',c,c,1)+'</g>';return line(x,y,u,v,c)+tip(x,y,u,v)+(both?tip(u,v,x,y):'')}
function block(...rows){return rows.map((r,i)=>{let h=r[0]=='*',s=h?r.slice(1):r,y=57+(i-(rows.length-1)/2)*29;return (h?rect(8,y-13,184,26,'#ffe8ce','none'): '')+txt(100,y+6,s,Math.min(rows.length==1?24:19,275/s.length),h?hot:ink)}).join('')}
function focus(arr,k){let w=165/arr.length;return arr.map((s,i)=>(i==k?rect(17+i*w,36,w,41,gold,hot):'')+txt(17+(i+.5)*w,64,s,Math.min(22,w*.85),i==k?hot:ink)).join('')}
function ang(d,r=60,x=83,y=79){
 let a=d*Math.PI/180,u=Math.cos(a),v=-Math.sin(a);
 return line(x,y,x+r,y)+line(x,y,x+r*u,y+r*v)+(d==90?rect(x,y-15,15,15,'none',hot,3):'<path d="M '+(x+22)+' '+y+' A22 22 0 '+(d>180?1:0)+' 0 '+(x+22*u)+' '+(y+22*v)+'" fill="none" stroke="'+hot+'" stroke-width="4"/>')}
function cube(k=0){return poly('54,40 84,18 146,18 116,40',k===3?gold:'#e6f4f4')+poly('116,40 146,18 146,79 116,101',k===3?gold:pale)+rect(54,40,62,61,k===1||k===3?gold:'white')+(k===2?line(116,40,116,101,hot,6):k===4?dot(116,40,6):'')}
function strip(n,k,y=37,x=16,w=168,h=35){return seq(n,i=>rect(x+i*w/n,y,w/n,h,i<k?pale:'white',ink,1.6))}
function graph(k=0,points=[],labels=false){let s=seq(9,i=>line(32+i*17,9,32+i*17,105,'#d2dfe6',1)+line(32,9+i*12,168,9+i*12,'#d2dfe6',1))+arrow(26,57,180,57,false,k==1?hot:ink)+arrow(100,108,100,3,false,k==2?hot:ink)+txt(189,61,'x',13)+txt(114,12,'y',13);
 if(labels)s+=txt(117,69,1,11)+txt(91,49,1,11);
 if(k===3)s+=dot(100,57,5);
 return s+points.map(([x,y])=>dot(100+17*x,57-12*y,4)).join('')}
function bars(v=[3,5,2,4],types='bar',labels=[]){let m=Math.max(...v),w=156/v.length,Y=i=>90-62*v[i]/m,X=i=>24+w*(i+.5);return line(22,13,22,90)+line(22,90,183,90)+seq(v.length,i=>(types=='line'?(i?line(X(i-1),Y(i-1),X(i),Y(i),aqua):'')+dot(X(i),Y(i)):rect(24+i*w+(types=='bar'?5:0),Y(i),w-(types=='bar'?10:0),90-Y(i),i%2?pale:gold,ink,1.5))+txt(X(i),Y(i)-5,v[i],13)+txt(X(i),105,labels[i]||'ABCD'[i],12))}
const cards=[],ref={};
function add(t,rows,pics={}){
 for(let row of rows.trim().split('\n')){
 let [meta,...r]=row.split('|'),[n,g,...d]=meta.split(' '),i=+n,[word,mid]=terms[t][i],id=t+'.'+i;
 let pic=pics[i]||block(...r);
 if(!d.length||!pic)throw Error(id);
 let item={t,i,id,word,mid,g,def:d.join(' '),pic:svg(pic)};cards.push(item);ref[id]=item}}
const seg=line(31,57,169,57)+dot(31,57,4,ink)+dot(169,57,4,ink),par=line(21,35,179,35)+line(21,78,179,78),trans=line(67,106,138,7,hot,3),tri=poly('32,90 115,15 166,90'),ring=dot(100,57,43,'white',ink,3),center=dot(100,57,3,ink);
function pair(z){return par+trans+[[[99,45],[106,68]],[[142,23],[60,89]],[[142,23],[112,66]]][z].map(([x,y])=>dot(x,y,6,aqua)).join('')}
add(0,`
0 end An exact location with no length or width. A single dot marks it.
1 end A straight path continuing forever in both directions. Look for two arrowheads.
2 end A straight path starting at one endpoint and extending forever in one direction.
3 end A finite straight path between two endpoints. Neither end has an arrow.
4 mark The marked point where a finite path stops.
5 flat An endless flat surface. A slanted patch represents only part of it.
6 relation Paths do this when they meet or cross. Look for their shared point.
7 mark The common endpoint at the corner of an angle.
8 orient A sloping line that is neither horizontal nor vertical.
9 relation Two lines in one plane that stay the same distance apart and never meet.
10 relation Lines that meet at 90°. The small square is the clue.
11 half A line that cuts a segment into equal lengths at a right angle.
12 split To cut something into two equal parts. Matching tick marks confirm equal lengths.
13 opening The opening between two rays sharing an endpoint.
14 half A ray splitting one opening into two equal angles.
15 angle An opening wider than 0° but smaller than 90°.
16 angle An opening of exactly 90°, shown by a small square.
17 angle An opening greater than 90° and less than 180°.
18 measure One of 360 equal units in a full turn. The raised circle stands for this unit.
19 measure A marked semicircular tool for measuring turns. Start at the correct zero.
20 sums Two angles whose measures total 90°. Together they make a right angle.|35° + 55°|*90°
21 sums Two angles whose measures total 180°. Together they make a straight angle.|68° + 112°|*180°
22 cut A line crossing two or more other lines at different points.
23 pair Two angles between the lines on opposite sides of the crossing line.
24 pair Two angles outside the lines on opposite sides of the crossing line.
25 pair Angles in matching corners at two intersections. Look on the same side of the crossing line.
26 location An angle formed inside a polygon at a corner.
27 location An outside angle formed by one side and the extension of the next side.
28 orient A direction running straight left to right, level with the horizon.
29 orient A direction running straight up and down.
30 angle A half turn of exactly 180°. Its rays point in opposite directions.
31 angle An opening greater than half a turn but smaller than one full turn.
`,{0:dot(91,53,6)+txt(109,47,'P'),1:arrow(20,57,180,57,true),2:arrow(25,57,178,57)+dot(25,57),3:seg,4:seg+dot(31,57,7)+arrow(56,20,36,47),5:poly('20,89 60,25 181,25 141,89')+txt(96,60,'P'),6:line(38,90,162,22)+line(38,22,162,90)+dot(100,56,6),7:line(50,86,166,86)+line(50,86,111,20)+dot(50,86,7),8:arrow(37,94,163,20,true),9:par,10:line(30,55,170,55)+line(71,9,71,100)+rect(71,41,14,14,'none',hot),11:seg+line(100,9,100,104,hot)+rect(100,45,12,12)+line(65,51,65,63)+line(135,51,135,63),12:seg+dot(100,57,5)+txt(65,42,'4')+txt(135,42,'4')+line(65,51,65,63)+line(135,51,135,63),13:ang(63),14:ang(90,82,58,98)+line(58,98,137,19,hot)+txt(80,50,'45°',13)+txt(112,84,'45°',13),15:ang(42),16:ang(90),17:ang(127),18:txt(91,75,'75',46)+txt(128,57,'°',42,hot),19:'<path d="M20 93 A80 80 0 0 1 180 93Z" fill="#d4f3eb" stroke="'+ink+'" stroke-width="2"/>'+seq(19,i=>'<g transform="rotate('+(-10*i)+' 100 93)">'+line(180,93,i%3?173:165,93)+'</g>')+txt(100,49,'90°')+txt(154,86,'0°',12),22:par+trans,23:pair(0),24:pair(1),25:pair(2),26:tri+dot(62,79,6),27:tri+line(166,90,196,90)+dot(176,77,6),28:arrow(20,56,180,56,true),29:arrow(100,8,100,106,true),30:ang(180,71,100,77),31:ang(267,45,85,55)})

const pent=reg(5),prism=poly('27,48 56,21 173,21 144,48','#ecfaf7')+poly('144,48 173,21 173,73 144,100')+rect(27,48,117,52,'white'),tube='<path d="M62 24 V88 A38 14 0 0 0 138 88 V24" fill="'+pale+'" stroke="'+ink+'" stroke-width="2.5"/><ellipse cx="100" cy="24" rx="38" ry="14" fill="white" stroke="'+ink+'" stroke-width="2.5"/>';
add(1,`
0 ta A triangle with all three angles less than 90°.
1 ta A triangle with a 90° corner. Check the square mark.
2 ta A triangle with one angle greater than 90°.
3 ts A triangle with all three side lengths equal.
4 ts A triangle with at least two equal sides. Here exactly two lengths match.
5 ts A triangle whose three side lengths are different.
6 shape Any closed flat figure made only of straight sides.
7 regular A polygon with equal sides and equal angles. A regular hexagon is one example.
8 four Any polygon with four sides. Its interior angles total 360°.
9 quad A quadrilateral with both pairs of opposite sides parallel.
10 quad A quadrilateral with four 90° angles. Neighboring sides may have different lengths.
11 quad A quadrilateral with four equal sides. The corners may be slanted.
12 quad A quadrilateral with equal sides and four right angles.
13 trap In this workbook, a quadrilateral with exactly one pair of parallel sides.
14 trap In this workbook, a quadrilateral with no parallel sides.
15 count A five-sided polygon. Count each edge once.
16 count A six-sided polygon, like one honeycomb cell.
17 count A seven-sided polygon. Start at the top and count the edges.
18 count An eight-sided polygon, like a stop sign.
19 link A segment joining two corners of a polygon that are not neighbors.
20 convex A polygon with an inward dent and at least one interior angle greater than 180°.
21 convex A polygon without a dent. Every segment joining two of its points stays inside or on it.
`,{0:poly('41,92 91,14 160,92')+txt(91,48,'70°',12)+txt(66,85,'57°',11)+txt(130,85,'53°',11),1:poly('47,93 47,19 164,93')+rect(47,78,15,15,'white',hot),2:poly('21,88 73,43 179,88')+txt(82,67,'116°',12),3:poly('52,98 100,15 148,98')+txt(65,55,6)+txt(135,55,6)+txt(100,92,6),4:poly('38,92 100,16 162,92')+txt(56,53,5)+txt(144,53,5)+txt(100,85,6),5:poly('47,92 47,20 143,92')+txt(34,62,3)+txt(95,85,4)+txt(106,48,5),6:poly('15,81 39,19 96,41 162,21 183,92 88,101 56,78'),7:reg(6)+seq(6,i=>'<g transform="rotate('+(60*i+30)+' 100 56)">'+line(100,16,100,24,hot)+'</g>'),8:poly('18,87 62,20 138,40 172,88')+txt(91,68,'4 sides'),9:poly('22,90 60,23 180,23 142,90'),10:rect(30,24,140,66,pale)+rect(30,24,13,13),11:poly('20,57 100,15 180,57 100,99')+txt(100,62,'4 equal sides',12),12:rect(59,16,82,82,pale)+rect(59,16,13,13),13:poly('23,89 61,24 139,24 177,89'),14:poly('30,88 69,21 158,41 174,98'),15:pent,16:reg(6),17:reg(7),18:reg(8,45,100,57,Math.PI/8),19:pent+line(100,14,125,90,hot,4),20:poly('29,23 89,52 164,23 147,93 40,93'),21:poly('27,50 82,16 171,45 140,96 48,96')+line(27,50,140,96,hot,2,'4 4')})
add(2,`
0 curve A flat curve whose points are all the same distance from the center.
1 circle A segment from the center to the rim. It is half the diameter.
2 circle A segment across a circle through its center, from rim to rim.
3 circle The distance around the entire rim of a circle. Straighten the rim to measure it.
4 curve Two or more circles sharing one center and having different radii.
5 circle A slice of a circle enclosed by two radii and the arc between them.
6 tool A hinged tool with a fixed point and a pencil tip for drawing circles.
7 tool The constant found by dividing any circle’s circumference by its diameter.|C ÷ d|*3.14159…
`,{0:ring+center+seq(8,i=>dot(100+43*Math.cos(i*Math.PI/4),57+43*Math.sin(i*Math.PI/4),3,aqua)),1:ring+line(100,57,143,57,hot,5)+center,2:ring+line(57,57,143,57,hot,5)+center,3:dot(100,51,37,'none',hot,5)+line(16,103,184,103,hot,5),4:ring+dot(100,57,23,'none',aqua,3)+center,5:ring+'<path d="M100 57 V14 A43 43 0 0 1 143 57Z" fill="'+gold+'" stroke="'+hot+'" stroke-width="3"/>',6:line(60,100,100,21,ink,6)+line(100,21,140,100,aqua,6)+line(80,60,120,60)+dot(100,21,8)+line(100,13,100,6)})
add(3,`
0 solid A three-dimensional object. It has length, width and depth.
2 flatface A solid bounded entirely by flat polygons. No curved surface is allowed.
3 box A solid with six identical square faces and twelve equal edges.
4 box A box with six rectangular faces. Its three dimensions can differ.
5 box A solid with two matching triangular bases and three side faces.
6 solidtype A solid with congruent parallel polygon bases joined by parallelograms.
7 solidtype A solid with one polygon base and triangular faces meeting at a single tip.
8 round A solid with two congruent parallel circular bases joined by a curved surface.
9 round A solid with a circular base tapering to a single tip.
10 round A round surface with every point equally far from its center.
11 part One flat surface of a solid. The highlighted square is one example.
12 part The segment along which two flat faces meet.
13 model A flat arrangement of faces that folds into a solid.
14 space The space inside a solid, measured in cubic units.
15 space The combined area of all outside faces or surfaces, in square units.
16 part A corner where edges meet. Look for the single marked point.
17 part A surface that bends, like the side of a can.
18 unit A cube with edge length one unit. Its volume is one cubic unit.
`,{0:cube()+txt(30,68,'h')+txt(86,113,'w',12)+txt(146,97,'d',13),2:poly('100,8 45,57 100,106 155,57')+line(45,57,100,70)+line(100,70,155,57)+line(100,8,100,106),3:cube(),4:prism,5:poly('25,88 57,28 137,17 175,77 95,88')+poly('25,88 57,28 95,88','white')+line(57,28,137,17)+line(57,28,95,88),6:prism+txt(100,80,'2 equal ends',12),7:poly('32,78 100,9 169,78 105,102')+line(100,9,105,102)+line(32,78,169,78,gray,1.8,'5 5'),8:tube,9:poly('53,87 100,10 147,87')+'<ellipse cx="100" cy="87" rx="47" ry="15" fill="#b4e6da" stroke="'+ink+'" stroke-width="2"/>',10:ring+'<ellipse cx="100" cy="57" rx="43" ry="13" fill="none" stroke="'+aqua+'" stroke-width="2" stroke-dasharray="4 3"/>',11:cube(1),12:cube(2),13:seq(4,i=>rect(40+i*30,42,30,30,pale))+rect(70,12,30,30,gold)+rect(70,72,30,30,gold),14:prism+txt(87,80,'cm³',23,hot),15:cube(3)+txt(85,77,'cm²',19,hot)+txt(167,54,'× 6',14),16:cube(4),17:tube+arrow(22,54,78,55,false,hot),18:cube()+txt(42,75,1)+txt(85,113,1,12)+txt(140,102,1)})

const mirror=poly('30,84 30,28 77,84')+line(100,8,100,106,gray,2,'4 4')+poly('170,84 170,28 123,84',gold),shift=poly('23,84 23,28 70,84')+arrow(76,56,118,56)+poly('125,84 125,28 172,84',gold);
function numberline(vals){return arrow(12,55,188,55,true)+seq(7,i=>line(34+22*i,50,34+22*i,60)+txt(34+22*i,79,i-3,13)+(vals.includes(i-3)?dot(34+i*22,55,5):''))}
add(4,`
0 measure2 The total distance around a flat figure. Add all the side lengths.
1 measure2 The amount of flat space covered, counted in square units.
2 dim The perpendicular distance from a base to the opposite vertex or parallel side.
3 dim The side chosen as the reference for measuring perpendicular height.
4 units The amount a container can hold, often given in liters or gallons.
5 units The amount of matter in an object. A balance compares it in grams or kilograms.|balance|*450 g
6 units The force of gravity on an object. A spring scale can measure it in newtons.|gravity ↓|*12 N
7 system The decimal measurement family using units such as meters, grams and liters. SI is its modern standard.|*m   kg   s|cm   g   mL
9 system A measurement system using inches, feet, pounds and gallons.|*in   ft   yd|lb   gal
10 system A conversion fraction equal to one. Place the unit you want to cancel on the opposite side.|3 ft × (12 in / 1 ft)|*36 in
11 temp The temperature scale on which water freezes at 0 and boils at 100 at sea level.|ice    0°|*boil    100°
12 temp The temperature scale on which water freezes at 32 and boils at 212 at sea level.|ice    32°|*boil    212°
13 time The part of a day from midnight to just before noon.|07∶30|*before school
14 time The part of a day from noon to just before midnight.|19∶30|*after dinner
16 region A figure built from simpler shapes. Split it at the dashed line.
17 region The filled part of a larger shape. Here it covers three of five equal pieces.
`,{0:rect(29,22,142,70,'none',hot,5)+txt(100,64,'cm',20),1:seq(15,i=>rect(35+i%5*26,18+26*Math.floor(i/5),26,26,pale,ink,1.3)),2:tri+line(115,15,115,90,hot,4)+rect(115,78,12,12),3:tri+line(32,90,166,90,hot,5),4:rect(69,14,62,88)+rect(70,36,60,65,pale,'none')+txt(100,69,'2 L')+seq(4,i=>line(70,24+i*17,79,24+i*17)),16:poly('42,16 97,16 97,53 159,53 159,99 42,99')+line(97,53,97,99,hot,3,'4 4'),17:strip(5,3)})
add(5,`
0 change A rule that moves, turns, flips or resizes a figure. Compare the before and after shapes.|before   →   after|△   →   ▷
1 move A flip across a line. Matching points are equally far from the mirror.
2 move A slide. Every point moves the same distance in the same direction.
3 move A turn about a fixed point. Orientation changes while size stays the same.
4 sym A fold line that makes two halves match exactly.
5 sym A match after a turn smaller than 360°. A square matches every quarter turn.
6 size The same shape and size. One figure could fit exactly over the other.
7 size Equal corresponding angles and proportional side lengths. The size may change.
8 match Features in matching positions on two figures. Compare the two marked sides.
9 map A relationship between a map distance and the distance it represents.|*1 cm ↔ 5 km|0     5     10 km
10 map A flat plan whose lengths are proportional to the real object.
11 size The number multiplying every original length to produce the new length.|3 → 12     5 → 20|*× 4
12 map A three-dimensional miniature with all lengths reduced in the same ratio.
13 map The key telling what a map’s symbols represent.|▲  peak|●  town|▬  road
`,{1:mirror,2:shift,3:poly('100,58 50,58 50,25')+poly('100,58 100,108 67,108',gold)+dot(100,58)+txt(136,42,'turn',13),4:poly('100,10 38,96 162,96')+line(100,5,100,106,hot,3,'5 4'),5:rect(61,18,78,78,pale)+txt(100,68,'↻',38,hot),6:rect(22,33,60,48,pale)+rect(116,33,60,48,gold),7:rect(15,45,50,30,pale)+rect(86,30,100,60,gold),8:rect(15,45,50,30,pale)+rect(86,30,100,60,pale)+line(15,45,65,45,hot,5)+line(86,30,186,30,hot,5),10:rect(26,9,148,72,pale)+line(100,9,100,81)+line(100,41,174,41)+txt(100,102,'1 cm ↔ 2 m',14),12:prism+txt(86,80,'1 to 50',14)})
add(6,`
0 example A case that breaks a rule. One odd number disproves the claim that every number is even.|All numbers even?|*7   ✕
1 sets The positive whole numbers, beginning at 1 and going up by ones.|*1, 2, 3, 4, …
2 sets Zero together with all the positive counting numbers.|*0, 1, 2, 3, …
3 sets Positive and negative whole steps and zero, with no fractional steps.|*…, −2, −1, 0, 1, 2, …
4 sets Numbers expressible as a ratio of integers with a nonzero denominator. Decimals terminate or repeat.|*3/4   −2/5   1/3|0.75   −0.4   0.333…
5 sets Numbers whose decimals never stop or settle into a repeating pattern.|*π     √2     √5
6 sign Numbers to the right of zero on a horizontal number line.
7 sign Numbers to the left of zero on a horizontal number line.
8 sign A pair equally distant from zero on opposite sides. Their sum is zero.
9 axis A straight scale with equal intervals showing numbers in order.
10 parity Integers divisible by two. Every dot has a partner.
11 parity Integers leaving one unpaired item when grouped in twos.
12 prime A whole number greater than one with exactly two positive factors.|13|*1 × 13 only
13 prime A whole number greater than one with more than two positive factors.|12|*1 × 12    2 × 6    3 × 4
14 power A number made by multiplying an integer by itself. The dots form equal rows and columns.
15 digit One symbol from 0 through 9. The highlighted symbol is one of them.
16 digit The value a digit has because of its position. A 6 in the hundreds means 600.|*6 in 642|6 × 100 = 600
17 dec A number written using base-ten positions, here with a fractional part after the point.|*7.625|7 + 625/1000
18 dec Positions to the right of the decimal point. Count even the final zeros.|4.0850|*4 positions
19 dec The mark separating ones from tenths.
20 repr A sum showing the value contributed by each digit.|523|*500 + 20 + 3
21 repr Replace a number with the closest value at a specified place.|*378 → 380|nearest ten
22 repr Find a useful approximate result using simpler nearby numbers.|49 × 21|*≈ 50 × 20 ≈ 1,000
`,{6:numberline([1,2,3]),7:numberline([-3,-2,-1]),8:numberline([-2,2]),9:numberline([]),10:seq(8,i=>dot(46+i%4*36,41+32*Math.floor(i/4),9,aqua)),11:seq(7,i=>dot(46+i%4*36,41+32*Math.floor(i/4),9,i===3?hot:aqua)),14:seq(16,i=>dot(64+i%4*24,20+24*Math.floor(i/4),7,aqua)),15:focus('9724'.split(''),1),19:focus(['3','.','6','2'],1)})
const eqs=['7 + 5 = 12','7 + 5 = 12','17 − 9 = 8','17 − 9 = 8','17 − 9 = 8','6 × 4 = 24','6 × 4 = 24','24 ÷ 6 = 4','24 ÷ 6 = 4','24 ÷ 6 = 4'];
let ops={};eqs.forEach((v,i)=>ops[i]=focus(v.split(' '),[0,4,0,2,4,2,4,0,2,4][i]));
add(7,`
0 op A number being added. Either number before the equals sign in this addition fits.
1 op The result of adding numbers together.
2 op The starting amount from which something is subtracted.
3 op The amount taken away in a subtraction.
4 op The result after subtracting one number from another.
5 op A number being multiplied by another number.
6 op The result of a multiplication.
7 op The total being divided into groups.
8 op The number you divide by. It must be nonzero.
9 op The result of a division.
10 signs Adding signed quantities. Move left when adding a negative number.|+4 + (−7)|*−3
11 inverse Two operations that undo one another. Retrace the first step to return to the start.|8 → × 3 → 24|*24 → ÷ 3 → 8
12 family Related facts made from the same three numbers and two inverse operations.|3 + 4 = 7    4 + 3 = 7|7 − 4 = 3    7 − 3 = 4
13 basic The four basic ways to combine or split numbers.|*+     −     ×     ÷
14 steps Work inside grouping symbols, then powers. Multiply or divide left to right, then add or subtract left to right.|6 + 2 × 5|*6 + 10|16
15 prop Changing the order of addends keeps the total unchanged.|*7 + 3 = 3 + 7
16 prop Changing the order of factors keeps the product unchanged.|*7 × 3 = 3 × 7
17 prop Regrouping addends leaves the sum unchanged. The order stays fixed.|(2 + 3) + 4|*2 + (3 + 4)
18 prop Regrouping factors leaves the product unchanged. The order stays fixed.|(2 × 3) × 4|*2 × (3 × 4)
19 prop Adding zero leaves the original number unchanged.|*19 + 0 = 19
20 prop Multiplying by one leaves the original number unchanged.|*19 × 1 = 19
21 prop Multiplying by zero always gives zero.|*19 × 0 = 0
22 exp The raised number tells how many copies of the base to multiply for a positive whole power.
23 exp A base written with a raised number to represent repeated multiplication.|*4³|4 × 4 × 4
25 exp The nonnegative number whose square gives the original nonnegative number.|*√81 = 9|9 × 9 = 81
26 times The product of a given number and an integer. Skip-counting produces positive examples.|6 × 1, 6 × 2, 6 × 3|*6, 12, 18, …
27 exact A whole number has this property when division by a given nonzero whole number leaves nothing over.|42 ÷ 7 = 6|*0 left over
28 common The largest positive integer that divides both given numbers exactly.|12 → 1, 2, 3, 4, 6, 12|18 → 1, 2, 3, 6, 9, 18|*6
29 common The smallest positive number that is a multiple of both numbers.|4 → 4, 8, 12, …|6 → 6, 12, …|*12
30 factors Writing a whole number greater than one as a product of primes.|*60 = 2² × 3 × 5
31 tree A branching diagram that breaks a number down into prime factors.
32 inv Two numbers whose product is one. Swap the top and bottom of a nonzero fraction.|*3/5 × 5/3 = 1
33 op What is left after making all possible equal groups in whole-number division.|17 ÷ 5 = 3 groups|*2 left over
34 prop Multiplying a sum by a number means multiplying each part first, then adding.|3 × (4 + 7)|*3 × 4 + 3 × 7
`,{...ops,22:txt(91,86,'5',60)+rect(110,12,34,38,gold,hot)+txt(127,41,'3',32,hot),31:txt(100,18,'30')+line(100,23,57,42)+line(100,23,143,42)+txt(54,57,5,16,hot)+txt(145,57,6)+line(145,63,116,80)+line(145,63,170,80)+txt(114,98,2,16,hot)+txt(171,98,3,16,hot)})

const frac=k=>line(77,55,123,55)+txt(100,42,'3',27,k==1?hot:gray)+txt(100,86,'8',27,k==2?hot:gray)+arrow(42,k==1?34:78,76,k==1?34:78,false,hot);
add(8,`
0 part A number written as one quantity divided by another nonzero quantity. The strip shows part of one whole.
1 nd The top number of a fraction. It counts the parts taken.
2 nd The bottom number of a fraction. It tells how many equal parts make one whole.
3 common A shared bottom number that lets you compare or add fractions.|1/4 + 1/6|3/12 + 2/12|*12
4 equiv Different fractions marking the same amount of identical wholes.
5 form A fraction whose top number is at least as large as its positive bottom number.|*9/4|9 ≥ 4
6 form A whole number and a proper fraction written together.|*2 ¼|2 + 1/4
7 simplify Divide the numerator and denominator by common factors until only one is shared.|16/24|*÷ 8 on both|2/3
8 cross Products found by multiplying diagonally across two fractions.|3/4 = 6/8|*3 × 8 = 4 × 6
9 compare A comparison of two quantities by division. Here compare dark dots to light dots.
10 compare A comparison of quantities with different units, such as distance and time.|*90 miles in 2 hours
11 eqrat An equation stating that two ratios have the same value.|*2 ∶ 5 = 6 ∶ 15
12 pct A rate out of 100. Each small square here is one hundredth.
13 form A positive fraction with a smaller numerator than denominator. It is less than one.|*3/8|3 < 8
14 unitrate A comparison expressed per exactly one unit of another quantity.|*45 miles per 1 hour
`,{0:strip(7,3)+txt(100,96,'3/7'),1:frac(1),2:frac(2),4:strip(2,1,18,14,142,30)+strip(4,2,65,14,142,30)+txt(177,39,'1/2')+txt(177,86,'2/4'),9:seq(5,i=>dot(36+32*i,56,12,i<2?ink:gold,ink)),12:seq(100,i=>rect(50+10*(i%10),7+10*Math.floor(i/10),10,10,i<36?aqua:'white',gray,.65))})
add(9,`
0 algebra A mathematical phrase with numbers, operations or letters, without an equality or inequality sign.|*3x + 8
1 algebra A statement that two quantities have equal value.|*3x + 8 = 23
2 unk A missing value you need to find for a statement to be true.|*□ + 8 = 23
3 eval Substitute the given value and calculate the result.|x = 5|3 × 5 + 8|*23
4 seq An ordered list of numbers. Look for a rule linking successive entries.|*4, 7, 10, 13, …
5 seq A single entry in an ordered list. Here the third entry is marked.
6 maprule A rule assigning exactly one output to each allowed input.|1 → 3     2 → 5|3 → 7     4 → 9|*y = 2x + 1
7 pair Two values giving a location. Read the horizontal value first, then the vertical one.|*P = (−3, 2)|left 3, up 2
8 axes A flat grid built around two perpendicular number lines.
10 axispart The point (0, 0) where the two coordinate axes meet.
11 axispart The horizontal axis. Every point along it has a vertical coordinate of zero.
12 axispart The vertical axis. Every point along it has a horizontal coordinate of zero.
13 plotted A drawing of points or a curve showing how two quantities are related.
14 role A letter representing a value that may change. Here the letter is highlighted.
15 role The numerical factor multiplying a variable.
16 algebra A comparison using <, >, ≤ or ≥. Several numbers may satisfy it.|*3x + 8 ≤ 23
17 role A fixed term without a variable. Changing the letter does not change this term.
`,{5:focus(['4','7','10','13','16'],2),8:graph(),10:graph(3),11:graph(1),12:graph(2),13:graph()+line(40,99,160,15,hot,4),14:focus(['7','x','+','3'],1),15:focus(['7','x','+','3'],0),17:focus(['7','x','+','3'],3)})
const people=seq(15,i=>dot(36+32*(i%5),26+30*Math.floor(i/5),9,[2,6,13].includes(i)?hot:gray));
const tree=()=>line(22,56,76,28)+line(22,56,76,86)+[28,86].map(y=>txt(87,y+5,y==28?'H':'T')+[-1,1].map(j=>line(98,y,149,y+16*j)+txt(167,y+16*j+5,j==1?'T':'H')).join('')).join('');
add(10,`
0 info Observations recorded for a purpose. Here each student recorded a height.|*132, 145, 137, 141|heights in cm
1 plots Individual marked observations on a graph.
2 summary Methods of collecting, describing and interpreting observations. Here several summaries describe a class.|class results|*mean 82   range 21|median 84
3 poll A way of collecting answers by asking people questions.|Ask 30 students|*record their replies
4 survey Respondents must pick from a fixed list of answers.|Travel to school?|*□ Walk    □ Bus    □ Car
5 survey Respondents can write their own answers in their own words.|What would you add?|*________________
6 study The entire group you want to learn about. Every member belongs.
7 study A smaller group selected from the whole group for study. Look at the marked dots.
8 nature Observations that describe categories or qualities.|*brown   blue   green|eye colors
9 nature Observations that record measurements or counts.|*12 kg    15 kg    9 kg
10 center Add all the values, then divide by the number of values.|(3 + 6 + 9 + 14) ÷ 4|*8
12 center Sort the data and take the middle value. With an even count, average the two middle values.
13 center The value that occurs most often.|2   3   3   3   7|*3 occurs 3 times
14 center Exactly two different values tie for the highest frequency.|1   1   2   4   4|*1 and 4 tie
15 center Subtract the smallest value from the largest to measure spread.|3   5   8   12|*12 − 3 = 9
16 chart Separated bars compare amounts across categories.
17 chart Touching bars represent counts in adjoining number intervals.
18 chart Segments connect observations in order to show change over time.
19 chart A stack of marks above each number shows how often it occurred.
20 chart Repeated icons stand for counts. Read the key to learn the value of one icon.
21 chart Each row splits numbers into leading digits and final digits. The key explains how to rejoin them.|2 │ 1  4  5|3 │ 2  6|*2 │ 1 means 21
22 chart A table listing how often each category or value occurs.|color     count|blue         6|red           4
23 chart A circle divided into slices to compare parts of one whole.
`,{1:graph(0,[[-3,3],[-1,-2],[2,1],[3,-3]]),6:people.replaceAll(hot,aqua).replaceAll(gray,aqua),7:people,12:focus(['1','3','4','8','9'],2),16:bars(),17:bars([4,2,5],'hist',['0–9','10–19','20–29']),18:bars([2,4,3,6],'line',['Mon','Tue','Wed','Thu']),19:line(24,87,176,87)+seq(5,i=>txt(40+30*i,105,i+1,13)+seq([1,3,4,2,1][i],j=>txt(40+30*i,79-17*j,'×',18,aqua))),20:seq(4,i=>dot(50+33*i,28,9,aqua))+seq(2,i=>dot(50+33*i,58,9,aqua))+txt(100,94,'● = 5 votes'),23:dot(100,56,44,pale,ink)+'<path d="M100 56 V12 A44 44 0 0 1 144 56Z" fill="'+gold+'" stroke="'+ink+'" stroke-width="2"/>'+line(100,56,100,100)})
add(11,`
0 odds A number between 0 and 1 describing how likely something is.
2 event A specified outcome or set of outcomes. The shaded die results are the ones we want.
3 event All outcomes outside the event. Together the two probabilities add to one.|event = roll 6|*{1, 2, 3, 4, 5}
4 event The complete list of possible results. Include every face of the die.|*{1, 2, 3, 4, 5, 6}
5 multi A chance process made of two or more steps.|*toss a coin|↓|*roll a die
6 multi A result giving the outcome of every stage in order.|*heads, then 4|→ (H, 4)
7 prob A likelihood estimated from actual trials. Divide recorded successes by trials.|50 actual flips|*27 heads → 27/50
8 prob A likelihood calculated from a model with equally likely results.|fair six-sided die|*P(6) = 1/6
9 branch A branching picture that lists all possible paths through a multistep trial.
`,{0:line(23,54,177,54)+dot(100,54,6)+txt(23,80,0)+txt(100,80,'1/2')+txt(177,80,1)+txt(100,31,'even odds'),2:seq(6,i=>rect(13+29*i,39,28,30,i%2?gold:'white')+txt(27+29*i,60,i+1))+txt(100,95,'roll an even number'),9:tree()})
add(12,`
0 balance The original amount saved or borrowed before any interest is added.|*start   $200|one year later   $210
1 balance Money earned for saving or charged for borrowing, beyond the original amount.|$200 → $210|*+$10 earned
2 earn Earnings calculated only on the original amount. Equal time periods at a fixed rate add equal amounts.|$100 → $110 → $120|*+$10     +$10
3 earn Earnings calculated on both the starting amount and previous earnings. The same rate can add more each year.|$100 → $110 → $121|*+$10     +$11
4 price A charge added to the purchase price, usually a percentage of the taxable amount.|price    $50|*+ $4|pay    $54
5 price A reduction subtracted from the original price.|price    $50|*− $10|pay    $40
`)

