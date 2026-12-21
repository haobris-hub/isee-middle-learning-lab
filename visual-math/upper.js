'use strict';
// Four new illustrated terms per chapter. The first two levels retain their original IDs.
const ux=(t,rows)=>rows.forEach(([word,def,pic],i)=>{
 let id='U'+t+'.'+i,o={id,i:100+i,t,word,def,pic:svg(pic),mid:2,g:'advanced'};
 ref[id]=o;cards.push(o)
});
const ub=(...rows)=>block(...rows.map(String));
const rtPic=(x,y,z)=>poly('38,90 38,18 161,90')+rect(38,78,12,12,'white')+txt(23,60,x,14)+txt(100,107,y,14)+txt(118,43,z,14,hot);
const crossing=line(33,19,167,95)+line(33,95,167,19);
const horiz=line(22,78,178,78);
const seqLine=(x,y,u,v)=>graph()+line(100+17*x,57-12*y,100+17*u,57-12*v,hot,3);
ux(0,[
 ['vertical angles','Opposite openings where two lines cross. Their measures are equal.',crossing+dot(100,35,5)+dot(100,79,5)],
 ['linear pair','Adjacent angles whose unshared rays make a straight line. They sum to 180°.',horiz+line(105,78,143,16)+txt(72,65,'x')+txt(141,65,'y')+txt(100,104,'x + y = 180°')],
 ['same-side interior angles','Inside two parallel lines on the same side of a transversal, these angles total 180°.',par+trans+dot(91,46,5)+dot(74,67,5)],
 ['midpoint','A point that divides a segment into two equal lengths.',seg+dot(100,57,6)+txt(100,41,'M')+txt(65,80,'6')+txt(135,80,'6')]
]);
ux(1,[
 ['hypotenuse','The longest side of a right triangle lies opposite the square corner.',rtPic('a','b','c')+line(38,18,161,90,hot,4)],
 ['Pythagorean theorem','For a right triangle, the sum of the squares of the legs equals the square of the longest side.',ub('a² + b² = c²','*9 + 16 = 25')],
 ['triangle inequality','The two shortest sides together must be longer than the third side.',ub('3, 5, 9','*3 + 5 < 9','cannot close')],
 ['apothem','The perpendicular segment from the center of a regular polygon to a side.',reg(6)+line(100,56,136.37,56,hot,4)+rect(127,47,9,9)+center]
]);
ux(2,[
 ['chord','A segment joining two points on a circle. It need not pass through the center.',ring+center+line(62,77,138,77,hot,4)],
 ['tangent line','A line touching the circle at just one point. It is perpendicular to the radius there.',ring+line(100,57,100,100)+rect(100,88,12,12)+line(24,100,176,100,hot,4)],
 ['minor arc','The shorter curved part between two points that are not opposite ends of a diameter.',ring+'<path d="M100 14 A43 43 0 0 1 143 57" stroke="'+hot+'" stroke-width="6" fill="none"/>'],
 ['annulus','The ring between two circles with a common center.',dot(100,57,44,gold,ink)+dot(100,57,25,'white',ink)]
]);
ux(3,[
 ['cross section','The flat region revealed by a planar slice through a solid.',cube()+poly('54,70 84,48 146,48 116,70',gold,hot)],
 ['lateral area','The combined area of the sides, excluding the base or bases.',tube+txt(100,64,'2πrh',18,hot)],
 ['space diagonal','A segment through a box joining opposite vertices on different faces.',cube()+line(54,101,146,18,hot,4)],
 ['Euler’s polyhedron formula','For a convex polyhedron, vertices minus edges plus faces equals two.',ub('V − E + F','*8 − 12 + 6 = 2')]
]);
ux(4,[
 ['dimensional analysis','Use conversion factors to cancel unwanted units in a calculation.',ub('3 h × 60 min/h','*180 min')],
 ['average speed','Total distance divided by the total elapsed time, including stops.',ub('150 mi ÷ 3 h','*50 mph')],
 ['square unit','A unit of area equal to a one-unit square. Length conversions must be squared.',rect(69,15,62,62,pale)+txt(100,51,'1 m²')+txt(100,98,'10,000 cm²')],
 ['cubic unit','A unit of volume equal to a cube of edge one. Length conversions must be cubed.',cube()+txt(85,74,'1 m³')+txt(158,104,'1,000 L',12)]
]);
ux(5,[
 ['dilation','A resizing about a center. Each distance from the center is multiplied by a positive factor.',line(17,90,171,90)+line(17,90,171,13)+poly('97,50 97,90 171,90 171,13',pale)+poly('57,70 57,90 94,90 94,51.5',gold)+dot(17,90)],
 ['area ratio','For similar figures, the ratio of areas equals the square of the length ratio.',rect(17,47,36,36,gold)+rect(91,11,72,72,pale)+txt(100,106,'1 to 4')],
 ['volume ratio','For similar solids, the ratio of volumes equals the cube of the length ratio.',ub('edges  2 ∶ 3','*space  8 ∶ 27')],
 ['preimage','The starting figure before a transformation, often named with unprimed letters.',shift+txt(46,103,'ABC',12,hot)+txt(147,103,'A′B′C′',12,gray)+line(23,84,70,84,hot,4)]
]);
ux(6,[
 ['scientific notation','Write a nonzero quantity as a number of magnitude at least 1 but less than 10 times an integer power of ten.',ub('0.00072','*7.2 × 10⁻⁴')],
 ['absolute value','The distance from zero. Opposite values have the same distance.',numberline([-3,3])+txt(100,26,'|−3| = 3')],
 ['radical sign','The symbol that asks for a root. With no index it means the principal square root.',txt(87,76,'√',51,hot)+txt(119,75,'49',32)],
 ['negative exponent','A negative power means take the reciprocal of the corresponding positive power.',ub('5⁻²','*1 / 5² = 1/25')]
]);
ux(7,[
 ['difference of squares','Subtracting two perfect squares gives the product of their sum and difference in root form.',ub('x² − 16','*(x − 4)(x + 4)')],
 ['like terms','Terms with the same variables raised to the same powers. Combine their coefficients.',ub('7x² − 2x²','*5x²')],
 ['product of powers','When multiplying powers of one base, add the exponents.',ub('x³ × x⁵','*x⁸')],
 ['power of a power','When raising a power to another power, multiply the exponents.',ub('(x³)⁵','*x¹⁵')]
]);
ux(8,[
 ['direct variation','One quantity is a constant multiple of another. Its line goes through the origin.',seqLine(-3,-3,3,3)+txt(53,24,'y = kx',12)],
 ['inverse variation','The product stays fixed as one value grows and the other shrinks.',ub('2 × 12 = 24','3 × 8 = 24','*xy = 24')],
 ['percent change','Divide change by the original amount. Multiply by 100 to express it as a percentage.',ub('40 → 50','*10 / 40 = 25%')],
 ['part-to-part ratio','Compare one group to another group, excluding the total as a denominator.',seq(5,i=>dot(32+34*i,44,10,i<3?aqua:gold))+txt(100,88,'3 ∶ 2')]
]);
ux(9,[
 ['slope','The change in y divided by the change in x between two points with different x values.',seqLine(-3,-2,3,2)+line(49,81,151,81,aqua)+line(151,81,151,33,aqua)+txt(74,101,'run',12)+txt(165,47,'rise',12)],
 ['y-intercept','The value of y where the graph meets the vertical axis. Set x equal to zero.',seqLine(-4,-2,2,4)+dot(100,33,6)+txt(72,23,'(0, 2)',12)],
 ['system of equations','Two or more equations whose solutions must satisfy all equations at the same time.',ub('x + y = 9','x − y = 3','*(6, 3)')],
 ['arithmetic sequence','A list with the same difference between each pair of consecutive terms.',ub('5, 12, 19, 26','*+7   +7   +7')]
]);
ux(10,[
 ['weighted mean','Multiply each value by its weight and divide their sum by the total weight.',ub('80 twice, 95 once','*(2 × 80 + 95) ÷ 3')],
 ['interquartile range','The distance from the first quartile to the third, covering the middle half of a data set.',line(18,54,182,54)+rect(56,34,82,40,gold)+line(104,34,104,74)+txt(56,95,'Q1')+txt(138,95,'Q3')],
 ['outlier','An observation unusually distant from the main group.',graph(0,[[-3,-2],[-2,-2],[-2,-1],[-1,-1],[4,4]])+dot(168,9,7,'none',ink)],
 ['positive association','As one measured variable increases, the other tends to increase as well.',graph(0,[[-3,-3],[-2,-1],[-1,-2],[1,2],[2,1],[3,3]])]
]);
ux(11,[
 ['combination','Choose a group when order does not matter. Swapping the same two members gives the same group.',ub('pick two members','*AB = BA')],
 ['permutation','Arrange or assign people in order. Swapping positions makes a different result.',ub('first and second','*AB ≠ BA')],
 ['independent events','Knowing one result does not change the probability of the other.',ub('toss a fair coin twice','P(H) = 1/2','*P(H after H) = 1/2')],
 ['mutually exclusive events','Two events that cannot happen on the same trial.',dot(57,54,34,pale,ink)+dot(143,54,34,gold,ink)+txt(57,59,'odd')+txt(143,59,'even')]
]);
ux(12,[
 ['markup','An increase added to cost to set a selling price. The percent is based on cost.',ub('cost $80','*+ $20','price $100')],
 ['profit margin','Profit as a fraction of revenue. Use selling price in the denominator.',ub('$20 profit','*$20 / $100 = 20%')],
 ['depreciation','A loss of value over time. Each period may start with a smaller amount.',ub('$100 → $90 → $81','*× 0.9 each year')],
 ['break-even point','The quantity at which revenue equals total cost, so profit is zero.',ub('cost = revenue','*profit = $0')]
]);


// Each skill supplies the calculation, a worked route, and a visual for the same data.
function upperRow(t,j,k){
 const angleX=28+k%12,angleB=180-5*angleX-(k+4);
 const a=k+4,b=k%5+2,c=k%4+3,d=k%3+2,n=k+5,l=k+2,r=k+3,u=2*k+23,v=k+32,h=3+Math.floor(k/6),z=2+k%6,rate=5*(k%6+1),p=100+20*k;
 const B=ub,S=x=>x*x,dist=x=>num(x),D=deg,F=(x,y)=>ratio(x,y),R=(x,y)=>rect(35,22,130,68,pale)+txt(100,108,x)+txt(181,60,y),
 circ=x=>ring+line(100,57,143,57,hot,4)+center+txt(121,47,x,14),pow=(x,y)=>x+'^'+y;
 switch(t){
 case 0:return [
 ['Angles on a line',`Two adjacent angles on a straight line measure (3x + ${a})° and (2x ${angleB<0?'−':'+'} ${Math.abs(angleB)})°. Find x.`,angleX,`The angles add to 180°. Combine the constants to get ${a+angleB}. Then 5x = ${5*angleX}. Divide by five.`,horiz+line(105,78,63,18)+txt(61,66,'3x + '+a,12)+txt(139,66,'2x '+(angleB<0?'− ':'+ ')+Math.abs(angleB),12)],
 ['Vertical angle equations',`Vertical angles measure (3x + ${b})° and (x + ${2*a+b})°. Find x.`,a,`Set the measures equal. Subtract x and ${b} from both sides to get 2x = ${2*a}.`,crossing+txt(100,28,'3x + '+b,12)+txt(100,96,'x + '+(2*a+b),12)],
 ['Parallel lines',`Two parallel lines are cut by a transversal. One marked angle is ${u}°. How large is the other marked angle?`,180-u,`Same-side interior angles are supplementary. Subtract ${u}° from 180°.`,ref['U0.2'].pic,deg],
 ['Angle bisectors',`A ray bisects an angle of ${2*u}°. One half measures (2x + ${u-2*a})°. Find x.`,a,`Halve ${2*u}° to get ${u}°. Subtract ${u-2*a}, then divide by 2.`,B(2*u+'°','2 equal parts')],
 ['Midpoints on a line',`A segment has midpoint ${b} and left endpoint −${a}. What is the right endpoint?`,2*b+a,`Write (−${a} + x)/2 = ${b}. Double the midpoint and add ${a}.`,seg+dot(100,57)+txt(31,39,-a)+txt(100,39,b)+txt(169,39,'?')],
 ['Turns around a point',`Four angles around one point measure ${v}°, ${u}°, 90° and x°. Find x.`,270-u-v,`The total is 360°. Subtract the three known angles, including the right angle.`,B(v+'° + '+u+'°','90° + ? = remainder'),deg],
 ['Complementary angles',`The larger of two complementary angles exceeds the smaller by ${2*l}°. Find the smaller angle.`,45-l,`Remove the extra ${2*l}° from 90°, then split what remains equally.`,B('x + x + '+2*l+'°','*90°'),deg],
 ['Clock angles',`What is the smaller angle between the hands at 3:${String(k+1).padStart(2,'0')}?`,Math.abs(90-5.5*(k+1)),`The minute hand moves 6° per minute and the hour hand moves 0.5°. Take the absolute value of 90 − 5.5 × ${k+1}.`,B('3:'+String(k+1).padStart(2,'0')),deg]
 ][j];
 case 1:return [
 ['Pythagorean theorem',`A right triangle has legs ${3*l} and ${4*l}. Find the hypotenuse.`,5*l,`Use c² = ${3*l}² + ${4*l}² = ${25*l*l}. Take the positive square root.`,rtPic(3*l,4*l,'?')],
 ['Missing leg',`A ladder ${13*l} ft long reaches ${12*l} ft up a wall. How far is its foot from the wall in feet?`,5*l,`Subtract the height squared from the ladder length squared. The missing length is √${25*l*l}.`,rtPic(12*l,'?',13*l)],
 ['45°–45°–90° triangles',`An isosceles right triangle has legs of length ${a}. What is the square of the hypotenuse?`,2*a*a,`The hypotenuse is ${a}√2. Squaring gives ${a}² × 2. Both factors must be squared.`,rtPic(a,a,'c')],
 ['30°–60°–90° triangles',`A 30°–60°–90° triangle has hypotenuse ${2*a}. The longer leg is N√3. What is N?`,a,`Side lengths are in the ratio 1 to √3 to 2. Divide the hypotenuse by two to find the coefficient.`,rtPic('?','N√3',2*a)],
 ['Polygon angle totals',`What is the sum of the interior angles of a convex ${n}-gon?`,180*(n-2),`Cut from one vertex into ${n-2} triangles. Multiply by 180°.`,reg(n)+txt(100,61,n+' sides'),deg],
 ['Counting diagonals',`How many distinct diagonals does a convex polygon with ${n} vertices have?`,n*(n-3)/2,`Each of ${n} vertices connects to ${n-3} non-neighbors. Divide by 2 because each diagonal has two ends.`,reg(n)+dot(100,14,5)],
 ['Triangle inequality',`Two sides of a triangle are ${a} and ${a+b}. What is the largest possible integer length of the third side?`,2*a+b-1,`The third side must be strictly less than ${2*a+b}. Subtract 1 for the largest integer.`,B(a+' + '+(a+b)+' > x')],
 ['Exterior angle theorem',`An exterior angle of a triangle measures ${3*a+2*b}°. The remote interior angles measure (x + ${b})° and (2x + ${b})°. Find x.`,a,`Add the remote angles. Subtract ${2*b} from ${3*a+2*b} and divide by 3.`,tri+line(166,90,195,90)+dot(176,78)]
 ][j];
 case 2:return [
 ['Area from circumference',`A circle has circumference ${2*a}π. Its area is Nπ. Find N.`,a*a,`Divide by 2π to get radius ${a}. Then square the radius.`,ring+txt(100,62,2*a+'π')],
 ['Area of a ring',`Concentric circles have radii ${a+b} and ${a}. The area between them is Nπ. Find N.`,S(a+b)-S(a),`Subtract the two disk areas. Compute ${a+b}² − ${a}² before multiplying by π.`,ref['U2.3'].pic],
 ['Sector area',`A sector has central angle ${90*(d-1)}° and radius ${2*a}. Its area is Nπ. Find N.`,(d-1)*a*a,`The sector fills ${F(d-1,4)} of the disk. Multiply this by ${2*a}².`,sector(d-1,4)],
 ['Arc length',`A central angle of ${30*c}° cuts off an arc in a circle of radius ${6*l}. If the arc length is Nπ, find N.`,c*l,`Use ${30*c}/360 of the circumference ${12*l}π. Cancel 12 to obtain ${c*l}π.`,sector(c,12)],
 ['Wheel rotations',`A wheel of radius ${a} cm travels ${2*a*(b+3)}π cm without slipping. How many full turns does it make?`,b+3,`Each revolution covers ${2*a}π cm. Divide the total distance by this circumference.`,circ(a)],
 ['Inscribed circle',`A circle fits exactly inside a square with side ${2*a}. Its area is Nπ. Find N.`,a*a,`The side is the diameter. Halve it, then square the radius.`,rect(57,14,86,86,pale)+ring],
 ['Semicircle boundary',`A semicircle has radius ${a}. Its full perimeter is ${a}π + N. Find N.`,2*a,`The curved part is half of 2πr. Include the straight diameter of length ${2*a}.`,'<path d="M30 92 A70 70 0 0 1 170 92Z" stroke="'+ink+'" fill="'+pale+'" stroke-width="3"/>'+line(30,92,170,92,hot,4)],
 ['Tangent and radius',`Point P is ${5*l} from the center of a circle of radius ${3*l}. Find the length of a tangent segment from P.`,4*l,`The tangent is perpendicular to the radius. Use √(${5*l}² − ${3*l}²) = ${4*l}.`,dot(63,57,41,'none',ink)+line(63,57,63,98)+line(63,98,118,98,hot,4)+line(63,57,118,98)+rect(63,89,9,9)+txt(129,101,'P')]
 ][j];
 case 3:return [
 ['Cylinder volume',`A cylinder has radius ${a} and height ${b}. Its volume is Nπ. Find N.`,a*a*b,`The circular base has area ${a*a}π. Multiply by height ${b}.`,tube+txt(100,67,'h = '+b)],
 ['Cylinder surface area',`A closed cylinder has diameter ${2*a} and height ${c}. Its total surface area is Nπ. Find N.`,2*a*(a+c),`Include two bases and the curved wall. Use 2r² + 2rh with r = ${a} and h = ${c}.`,tube],
 ['Pyramid volume',`A square pyramid has base side ${a} and perpendicular height ${3*b}. Find its volume.`,a*a*b,`One third of base area times height gives ${a}² × ${3*b} ÷ 3.`,ref['3.7'].pic],
 ['Cone volume',`A cone has radius ${a} and height ${3*c}. If V = Nπ, find N.`,a*a*c,`A cone holds one third of the matching cylinder. Calculate ${a}² × ${3*c} ÷ 3.`,ref['3.9'].pic],
 ['Space diagonal',`A box has dimensions ${3*l}, ${4*l} and ${12*l}. Find the distance between opposite corners through the box.`,13*l,`The base diagonal is ${5*l}. Combine it with ${12*l} using the Pythagorean theorem again.`,ref['U3.2'].pic],
 ['Open boxes',`An open-top box has a square base of side ${a} and height ${b}. Find the material area, ignoring seams.`,a*a+4*a*b,`Use one base and four sides. Add ${a*a} to 4 × ${a} × ${b}.`,B('base '+a+' × '+a,'4 walls '+a+' × '+b)],
 ['Polyhedron counts',`A convex prism has ${2*n} vertices and ${3*n} edges. How many faces does it have?`,n+2,`Use V − E + F = 2. Rearrange to get 2 + ${3*n} − ${2*n}.`,B('V = '+2*n,'E = '+3*n,'F = ?')],
 ['Packing cubes',`A box measures ${a*d} by ${b*d} by ${c*d} cm. How many cubes of edge ${d} cm fit in aligned layers?`,a*b*c,`Divide each dimension by ${d}. Multiply ${a} × ${b} × ${c}.`,prism+txt(86,79,a*d+' × '+b*d+' × '+c*d,13)]
 ][j];

 case 4:return [
 ['Converting area',`A rug covers ${a} square yards. How many square feet does it cover?`,9*a,`One yard is 3 feet. One square yard covers 3 × 3 square feet, so multiply ${a} by 9.`,B('1 yd = 3 ft','1 yd² = 3² ft²')],
 ['Converting volume',`A container holds ${a} cubic feet. How many cubic inches is that?`,1728*a,`Use 12 inches per foot in all three directions. Multiply ${a} by 12³ = 1,728.`,B('1 ft = 12 in','1 ft³ = 12³ in³')],
 ['Average speed',`A bus goes ${2*a} miles in 1 hour and ${7*a} miles in 2 more hours, including stops. Find the overall speed in mph.`,3*a,`Total miles divided by total hours gives ${9*a} ÷ 3. Include time spent stopped.`,B(2*a+' mi in 1 h',7*a+' mi in 2 h')],
 ['Travel time',`A swimmer covers ${a*b} meters at ${b} meters per second and rests for ${c} seconds. Find the total time in seconds.`,a+c,`Divide distance by speed to get ${a} seconds. Add ${c} seconds of rest.`,B(a*b+' m ÷ '+b+' m/s','+ '+c+' s')],
 ['Composite area',`A rectangular ${a+b} by ${a} patio has a triangular corner cut away. The legs of the cut are 2 and ${b}. Find the remaining area.`,a*(a+b)-b,`Subtract half of 2 × ${b} from the original area ${a*(a+b)}.`,poly('34,26 131,26 166,55 166,91 34,91')+line(131,26,166,26,hot,2,'4 3')+line(166,26,166,55,hot,2,'4 3')],
 ['Trapezoid area',`A trapezoid has parallel bases ${a} and ${a+2*b}, with height ${c}. Find its area.`,(a+b)*c,`The average of the bases is ${a+b}. Multiply by perpendicular height ${c}.`,ref['1.13'].pic],
 ['Walking borders',`A uniform path of width ${b} surrounds the outside of a square of side ${a}. Find the path area.`,S(a+2*b)-S(a),`The outside side length is ${a+2*b}. Subtract ${a}² from its square.`,rect(54,11,92,92,gold)+rect(69,26,62,62,'white')],
 ['Filling a tank',`A tank contains ${a} L. Water enters at ${b+c} L/min and leaves at ${c} L/min. How many liters after ${d} minutes?`,a+b*d,`The net rate is ${b} L/min. Multiply by ${d} and add the starting volume.`,B('+'+(b+c)+' L/min','−'+c+' L/min')]
 ][j];
 case 5:return [
 ['Similar triangles',`Two similar triangles have corresponding bases ${b} and ${b*d}. The smaller height is ${a}. Find the larger height.`,a*d,`The length ratio is ${d}. Multiply the matching height ${a} by ${d}.`,B(b+' → '+b*d,a+' → ?')],
 ['Scale and area',`A figure with area ${a} is enlarged by a length scale factor of ${d}. Find the new area.`,a*d*d,`Both dimensions scale by ${d}. The area multiplier is ${d*d}.`,rect(15,55,80/d,80/d,gold)+rect(100,17,80,80,pale)+txt(50,39,'× '+d,16)],
 ['Scale and volume',`A solid has volume ${a*d*d*d}. A similar model has all lengths divided by ${d}. Find the model volume.`,a,`Divide the volume by ${d}³ = ${d**3}.`,B('length ÷ '+d,'volume ÷ '+d+'³')],
 ['Coordinate rotation',`Rotate (${a}, −${b}) by 90° clockwise about the origin. What is the sum of its new coordinates?`,-a-b,`Clockwise rotation gives (y, −x). Add the coordinates of (−${b}, −${a}).`,B('('+a+', −'+b+')','90° clockwise')],
 ['Reflection in y = x',`Reflect (−${a}, ${c}) across the line y = x. What is the new y-coordinate?`,-a,`Reflection in y = x swaps x and y. The new point is (${c}, −${a}).`,seqLine(-4,-4,4,4)],
 ['Dilations about the origin',`A dilation with scale factor ${d} takes (${a}, ${b}) to (x, y). Find x − y.`,(a-b)*d,`Multiply each coordinate by ${d} before subtracting. The point becomes (${a*d}, ${b*d}).`,B('('+a+', '+b+')','scale × '+d)],
 ['Map area',`On a map 1 cm represents ${b} km. A lake occupies ${a} cm². Find the lake’s area in km².`,a*b*b,`One square centimeter represents ${b*b} square kilometers. Multiply by ${a}.`,B('1 cm ↔ '+b+' km',a+' cm² ↔ ?')],
 ['Similar perimeters',`Two similar shapes have perimeters ${3*a} and ${5*a}. A side of the smaller is ${3*b}. Find its matching side.`,5*b,`The ratio of perimeters equals the ratio of lengths. Multiply ${3*b} by 5/3.`,B(3*a+' → '+5*a,3*b+' → ?')]
 ][j];
 case 6:{
 let E=k%8-4,H=2+Math.floor(k/8),mant=(k+11)/10,exp=2+k%5,decimal=mant/10**exp;
 return [
 ['Scientific notation',`Write ${decimal.toFixed(exp+1)} as C × 10^n with 1 ≤ C < 10. Find n.`,-exp,`Move the decimal right ${exp} places to make ${num(mant)}. The starting number is small, so the exponent is negative.`,B(decimal.toFixed(exp+1),'*'+num(mant)+' × 10^n')],
 ['Multiplying scientific notation',`Normalize (${H} × 10^${E}) × (6 × 10^${b}). What is the final exponent of 10?`,E+b+1,`Multiply coefficients to get ${6*H}. Add exponents to get ${E+b}, then add 1 when moving the decimal left.`,B(H+' × 10^'+E,'6 × 10^'+b)],
 ['Powers of ten',`How many times as large is ${a} × 10^${b} as ${a} × 10^${b-d}?`,10**d,`Cancel equal coefficients. Subtract the exponents, giving 10^${d}.`,B(a+' × 10^'+b,'÷ ('+a+' × 10^'+(b-d)+')')],
 ['Absolute value equations',`What is the smaller solution of |2x − ${2*b}| = ${2*a}?`,b-a,`Use both signs. The two solutions are ${b} + ${a} and ${b} − ${a}. The minus branch gives the smaller value.`,B('|2x − '+2*b+'| = '+2*a)],
 ['Two absolute value roots',`Find the sum of the two solutions of |x + ${a}| = ${b}.`,-2*a,`Center the two roots at −${a}. Adding −${a} + ${b} and −${a} − ${b} cancels the offsets.`,B('x + '+a+' = ±'+b)],
 ['Squaring radicals',`Evaluate (${a}√${[2,3,5,7][k%4]})².`,a*a*[2,3,5,7][k%4],`Square both factors. Multiply ${a*a} by ${[2,3,5,7][k%4]}.`,B('('+a+'√'+[2,3,5,7][k%4]+')²')],
 ['Radical simplification',`Write √${3*a*a} in the form N√3. Find positive N.`,a,`Factor ${3*a*a} into ${a}² × 3. Take the square root of the square factor.`,B('√'+3*a*a+' = N√3')],
 ['Ordering signed quantities',`What is the value of −${a}² + (−${b})²?`,b*b-a*a,`The first minus sign stays outside the square. The second is inside parentheses. Compute −${a*a} + ${b*b}.`,B('−'+a+'² + (−'+b+')²')]
 ][j]}
 case 7:return [
 ['Products of powers',`Simplify x^${a} · x^${b} ÷ x^${c} for nonzero x. What is the exponent?`,a+b-c,`Add exponents for multiplication and subtract for division. Calculate ${a} + ${b} − ${c}.`,B('x^'+a+' · x^'+b,'÷ x^'+c)],
 ['Power of a power',`Simplify (y^${a})^${b} as one power. Find its exponent.`,a*b,`The outer exponent counts ${b} groups of ${a} factors. Multiply the exponents.`,B('(y^'+a+')^'+b)],
 ['Distributing a negative',`After simplifying ${a}x − ${b}(3x − 2), what is the coefficient of x?`,a-3*b,`The minus sign applies to the entire product. Combine ${a}x and −${3*b}x.`,B(a+'x − '+b+'(3x − 2)')],
 ['Binomial expansion',`Find the coefficient of x in (x + ${a})(x − ${b}).`,a-b,`The middle terms are ${a}x and −${b}x. Add their coefficients.`,B('(x + '+a+')(x − '+b+')')],
 ['Factoring quadratics',`Find the larger root of x² − ${a+b}x + ${a*b} = 0.`,a,`Look for numbers with sum ${a+b} and product ${a*b}. The factors are (x − ${a})(x − ${b}).`,B('x² − '+(a+b)+'x + '+a*b+' = 0')],
 ['Difference of squares',`For x ≠ ${a}, simplify (x² − ${a*a})/(x − ${a}). What is its value at x = ${a+2}?`,2*a+2,`Factor the numerator as (x − ${a})(x + ${a}). Cancel the common factor, then substitute ${a+2}.`,B('x² − '+a*a,'────────','x − '+a)],
 ['Remainders',`An integer N leaves remainder ${b} when divided by ${a}. What is the remainder when 3N + 1 is divided by ${a}?`,(3*b+1)%a,`Multiples of ${a} leave no remainder. Divide 3 × ${b} + 1 = ${3*b+1} by ${a} and keep only the remainder.`,B('N = '+a+'q + '+b,'3N + 1')],
 ['Common multiples',`Two lights flash together now. One flashes every ${2*a} seconds and one every ${3*a}. How many seconds until the next match?`,6*a,`Factor out ${a}. The least common multiple of 2 and 3 is 6, giving 6 × ${a}.`,B('every '+2*a+' s','every '+3*a+' s')]
 ][j];

 case 8:return [
 ['Complex fractions',`Evaluate (${a*b}/${c}) ÷ (${b}/${c}).`,a,`Multiply the first fraction by ${c}/${b}. The common denominators cancel, leaving ${a*b} ÷ ${b}.`,B(a*b+' / '+c,'÷',b+' / '+c)],
 ['Changing ratios',`Red and blue tiles are in the ratio 2 to 3. Adding ${a} red tiles makes the two counts equal. How many tiles were there originally?`,5*a,`The original gap was one ratio part, so one part equals ${a}. Multiply by five parts.`,strip(5,2)+txt(100,98,'gap = '+a)],
 ['Successive percentages',`A quantity starts at ${p}, rises by 25%, then falls by 20%. Find the final amount.`,p,`Use successive multipliers. Since 1.25 × 0.8 = 1, the starting amount returns unchanged.`,B(p+' → +25%','then −20%')],
 ['Reverse percentages',`After a ${rate}% increase, attendance is ${(100+rate)*a}. How many attended originally?`,100*a,`Divide the new amount by ${num(1+rate/100)}. The percentage is based on the earlier attendance.`,B('original × '+num(1+rate/100),(100+rate)*a)],
 ['Inverse variation',`With identical workers at constant rates, ${b} people take ${a*c} hours. How many hours would ${b*c} people need?`,a,`The total work is ${a*b*c} person-hours. Divide by ${b*c} workers.`,B(b+' × '+a*c,b*c+' × ?')],
 ['Direct variation',`y varies directly with x. If y = ${a*b} when x = ${b}, find y when x = ${b+c}.`,a*(b+c),`The unit multiplier is ${a*b} ÷ ${b} = ${a}. Multiply by the new x-value.`,B('y = kx',b+' → '+a*b,b+c+' → ?')],
 ['Percent change',`A club grows from ${p} to ${p+p*rate/100} members. Find the percent increase.`,rate,`The gain is ${p*rate/100}. Divide by the original ${p} and multiply by 100.`,B(p+' → '+(p+p*rate/100)),x=>num(x)+'%'],
 ['Combined work',`One pump fills a pool in ${3*a} minutes, the other in ${6*a}. How many minutes do they need together?`,2*a,`Add the rates. Each minute fills 2/${6*a} + 1/${6*a} of the pool. Invert the combined rate.`,B('1/'+3*a+' + 1/'+6*a,'pools per minute')]
 ][j];
 case 9:return [
 ['Linear equations',`Solve ${b}(x − ${c}) = ${b*(a-c)}.`,a,`Divide both sides by ${b}, then add ${c}.`,B(b+'(x − '+c+') = '+b*(a-c))],
 ['Reversing inequalities',`What is the smallest integer satisfying −${b}x + ${c} < ${c-a*b}?`,a+1,`Subtract ${c}. Dividing by −${b} reverses the sign, giving x > ${a}. Move to the next integer.`,B('−'+b+'x + '+c+' < '+(c-a*b))],
 ['Linear systems',`If x + y = ${a+b} and x − y = ${a-b}, what is xy?`,a*b,`Adding the equations gives 2x = ${2*a}, so x = ${a}. Substitution gives y = ${b}. Multiply the two values.`,B('x + y = '+(a+b),'x − y = '+(a-b))],
 ['Slope from two points',`Find the slope through (−${b}, ${a}) and (${c}, ${a+d*(c+b)}).`,d,`The rise is ${d*(c+b)} and the run is ${c+b}. Divide rise by run.`,B('(−'+b+', '+a+')','('+c+', '+(a+d*(c+b))+')')],
 ['Intercepts',`A line has slope −${b} and passes through (${a}, ${c}). Find the y-intercept.`,c+a*b,`Substitute in y = mx + intercept. Add ${a*b} to ${c}.`,B('y = −'+b+'x + ?','('+a+', '+c+')')],
 ['Arithmetic sequences',`The first term is ${b} and the common difference is ${c}. Find term number ${a}.`,b+(a-1)*c,`There are ${a-1} jumps from term 1. Compute ${b} + ${a-1} × ${c}.`,B(b+', '+(b+c)+', '+(b+2*c)+', …','term '+a)],
 ['Geometric sequences',`The first term is ${a}. Every term after it is twice the previous term. Find term ${c}.`,a*2**(c-1),`Double ${c-1} times. Multiply ${a} by 2^${c-1}.`,B(a+', '+2*a+', '+4*a+', …','term '+c)],
 ['Function composition',`Given f(x) = ${b}x − ${c}, find f(f(${a})).`,b*(b*a-c)-c,`First compute f(${a}) = ${a*b-c}. Apply the same rule again to get ${b} × ${a*b-c} − ${c}.`,B(a+' → f → ?','? → f → answer')]
 ][j];
 case 10:{
 let A=55+k,T=[a,a+2,a+4,a+6,a+10,a+12+k,a+16+k,a+20+k];
 return [
 ['Weighted averages',`A class of 10 has mean ${A}. Another class of 20 has mean ${A+6}. Find the combined mean.`,A+4,`Add the totals ${10*A} and ${20*(A+6)}. Divide by all 30 students.`,B('10 × '+A,'20 × '+(A+6))],
 ['Missing scores',`Four tests have a mean of ${A}. What score on test five raises the mean to ${A+2}?`,A+10,`The new total must be ${5*(A+2)}. Subtract the current total ${4*A}.`,B('4 tests → '+A,'5 tests → '+(A+2))],
 ['Quartiles',`Find the interquartile range. Use the median of each half of the ordered data.`,11+k,`The first quartile is ${a+3} and the third is ${a+14+k}. Subtract Q1 from Q3.`,B(T.slice(0,4).join(', '),T.slice(4).join(', '))],
 ['Outliers and means',`Five values have mean ${a+10}. Remove a single value of ${a+30}. Find the mean of the remaining four.`,a+5,`Subtract ${a+30} from the total ${5*(a+10)}, then divide by four.`,B('5 × '+(a+10),'remove '+(a+30))],
 ['Frequency tables',`Find the mean of the scores using the counts shown.`,a+3,`The four scores are ${a}, ${a+3}, ${a+3} and ${a+6}. Divide their sum by 4.`,B('score   '+a+'    '+(a+3)+'    '+(a+6),'count    1      2      1')],
 ['Reading charts',`The chart shows book sales on four days. By how many books did the last two days exceed the first two?`,a+b,`Subtract the first pair’s total, ${2*a+b}, from the second pair’s total, ${3*a+2*b}.`,bars([a,a+b,2*a,a+2*b])],
 ['Median after insertion',`Insert ${a+1} into the data set shown. What is the new median?`,a+2,`Sort the six entries. The middle values ${a+1} and ${a+3} average to ${a+2}.`,B([a-2,a,a+3,a+7,a+8].join(', '))],
 ['Circle graphs',`A sector measuring ${30*c}° represents part of a group of ${12*a} students. How many students does it represent?`,c*a,`Multiply ${12*a} by ${30*c}/360. Reduce the fraction first.`,sector(c,12)]
 ][j]}
 case 11:{
 let y=4+k%8,heads=1+Math.floor(k/8),comb=(n,r)=>{let z=1;for(let i=1;i<=r;i++)z=z*(n-i+1)/i;return z};
 let den=(a+b)*(a+b-1),red=a*(a-1);
 return [
 ['Exactly k heads',`A fair coin is tossed ${y} times. How many distinct sequences contain exactly ${heads} head${heads===1?'':'s'}?`,comb(y,heads),`Choose ${heads} of the ${y} positions for heads. The remaining positions must be tails. Count combinations C(${y}, ${heads}) = ${comb(y,heads)}. Do not divide by the number of outcomes when asked for a count.`,B(y+' tosses','choose '+heads+' positions')],
 ['Exactly two successes',`A fair coin is tossed ${a} times. How many sequences have exactly two tails?`,a*(a-1)/2,`The two tails occupy an unordered pair of positions. Calculate ${a} × ${a-1} ÷ 2 because reversing the selection order gives the same sequence.`,B(a+' slots','T in two slots')],
 ['Ordering winners',`There are ${a} finalists. How many ways can distinct first, second and third places be assigned?`,a*(a-1)*(a-2),`Order matters. Multiply ${a} × ${a-1} × ${a-2}. Do not divide by 6.`,B('1st     2nd     3rd',a+' × '+(a-1)+' × '+(a-2))],
 ['Choosing committees',`How many different three-person committees can be selected from ${a} people?`,comb(a,3),`Multiply ${a} × ${a-1} × ${a-2}, then divide by the 6 arrangements of each committee.`,B('choose 3 of '+a,'order ignored')],
 ['Without replacement',`A bag holds ${a} red and ${b} blue beads. Draw two at random without replacement. Find P(both red).`,F(red,den),`The first probability is ${a}/${a+b}. Remove one red bead from both counts. Multiply by ${a-1}/${a+b-1} and reduce.`,B(a+' red, '+b+' blue','draw twice'),null,[F(a*a,S(a+b)),F(a,a+b),F(a*(a-1),S(a+b)),F(b,a+b),F(1,den)]],
 ['At least one success',`A fair coin is tossed ${c} times. Out of ${a} independent rounds of this experiment, what is the expected number of rounds with at least one head?`,F(a*(2**c-1),2**c),`Only all tails fails. Multiply ${a} by (1 − 1/${2**c}). The expected number may be fractional.`,B(a+' rounds',c+' tosses each'),null,[F(a,2**c),F(a,2),String(a),String(a-1),F(1,2**c)]],
 ['Overlapping sets',`Of ${4*a} students, ${2*a} study art and ${3*a} play sports. If ${b} do neither, how many do both?`,a+b,`The union contains ${4*a-b}. Subtract that from ${5*a} to remove the single count of each student and keep the overlap.`,dot(77,55,38,'none',ink)+dot(123,55,38,'none',aqua)+txt(60,60,2*a,13)+txt(139,60,3*a,13)+txt(100,60,'?')],
 ['Counting codes',`A badge uses one of ${a} letters followed by two different digits from 0 to 9. How many badges are possible?`,90*a,`Choose a letter in ${a} ways. The first digit has 10 options, the next has 9. Multiply all three counts.`,B(a+' letters','10 digits → 9 digits')]
 ][j]}
 case 12:return [
 ['Simple interest',`At ${b}% annual simple interest, how much interest does $${100*a} earn in ${c} years?`,a*b*c,`Multiply principal × rate × years. The annual interest is $${a*b}. Keep the principal separate.`,B('$'+100*a,b+'% × '+c+' years'),money],
 ['Compound interest',`A deposit of $${100*a} earns 10% compounded annually. How much interest alone accrues in two years?`,21*a,`The balance is principal × 1.1². Subtract the deposit to keep only the 21% gain.`,B('$'+100*a,'× 1.1 × 1.1'),money],
 ['Reverse discount',`An item sells for $${4*a} after a 20% discount. What was its original price?`,5*a,`The sale price represents 80%. Divide $${4*a} by 0.8.`,B('80% → $'+4*a,'100% → ?'),money],
 ['Tax after discount',`An item costs $${100*a} before a 25% discount and 8% sales tax on the reduced price. What is paid?`,81*a,`The sale price is $${75*a}. Multiply by 1.08 to include tax.`,B('$'+100*a,'× 0.75 × 1.08'),money],
 ['Profit margin',`An item costs $${a*(100-rate)} to make and sells for $${a*100}. What is profit as a percent of the selling price?`,rate,`Profit is $${a*rate}. Divide by the sale price $${a*100} and multiply by 100.`,B('profit ÷ revenue','× 100'),x=>num(x)+'%'],
 ['Depreciation',`Equipment worth $${100*a} loses 20% of its current value each year. What is it worth after two years?`,64*a,`Keep 80% twice. Multiply by 0.8² = 0.64.`,B('$'+100*a,'× 0.8 × 0.8'),money],
 ['Break-even units',`Fixed costs are $${a*b}. Each item costs $${c} to make and sells for $${b+c}. How many must be sold to break even?`,a,`Each sale contributes $${b} toward fixed costs. Divide ${a*b} by ${b}.`,B('fixed $'+a*b,'sell $'+(b+c)+'  cost $'+c)],
 ['Comparing plans',`Plan A costs $${a*b} plus $${c} per visit. Plan B costs $${b+c} per visit with no fee. At how many visits are the costs equal?`,a,`Plan B costs $${b} more per visit. Divide the up-front fee by this difference.`,B('A = '+a*b+' + '+c+'x','B = '+(b+c)+'x')]
 ][j]
 }
}

function upperCompare(t,j,k){
 const a=k+5,b=2+k%4,c=1+k%3,d=(k%3)-1,u=a+d,v=k%4===3;
 const row=j===8?[
 ['Parallel angles',`A transversal cuts two parallel lines. One angle is ${a+37}°. The other is its same-side interior partner.`,'Other angle',num(143-u)+'°',143-a,143-u,'The angles total 180°.'],
 ['Triangle measures',`A right triangle has legs ${3*a} and ${4*a}.`,'Hypotenuse',num(5*u),5*a,5*u,'Scale the 3, 4, 5 triangle.'],
 ['Comparing areas',`A disk has radius ${a}. Use π > 3.14 and π < 3.15.`,'Disk area',num((3+(k%2)*0.2)*a*a),Math.PI*a*a,(3+(k%2)*0.2)*a*a,'Compare π times the radius squared with the given value.'],
 ['Solids',`A rectangular box has sides ${a}, ${b} and 3. A second box has sides ${u}, 3 and ${b}.`,'First volume','Second volume',a*3*b,u*3*b,'Both products contain the same factor of '+3*b+'.'],
 ['Conversion factors',`Express both areas in square centimeters.`,a+' m²',u*10000+' cm²',10000*a,10000*u,'A meter is 100 cm. Square the conversion factor.'],
 ['Scaling areas',`A square of side ${a} is enlarged by a factor of 2.`,'New area',num(4*u*u),4*a*a,4*u*u,'Double the side before squaring.'],
 ['Signed powers',`Use the order of operations.`,'(−'+a+')²','−'+u+'²',a*a,-u*u,'Only parentheses include a minus sign in the base.'],
 ['Exponents',`The bases are positive.`,'2^'+a,'4^'+Math.floor(u/2),2**a,4**Math.floor(u/2),'Rewrite each 4 as 2² and compare exponents.'],
 ['Ratios',`Two runners move at constant speeds. A covers ${a*b} km in ${b} hours. B covers ${3*u} km in 3 hours.`,'Speed A','Speed B',a,u,'Use kilometers per hour for both.'],
 ['Linear equations',`${b}x − ${a} = ${a*(b-1)}.`,'x',num(u),a,u,'Add the constant to both sides and divide by '+b+'.'],
 ['Averages',`The data are ${a-4}, ${a} and ${a+4+3*d}.`,'Mean','Median',a+d,a,'Sort the observations for the median. Divide their sum by three for the mean.'],
 ['Counting pairs',`Choose two people from ${a} for a team. Each pair counts once.`,'Team count',num(u*(u-1)/2),a*(a-1)/2,u*(u-1)/2,'Multiply consecutive counts and divide by 2.'],
 ['Discounts',`A $${10*a} purchase gets 10% off. A $${5*u} purchase gets 20% off.`,'First saving','Second saving',a,u,'Find each discount amount on its own price.']
 ][t]:[
 ['Angle bounds',`Two positive angles sum to ${2*a}°. ${v?'No other fact is known.':'The first measures '+(a+d)+'°.'}`,'First angle','Second angle',a+d,a-d,v?'Swap the two angles '+(a-1)+'° and '+(a+1)+'°. The order can change.':'Subtract the first opening from the total.'],
 ['Triangle bounds',`A triangle has sides ${a}, ${a} and x. ${v?'':'Its perimeter is '+(2*a+u)+'.'}`,'x',num(a),u,a,v?'Both '+(a-1)+' and '+(a+1)+' work as the third length.':'Remove the two known sides from the perimeter.'],
 ['Circle bounds',`Circle A has radius ${a}. Circle B has ${v?'an unknown positive radius.':'diameter '+2*u+'.'}`,'Radius A','Radius B',a,u,v?'The unknown radius could be greater or smaller.':'Halve the diameter of B.'],
 ['Volume bounds',`A prism has base area ${a}. ${v?'Its height is positive.':'Its height is '+(3+d)+'.'}`,'Volume',num(a*3),a*(3+d),a*3,v?'Heights of 2 and 4 give opposite results.':'Multiply base area by height.'],
 ['Speed bounds',`A bike travels ${2*a} miles in ${v?'an unknown time.':(2+d)+' hours.'}`,'Speed in mph',num(a),2*a/(2+d),a,v?'A trip lasting 1 hour gives a higher speed, 3 hours a lower speed.':'Divide distance by elapsed hours.'],
 ['Similarities',`A figure has area ${a}. Its image is similar ${v?'with an unknown scale factor.':'with length factor '+(2+d)+'.'}`,'Image area',num(a*4),a*(2+d)**2,a*4,v?'Factors 1 and 3 lead to opposite comparisons.':'Square the scale factor for area.'],
 ['Absolute value cases',`|x| = ${a}. ${v?'':(k%2?'x < 0.':'x > 0.')}`,'x','0',k%2?-a:a,0,v?'Both signs solve the absolute value equation.':'Use the given sign to select one root.'],
 ['Factor pairs',`x and y are positive integers with xy = ${a*(a+1)}. ${v?'':'x = '+(k%2?a+1:a)+'.'}`,'x','y',a+k%2,a+1-k%2,v?'Swap the factors '+a+' and '+(a+1)+' to reverse the comparison.':'Divide the product by x to get y.'],
 ['Percent bases',`A gets ${a}% of $200. B gets ${2*a}% of ${v?'an unknown positive amount.':'$'+(100+10*d)+'.'}`,'Amount A','Amount B',a*2,a*2*(100+10*d)/100,v?'B could be based on $50 or $150. The percent alone is insufficient.':'Apply each percent to its own base.'],
 ['Quadratic roots',`(x − ${a-2})(x − ${a+2}) = 0. ${v?'':(k%2?'Use the smaller root.':'Use the larger root.')}`,'x',num(a),k%2?a-2:a+2,a,v?'The two possible roots lie on opposite sides of '+a+'.':'Each factor supplies one possible root. Select the one specified.'],
 ['Missing data',`A data set has ${a} numbers. Its range is ${a+1}. ${v?'':'Its smallest value is '+u+'.'}`,'Largest value',num(2*a+1),u+a+1,2*a+1,v?'Adding a constant to every value changes the maximum but preserves the range.':'Add the range to the smallest value.'],
 ['Comparing events',`A bag holds ${a} red and ${v?'an unknown number of':u} blue marbles. Draw one at random.`,'P(red)','P(blue)',a,u,v?'The blue count can be larger or smaller than the red count.':'Compare the counts because both probabilities have the same denominator.'],
 ['Interest rates',`Two accounts earn simple interest for one year. A earns ${a}% on $100. B earns ${a}% on ${v?'an unknown deposit.':'$'+(100+10*d)+'.'}`,'Interest A','Interest B',a,a*(100+10*d)/100,v?'A deposit above or below $100 reverses the outcome.':'At the same rate and time the larger principal earns more.']
 ][t];
 const [name,context,left,right,x,y,why]=row,unknown=j===9&&v;
 const vals=['Column A is greater','Column B is greater','The quantities are equal','Cannot be determined'];
 const side=(o,s,h)=>rect(o,9,94,96,'#f0f6f4',gray,1)+txt(o+47,35,h,14,aqua)+txt(o+47,70,s,Math.min(16,146/s.length));
 return {name,question:esc(context)+' Compare the two columns.',pic:svg(side(3,left,'A')+side(103,right,'B')),vals,ans:vals[unknown?3:x>y?0:x<y?1:2],why:why+(unknown?'':j===9&&t===11?' The counts are '+x+' and '+y+'.':' Compare '+num(x)+' and '+num(y)+'.')}
}
const makeUpperNames=()=>topics.map((_,t)=>Array.from({length:10},(_,j)=>j<8?upperRow(t,j,0)[0]:upperCompare(t,j,0).name));
function upperQuestion(o){
 let {t,j,k}=o;
 if(j>=8){let q=upperCompare(t,j,k);q.vals=shuffle(q.vals);return q}
 let [name,prompt,answer,reason,graphic,fmt=num,options]=upperRow(t,j,k);
 let vals,ans;
 if(options){ans=answer;vals=[...new Set([answer,...options])].slice(0,4)}
 else{
  ans=fmt(answer);
  let n=answer,delta=Number.isInteger(n)?1:.5;
  let errors=[n+delta,n-delta,n+delta*2,n-delta*2,n*2,n/2,n+5*delta,n-5*delta,-n,Math.abs(n),n+3*delta,n+7*delta];
  let signed=(t===5&&[3,4,5].includes(j))||t===6&&[0,1,3,4,7].includes(j)||t===7&&[2,3].includes(j)||t===9;
  if(t===6&&j===2)errors=[n*10,n/10,n*100];
  if(t===6&&j===0)errors=[-n,n+1,n-1];
  if(t===6&&j===3)errors=[(k%5+2)+k+4,-n,n-1,n+1];
  if(t===11&&j<=3)errors=[n*2,n+1,n-1,2**(4+k%8),n*3,n+2,n+3];
  let pool=[...new Set(errors.filter(v=>(signed||v>=0)&&(!Number.isInteger(n)||Number.isInteger(v))).map(fmt))].filter(v=>v!==ans);
  vals=[ans,...shuffle(pool.slice(0,6)).slice(0,3)]
 }
 return {question:esc(prompt),ans,why:reason,pic:graphic.startsWith('<svg')?graphic:svg(graphic),vals:shuffle(vals)}
}

