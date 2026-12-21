function sector(n,d){let a=n*2*Math.PI/d;return n===d?dot(100,57,43,gold,ink)+txt(100,63,'360°'):ring+'<path d="M100 57 V14 A43 43 0 '+(n>d/2?1:0)+' 1 '+(100+43*Math.sin(a))+' '+(57-43*Math.cos(a))+'Z" fill="'+gold+'" stroke="'+hot+'" stroke-width="2"/>'}
const gcd=(a,b)=>b?gcd(b,a%b):a,ratio=(a,b)=>a===0?'0':a===b?'1':(a/gcd(a,b))+'/'+(b/gcd(a,b)),num=x=>String(+x.toFixed(6)),money=x=>'$'+x.toFixed(2),deg=x=>num(x)+'°';
function useMath(m,t,j,k){
 const q=(question,answer,why,pic,wrong=[],fmt=num)=>{
 let n=+answer,ans=typeof answer==='number'?fmt(n):answer;
 let vals=[...new Set([ans,...wrong.concat(typeof answer==='number'?[n+1,n-1,n+2,n+3,n+5]:[]).filter(v=>typeof v==='string'||Number.isFinite(v)&&v>=0).map(v=>typeof v==='string'?v:fmt(v))])].slice(0,4)
 if(vals.length<4)throw Error([t,j,k,answer]);return {question,ans,why,pic:svg(pic),vals}};
 const a=k+3+(m?9:0),b=2+k%5+m*3,c=3+k%4, f=2+k%3, P=10+5*(k%7),x=21+2*k+m*7,h=2+k%6,v=1+Math.floor(k/6),s=(n)=>n*n;
 const B=(...a)=>block(...a.map(String)),R=(w,h)=>rect(37,23,126,65,pale)+txt(100,108,w)+txt(181,61,h),T=(w,h)=>tri+line(115,15,115,90,hot,2,'4 3')+rect(115,79,11,11)+txt(100,107,w)+txt(98,69,h),C=(n,d)=>ring+line(d?57:100,57,143,57,hot,4)+center+txt(121,47,n,14),A=(n)=>ang(n,70,85,88)+txt(155,24,deg(n),16,hot);
 switch(t){
 case 0:{
 let d=m?x+41:x,z=100+k*3;
 switch(j){
 case 0:return q(m?'Two adjacent angles form a straight line. Find the missing angle.':'How many more degrees make a right angle?',(m?180:90)-d,'The total is '+(m?180:90)+'°. Subtract '+d+'°.',A(d),[d,180-d,90+d],deg)
 case 1:return q(m?'The marked angles are alternate interior angles of parallel lines. One is '+x+'°. Find the other.':'A turn measures '+x+'°. What kind of angle is it?',m?x:'acute','An acute angle is less than 90°. '+(m?'Alternate interior angles are equal when the lines are parallel.':'Here '+x+'° is smaller than a quarter turn.'),m?pair(0):A(x),m?[180-x,90-x,2*x]:['right','obtuse','straight'],deg)
 case 2:return q(m?'An angle bisector makes two angles of '+d+'° each. Find the original angle.':'A straight path is split at its midpoint. Each half is '+a+' m. Find the whole length in meters.',m?2*d:2*a,'The two equal parts add to twice one part.',m?B(deg(d)+' + '+deg(d),'*?'):seg+txt(65,43,a)+txt(135,43,a)+dot(100,57),m?[d,180-d,90]:[a,a+2,a*3],m?deg:num)
 case 3:return q(m?'One angle is '+z+'°. What is the reflex angle around the other side?':'What kind of angle measures '+z+'°?',m?360-z:'obtuse',m?'One complete turn is 360°. Subtract '+z+'° from 360°.':'The measure is greater than 90° and less than 180°.',A(z),m?[180-z,z,360+z]:['right','acute','straight'],deg)
 case 4:return q(m?'Point M is the midpoint of AB. A is at −'+a+' and B at '+b+'. Where is M?':'A segment starts at '+b+' and ends at '+(a+b)+'. What is its length?',m?(b-a)/2:a,m?'Average the signed endpoints. (−'+a+' + '+b+') ÷ 2 gives the midpoint.':'Subtract start from end. Count spaces, not tick marks.',seg+txt(31,40,m?-a:b)+txt(169,40,m?b:a+b)+(m?dot(100,57)+txt(100,82,'M'):''),m?[''+(a+b)/2,''+(b-a),''+(a-b)/2]:[a+2*b,a+b,a+1])
 case 5:return q(m?'Vertical angles measure (2x + '+b+')° and '+(2*a+b)+'°. Find x.':'A robot turns one right angle, then another '+x+'° in the same direction. How many degrees in all?',m?a:90+x,m?'Opposite angles are equal. Subtract '+b+' from '+(2*a+b)+', then divide by 2.':'Add '+x+'° to 90° for the total turn.',m?line(34,23,166,91)+line(34,91,166,23)+txt(100,30,'2x + '+b)+txt(100,95,2*a+b):B('90° + '+deg(x)),m?[2*a,a+b,2*a+b]:[90-x,180-x,180+x],m?num:deg)
 }}
 case 1:{
 let n=5+k%4,l=3+Math.floor(k/4),r=40+k;
 switch(j){
 case 0:return q('Two angles of a triangle are '+r+'° and '+(m?r:90)+'°. What is the third angle?',180-r-(m?r:90),'All three interior angles sum to 180°. Subtract both known measures.',B(deg(r)+' + '+deg(m?r:90)+' + ?','*180°'),[r+90,r,180-r],deg)
 case 1:return q(m?'A regular polygon has perimeter '+n*l+' cm and '+n+' sides. Find one side in cm.':'A regular polygon has '+n+' sides of '+l+' cm each. Find its perimeter in cm.',m?l:n*l,m?'Divide the perimeter by the number of equal sides.':'Count the equal sides and multiply by '+l+'.',reg(n)+txt(100,60,(m?n*l:l)+' cm',14),[n+l,n*l,n,l])
 case 2:return q(m?'Find the area of this triangle in square units. Use the marked perpendicular height.':'The equal sides of a triangle are each '+a+' cm. The base is '+b+' cm. Find its perimeter in cm.',m?a*b/2:2*a+b,m?'Half the product of base and perpendicular height gives area. '+a+' × '+b+' ÷ 2.':'Add the two matching sides and the base.',m?T(a,b):poly('28,90 100,18 172,90')+txt(50,51,a)+txt(150,51,a)+txt(100,107,b),[a*b,a+b,2*a+2*b])
 case 3:return q(m?'A rectangle has perimeter '+(2*a+2*b)+' and width '+b+'. Find its length.':'What is the perimeter of the rectangle?',m?a:2*(a+b),m?'Half the perimeter equals length plus width. Subtract the width.':'Add two lengths and two widths.',R(m?'?':a,b),[a+b,a*b,2*a+b])
 case 4:return q(m?'The exterior angle of a triangle is '+(r+x)+'°. One remote interior angle is '+x+'°. Find the other remote angle.':'A trail follows '+a+' full laps of a pentagon. How many sides does the walker pass?',m?r:a*5,m?'An exterior angle equals the sum of the two remote interior angles. Subtract '+x+'°.':'There are five sides per lap. Multiply by '+a+'.',m?B(deg(x)+' + ?','*'+deg(r+x)):pent+txt(100,61,a+' laps'),[x,r+x,a+5,4*a],m?deg:num)
 case 5:return q(m?'A polygon has '+(k+4)+' sides. How many diagonals can be drawn from ONE vertex?':'A square has a side length of '+a+'. Find the area.',m?k+1:a*a,m?'Exclude the vertex itself and its two neighbors. Subtract 3 from '+(k+4)+'.':'Multiply the side by itself. Four times the side gives perimeter.',m?reg(k+4)+dot(100,14):rect(61,16,78,78,pale)+txt(100,110,a),m?[k+2,k+3,k+4]:[4*a,2*a,a+4])
 }}
 case 2:{
 let r=a,d=2*r,p=3.14;
 switch(j){
 case 0:return q(m?'The orange segment is a diameter. Find the radius.':'The orange segment is a radius. Find the diameter.',m?r:d,'The diameter equals two radii. '+(m?'Divide by 2.':'Multiply by 2.'),C(m?d:r,m),[r,d,4*r,r/2])
 case 1:return q(m?'Use π ≈ 3.14 to estimate the circumference.':'For this estimate use π ≈ 3. Find the distance around the circle.',d*(m?p:3),'Circumference = π × diameter. '+(m?'Double the radius first.':'The diameter is given.'),C(m?r:d,!m),[r*(m?p:3),d,3*r*r])
 case 2:return q(m?'A circle has diameter '+d+'. Its area is Nπ. Find N.':'A straight path goes from the rim to the center and back '+c+' times. Each radius is '+r+' m. How many meters in all?',m?r*r:d*c,m?'Area = π × radius². Halve the diameter, then square that radius.':'Each round trip covers two radii. Multiply by the trip count.',C(m?d:r,m),[d,r*c,d*d])
 case 3:return q(m?'Two concentric circles have radii '+r+' and '+(r+b)+'. The ring area is Nπ. Find N.':'Two round plates have radii '+r+' and '+(r+b)+' cm. How much greater is the larger diameter in cm?',m?s(r+b)-s(r):2*b,m?'Subtract the inner area from the outer area. Square each radius before subtracting.':'The difference in radii is '+b+'. Double that difference.',m?ring+dot(100,57,26,'white',ink)+center:B('r = '+r,'r = '+(r+b)),[b,b*b,2*r+b,r+r+b])
 case 4:return q(m?'A sector has angle '+(15*(k+1))+'°. What fraction of a full circle is it?':'A wheel travels '+a+' cm per turn. How far in cm does it travel in '+b+' turns?',m?ratio(k+1,24):a*b,m?'Divide '+(15*(k+1))+' by 360 and reduce.':'Each turn covers one circumference. Multiply by the number of turns.',m?sector(k+1,24):ring+txt(100,62,a+' cm'),m?[ratio(k+1,12),ratio(24-k,24),ratio(k+1,48),ratio(k+2,24)]:[a+b,a*2,a*b+b])
 case 5:return q(m?'The circumference is '+d+'π cm. Find the diameter in cm.':'A row contains '+b+' touching circles. Each diameter is '+d+' cm. Find the row length in cm.',m?d:b*d,m?'Dividing circumference by π leaves diameter.':'Each circle adds one diameter. Multiply '+b+' by '+d+'.',m?ring+txt(100,62,d+'π'):seq(b,i=>dot(20+(i+.5)*160/b,57,80/b,'none',ink)),[r,2*d,r*b,d+b])
 }}

 case 3:{
 let n=k+3,pic=prism+txt(86,79,a+' × '+b+' × '+c,15);
 switch(j){
 case 0:return q(m?'Find the surface area of this closed box.':'Find the volume of this box.',m?2*(a*b+a*c+b*c):a*b*c,m?'Each pair of equal faces appears twice. Use 2(lw + lh + wh).':'One layer contains '+a*b+' cubes. Multiply by '+c+' layers.',pic,[a*b,a*b+a*c+b*c,a*b*c,a+b+c])
 case 1:return q(m?'A cube has edge '+a+'. What is its volume?':'A cube has edge '+a+'. Find the area of one face.',m?a**3:a*a,m?'Multiply all three equal dimensions.':'Each face is a square. Multiply its side length by itself.',cube()+txt(85,77,a),[6*a*a,3*a,4*a,a*a])
 case 2:return q(m?'A prism has an '+n+'-sided base. How many edges does it have?':'How many flat faces do '+a+' separate cubes have in all?',m?3*n:6*a,m?'Two bases supply 2n edges. Another n edges join the bases.':'Every cube has six faces. Count every cube separately.',m?reg(n)+txt(100,61,n+' sides'):cube()+txt(85,77,'× '+a),m?[2*n,n+2,n+1]:[8*a,12*a,6+a])
 case 3:return q(m?'A pyramid has an '+n+'-sided base. How many vertices does it have?':'How many corners are on '+a+' separate rectangular boxes?',m?n+1:a*8,m?'Count n base corners and one tip.':'Each box has four top corners and four bottom corners.',m?reg(n)+txt(100,61,n+' sides'):prism+txt(87,77,'× '+a),m?[2*n,n,3*n]:[4*a,6*a,12*a])
 case 4:return q(m?'A box has volume '+a*b*c+' and base area '+b*c+'. Find the height.':'There are '+a+' unit cubes in each layer. How many in '+b+' layers?',m?a:a*b,m?'Volume equals base area times height. Divide the volume by '+b*c+'.':'Multiply cubes per layer by the number of layers.',m?B('V = '+a*b*c,'base area = '+b*c):B(a+' per layer',b+' layers'),[a+b,a*b,b*c])
 case 5:return q(m?'A cube has total edge length '+a*12+'. Find the area of one face.':'All edges of a cube are '+a+' cm. Find the sum of their lengths in cm.',m?a*a:12*a,m?'Divide by 12 to get one edge. Square it for one face.':'Four edges on top, four below and four joining them make twelve.',cube(2)+txt(85,78,m?12*a+' total':a,13),[6*a,8*a,4*a,a])
 }}
 case 4:{
 const min=k+21,start=60-min,tot=a*60+min;
 switch(j){
 case 0:return q(m?'How many centimeters are left after cutting '+b+' cm from '+a+' m?':'Convert '+a+' m to centimeters.',100*a-m*b,'Each meter is 100 cm. '+(m?'Subtract the cut length after converting.':'Multiply by 100.'),B(a+' m','*? cm'),[a*10,a*1000,a*100+b])
 case 1:return q(m?'A runner starts at 8:'+start+' and runs for '+(60+2*min)+' minutes. How many minutes past 10 is the finish?':'From 8:'+start+' to 9:15, how many minutes pass?',m?min:min+15,'The first '+min+' minutes bring you to 9:00. '+(m?'One more hour brings you to 10:00. Subtract both intervals.':'Then add 15 minutes.'),B('8:'+start,m?'+'+(60+2*min)+' min':'→ 9:15'),[start+15,60+min,2*min])
 case 2:return q(m?'Find the area of a rectangle in cm². The labels use different units.':'Find the area of the rectangle in square meters.',a*b*(m?100:1),m?'Convert meters to centimeters first. Multiply both lengths in centimeters.':'Multiply the length by the width. The result uses square units.',R(a+' m',b+(m?' cm':' m')),[a*b,2*(a+b),10*a*b])
 case 3:return q(m?'A '+b+' cm square is removed from a '+a+' cm square. Find the remaining area in cm².':'The shaded strip is '+a+' cm long and '+b+' cm wide. Find the distance around it in cm.',m?a*a-b*b:2*(a+b),m?'Subtract the smaller square area from the larger one.':'Count two lengths and two widths.',m?rect(53,11,92,92,pale)+rect(53,11,37,37,'white'):R(a,b),[s(a-b),a*b,a+b])
 case 4:return q(m?'Divide '+a*b+' liters equally among '+b+' jugs. How many mL per jug?':'Convert '+a+' L and '+b*100+' mL to mL.',m?a*1000:a*1000+b*100,'One liter equals 1,000 mL. '+(m?'Divide the liters equally, then multiply by 1,000.':'Multiply the liters by 1,000 and add the extra milliliters.'),tube+txt(100,67,(m?a*b:a)+' L'),[a*100,a*1000+b,1000*a*b])
 case 5:return q(m?'The temperature rises from −'+a+'° to '+b+'°. How many degrees does it rise?':'How many minutes are in '+a+' hours and '+min+' minutes?',m?a+b:tot,m?'It rises '+a+' degrees to zero and '+b+' more above zero.':'Multiply hours by 60 before adding the remaining minutes.',m?B('−'+a+'° → '+b+'°'):B(a+' h   '+min+' min'),[a*100+min,60*a,a+min,Math.abs(a-b)])
 }}
 case 5:{
 let u=(1+k%6)*(m&&v%2?-1:1),w=v+m;
 switch(j){
 case 0:return q('A map uses 1 cm for '+b+' km. '+(m?'How many cm show '+a*b+' km?':'How many km does '+a+' cm show?'),m?a:a*b,m?'Divide real distance by kilometers per centimeter.':'Multiply the map length by the distance represented by one centimeter.',B('1 cm ↔ '+b+' km',m?'? cm ↔ '+a*b+' km':a+' cm ↔ ? km'),[a+b,a*b,a,b])
 case 1:return q('A square of side '+a+' is enlarged by a factor of '+f+'. Find the new '+(m?'area.':'side length.'),m?s(a*f):a*f,'Multiply each length by '+f+'. '+(m?'Now square the new length.':'The multiplier applies to length.'),rect(13,42,33,33,pale)+arrow(56,58,98,58)+rect(110,21,74,74,gold),[a+f,a*f,s(a)*f])
 case 2:return q('Move ('+u+', '+w+') '+b+' steps '+(m?'left':'right')+'. What is the new x-coordinate?',u+(m?-b:b),'A horizontal move changes only x. '+(m?'Subtract ':'Add ')+b+'.',B('('+u+', '+w+')',m?'← '+b:'→ '+b),[''+(u+(m?b:-b)),''+u,''+w,''+(w+b)])
 case 3:return q('Reflect ('+u+', '+w+') across the '+(m?'y':'x')+'-axis. Which point results?',m?'('+(-u)+', '+w+')':'('+u+', '+(-w)+')','Keep the coordinate along the mirror axis. Change the sign of the other coordinate.',B('('+u+', '+w+')',(m?'y':'x')+'-axis'),['('+u+', '+w+')','('+(-u)+', '+(-w)+')',m?'('+u+', '+(-w)+')':'('+(-u)+', '+w+')'])
 case 4:return q(m?'Through how many degrees in total does a wheel turn in '+a+' quarter turns?':'A square has four lines of symmetry. How many fold lines across '+a+' separate squares?',m?90*a:4*a,m?'A quarter turn is 360° ÷ 4 = 90°. Multiply by the number of turns.':'Each square has two diagonal folds and two through opposite side midpoints.',B(a+' × '+(m?'¼ turn':'□')),[2*a,8*a,180*a])
 case 5:return q(m?'Similar triangles have bases '+b+' and '+b*f+'. The smaller height is '+a+'. Find the larger height.':'The map key shows '+b+' trees per symbol. How many trees do '+a+' symbols represent?',m?a*f:a*b,m?'The base ratio gives a scale factor of '+f+'. Apply it to the height.':'Multiply symbols by trees per symbol.',m?B(b+' → '+b*f,a+' → ?'):B('▲ = '+b+' trees',a+' symbols'),[a+b,a+f,a*b*f])
 }}
 case 6:{
 let N=100*a+10*b+c;
 switch(j){
 case 0:return q('What is the value of the digit in the '+(m?'hundredths':'tens')+' place?',m?c/100:10*b,'Count places from the decimal point. '+(m?'The second digit to the right represents hundredths.':'The second digit to the left represents tens.'),B(m?a+'.'+b+c:N),[b,b/10,c/10,100*a])
 case 1:return q('Round '+(m?num(N/100):N)+' to the nearest '+(m?'tenth.':'ten.'),Math.round(N/10)*(m?.1:10),'Look one position farther right. The digit '+c+(c>=5?' makes you round up.':' leaves the rounding digit unchanged.'),B(m?num(N/100):N),[Math.floor(N/10)*(m?.1:10),Math.ceil(N/10)*(m?.1:10),m?N/100:N,m?a:100*a])
 case 2:return q(m?'Find the absolute value of −'+a+'.':'What is the next even number after '+(2*a)+'?',m?a:2*a+2,m?'Absolute value is distance from zero.':'Consecutive even numbers differ by two.',m?B('|−'+a+'|'):B(2*a+'   →   ?'),m?[''+(-a),0,2*a]:[2*a+1,2*a-2,2*a+4])
 case 3:return q(m?'Find the distance between these two numbers.':'What is the sum of these place values?',m?a+b:N,m?'They lie on opposite sides of zero. Add both distances from zero.':'Combine the hundreds, tens and ones.',m?seg+txt(31,40,-a)+txt(169,40,b):B(100*a+' + '+10*b+' + '+c),[a-b,100*a+b+c,10*a+b+c])
 case 4:return q(m?'Which number is the greatest?':'Which number is the smallest?',m?num(-a/10):num(a/10),m?'Among negative numbers, the one nearest zero is greatest.':'Align the decimal points before comparing.',B(m?'closest to zero?':'least value?','Set '+(k+1)),[1,2,3].map(i=>num((m?-1:1)*(a+i)/10)))
 case 5:return q(m?'Find the positive square root of '+s(a)+'.':'How many dots make a square with '+a+' rows of '+a+' dots?',m?a:a*a,'A square with side '+a+' has '+a+' × '+a+' = '+s(a)+' unit squares.',B(m?'√'+s(a):a+' × '+a),[2*a,4*a,s(a),a])
 }}

 case 7:switch(j){
 case 0:return q('Evaluate the expression.',m?(a+b)*c:a+b*c,m?'Add inside parentheses first, then multiply.':'Multiply before adding. '+b+' × '+c+' = '+b*c+'.',B(m?'('+a+' + '+b+') × '+c:a+' + '+b+' × '+c),[(a+b)*c,a+b*c,a*b+c])
 case 1:return q(m?'Find the greatest common factor.':'Find the missing factor.',a,m?'The two numbers are 2 and 3 times '+a+'. Since 2 and 3 share no larger factor, the answer is '+a+'.':'Divide the product by '+b+'.',m?B(2*a+' and '+3*a):B('□ × '+b+' = '+a*b),[2*a,3*a,6*a])
 case 2:return q(m?'Find the least common multiple.':'What is the sixth positive multiple of '+a+'?',6*a,m?'Both share '+a+'. The first shared positive multiple of 2 and 3 is 6.':'Multiply '+a+' by 6.',m?B(2*a+' and '+3*a):B(a+'   '+2*a+'   '+3*a+'   …'),[3*a,5*a,a+6])
 case 3:return q('What is the remainder?',b-1,'The divisor fits '+a+' times. Subtract '+a*b+' from '+(a*b+b-1)+'.',B((a*b+b-1)+' ÷ '+b),[a,b,0])
 case 4:return q(m?'Evaluate the power before subtracting.':'Find the difference.',m?s(a)-b:10*a-b,m?'Square '+a+', then subtract '+b+'.':'Start at '+10*a+' and take away '+b+'.',B(m?a+'² − '+b:10*a+' − '+b),[2*a-b,s(a)+b,10*a+b])
 case 5:return q(m?'After distributing, what is the constant term?':'What is the sum of the two products?',m?a*b:a*(b+c),m?'Multiply the outside factor by the term without x.':'Both products include '+a+'. Add '+b+' and '+c+', then multiply.',B(m?a+'(x + '+b+')':a+' × '+b+' + '+a+' × '+c),[a+b,a+c,a*b+c])
 }
 case 8:{
 let n=3+Math.floor(k/6),z=n+h,tt=a*20;
 switch(j){
 case 0:return q(m?'Write the unshaded share in simplest form.':'Write the shaded share in simplest form.',ratio(m?h:n,z),'Count '+(m?h:n)+' requested pieces out of '+z+' equal pieces, then reduce.',strip(z,n),[ratio(m?n:h,z),ratio(1,z),ratio(z,n),ratio(n,z+1),ratio(n-1,z)])
 case 1:return q(m?'What percent is '+a+' out of 50?':'What is half of '+2*a+'?',m?a*2:a,m?'Double both numbers to make the denominator 100.':'Split into two equal groups.',m?B(a+' / 50','? / 100'):strip(2,1)+txt(100,26,2*a),[a,2*a,4*a,a+2],m?x=>num(x)+'%':num)
 case 2:return q(m?'Solve the proportion for x.':'Complete the equivalent fraction.',a*f,'The bottom number is multiplied by '+f+'. Multiply the top by the same factor.',B(a+'/'+b+' = '+(m?'x':'□')+'/'+b*f),[a+f,a*b,a*f+f])
 case 3:return q(m?'A cyclist travels '+a*b+' km in '+b+' hours at a constant speed. How far in '+c+' hours?':'At $'+a+' for each notebook, how many dollars buy '+c+' notebooks?',a*c,m?'Divide distance by hours to get '+a+' km/h. Multiply by '+c+'.':'Multiply the number of books by the price per book.',m?B(b+' h → '+a*b+' km',c+' h → ?'):B(c+' × $'+a),[a+c,a*b,a*b*c])
 case 4:return q(m?'Red and blue beads are in the ratio 2 to 3. There are '+5*a+' beads. How many are blue?':'Find one quarter of '+4*a+'.',m?3*a:a,m?'There are five equal parts. Divide by 5 and take three parts.':'Divide the whole by four.',m?strip(5,2).replaceAll(pale,'#f29b85').replaceAll('white','#aed7ff'):strip(4,1),[2*a,4*a,5*a])
 case 5:return q(m?'Find '+P+'% of '+tt+'.':'Find the sum as a fraction or whole number in simplest form.',m?P*tt/100:ratio(h+n,z+2),m?'Divide the percent by 100, then multiply by '+tt+'.':'Add the numerators, keep the common denominator, then reduce.',m?B(P+' / 100 × '+tt):B(h+'/'+(z+2)+' + '+n+'/'+(z+2)),m?[tt-P,P*tt/10,P]:[ratio(h+n,2*(z+2)),ratio(h,z+2),ratio(n,z+2),ratio(1,z+2),ratio(1,z+3)])
 }}
 case 9:{
 let u=h-1,w=v;
 switch(j){
 case 0:return q('What is x?',a,m?'Subtract '+c+' and divide by '+b+'.':'Subtract '+b+' from both sides.',B(m?b+'x + '+c+' = '+(a*b+c):'x + '+b+' = '+(a+b)),[a*b,a+b,a+c])
 case 1:return q('Evaluate when x = '+a+'.',m?a*b-c:a+b,'Replace x with '+a+' and follow the order of operations.',B(m?b+'x − '+c:'x + '+b),[a*b+c,a+b+c,a*b])
 case 2:return q('What comes next in the sequence?',m?a*8:a+3*b,m?'Multiply each term by two.':'Add '+b+' at every step.',B([a,m?2*a:a+b,m?4*a:a+2*b,'?'].join(', ')),[a*6,a+4*b,a*4+b])
 case 3:return q(m?'Solve for x. Choose the correct inequality.':'Which value makes the equation true?',m?'x < '+a:a,m?'Divide by −'+b+'. Dividing by a negative reverses the inequality.':'Subtract '+b+' from each side.',B(m?'−'+b+'x > −'+a*b:'x + '+b+' = '+(a+b)),m?['x > '+a,'x < −'+a,'x > −'+a]:[a+b,a+2*b,a*b])
 case 4:{
 let X=(u%3+1)*(u>3?-1:1),Y=(w%2?1:-1)*Math.ceil(w/2);
 return q(m?'Give the coordinates of the dot.':'The point is '+u+' right and '+w+' up from the origin. Give its coordinates.',m?'('+X+', '+Y+')':'('+u+', '+w+')','Read x first and y second. Left and down use negative signs.',m?graph(0,[[X,Y]],true):B(u+' right',w+' up'),m?['('+(-X)+', '+Y+')','('+X+', '+(-Y)+')','('+(-X)+', '+(-Y)+')']:['('+(-u)+', '+w+')','('+u+', '+(-w)+')','('+(u+1)+', '+w+')'])}
 case 5:return q(m?'The rule is linear. What output belongs to '+a+'?':'What value goes in the box?',m?a*b+c:a,m?'Each input step adds '+b+' to the output. Start at '+c+' when the input is zero.':'Add '+b+' to both sides.',m?B('0 → '+c+'     1 → '+(b+c),'2 → '+(2*b+c)+'     '+a+' → ?'):B('□ − '+b+' = '+(a-b)),[a*b,a+b,a-b])
 }}
 case 10:{
 let l=[a,a+2,a+3,a+7],y=a+b;
 switch(j){
 case 0:return q(m?'Find the mean of these four values.':'What is the total for A and C?',m?a+3:2*a+3,m?'Add all four values, then divide by 4.':'Read the bars A and C and add their heights.',bars(l),[4*a+12,a+2,a+7])
 case 1:return q(m?'What is the median?':'What is the mode?',m?a+2.5:a+2,m?'In sorted order the middle values are '+(a+2)+' and '+(a+3)+'. Average them.':'Only '+(a+2)+' occurs twice.',B([a+3,a,a+2,m?a+7:a+2].join(', ')),[a+3,a+7,a,a+2])
 case 2:return q(m?'What is the range of the four daily totals?':'How many more on Thu than Mon?',a,'Subtract the smallest reading, '+b+', from the largest, '+y+'.',bars([b,b+2,y-1,y],'line',['Mon','Tue','Wed','Thu']),[y,b,y+b])
 case 3:return q(m?'The mean of three tests is '+a+'. Find the missing score.':'How many items does this row represent?',m?a+2:a*b,m?'Multiply the mean by 3. Subtract the two known scores.':'Each dot counts as '+a+'. Multiply by '+b+'.',m?B((a-3)+'   '+(a+1)+'   ?','mean '+a):seq(b,i=>dot(20+(i+.5)*160/b,41,8,aqua))+txt(100,86,'● = '+a),[a+b,3*a,a])
 case 4:return q(m?'Scores 1 and 2 have the frequencies shown. Find the total of all scores.':'How many students voted in all?',m?a+2*b:a+b,m?'Multiply each score by its count, then add the products.':'Add the counts from both categories.',m?B('score     count','1           '+a,'2           '+b):B('red    '+a,'blue    '+b),[a*b,a+b,2*a+b])
 case 5:return q(m?'What percent of '+(a*4)+' votes is represented by '+a+' votes?':'A quarter of '+(4*a)+' students prefer art. How many is that?',m?25:a,m?'The ratio is one quarter. Multiply 1/4 by 100.':'Divide the class total by four.',ref['10.23'].pic.slice(ref['10.23'].pic.indexOf('>')+1,-6),m?[50,75,20]:[4*a,2*a,3*a],m?x=>num(x)+'%':num)
 }}
 case 11:{
 let r=h,g=v+1,N=r+g;
 switch(j){
 case 0:return q(m?'One token is chosen at random. What is the probability it is NOT dark?':'One token is chosen at random. What is the probability it is dark?',ratio(m?g:r,N),'There are '+(m?g:r)+' favorable tokens out of '+N+'. Reduce the fraction.',seq(N,i=>dot(13+(i+.5)*174/N,55,6,i<r?ink:gold,ink)),[ratio(m?r:g,N),ratio(1,N),ratio(N,r),ratio(r,N+1),ratio(g,N+2),ratio(1,N+2)])
 case 1:return q(m?'Choose a shirt, pants and a hat. How many different outfits?':'Choose one shirt and one hat. How many different pairs?',m?a*b*c:a*b,'Every choice can be paired with every option at the next step. Multiply the counts.',m?B(a+' shirts',b+' pants',c+' hats'):B(a+' shirts',b+' hats'),[a+b,a+b+c,a*b,a*b+c])
 case 2:return q(m?'A spinner lands on green '+a+' times in 50 spins. Find the experimental probability of NOT green.':'A bag has '+a+' red and '+b+' yellow balls. How many possible individual balls can be drawn?',m?ratio(50-a,50):a+b,m?'Subtract green spins from 50, then divide that count by 50.':'Include every ball of either color.',m?B(a+' green','50 spins'):B(a+' red',b+' yellow'),m?[ratio(a,50),ratio(a,100),ratio(50-a,100),ratio(1,50),ratio(1,100)]:[a,b,a*b])
 case 3:return q('A ticket is chosen at random from 1 through '+(a*2)+'. How many numbers are '+(m?'multiples of '+b:'even')+'?',m?Math.floor(a*2/b):a,'Count full groups of '+(m?b:2)+' up to '+2*a+'. Ignore any remainder.',B('1, 2, …, '+2*a),[a*2,Math.ceil(2*a/b),a+1])
 case 4:return q(m?'Draw twice WITH replacement. What is the probability both draws are red?':'One token is added to a bag with '+a+' red and '+b+' blue tokens. What is the new total?',m?ratio(r*r,N*N):a+b+1,m?'Each draw has red probability '+ratio(r,N)+'. Replacing the first token lets you multiply that fraction by itself.':'Add both counts and then add one.',m?B(r+' red',g+' blue'):B(a+' + '+b+' + 1'),m?[ratio(r,N),ratio(g,N),ratio(r*(r-1),N*(N-1)),ratio(1,N*N)]:[a+b,a*b,a+1])
 case 5:return q(m?'A fair coin and a fair '+a+'-sector spinner with distinct labels are used. How many equally likely outcome pairs?':'A prize wheel has '+(a+b)+' equal sections, '+b+' of them gold. How many are not gold?',m?2*a:a,m?'Each of the two coin faces can occur with any of the '+a+' spinner results.':'Subtract the gold sections from all sections.',m?B('H or T','1 through '+a):B((a+b)+' total',b+' gold'),[a+2,a+b,2*a+b])
 }}
 case 12:{
 let price=5*a,rate=P/100;
 switch(j){
 case 0:return q('Find the final price after the discount.',m?price*(1-rate):price-b,m?'Multiply the original price by '+(100-P)+'% to keep only the amount due.':'Take the savings away from the original price.',B('$'+price,m?P+'% off':'$'+b+' off'),[price*rate,price+b,price],money)
 case 1:return q('Find the total including tax.',m?price*1.08:price+c,m?'Multiply by 1.08 because tax adds 8% to the original.':'Add the tax to the marked price.',B('$'+price,m?'8% tax':'$'+c+' tax'),[price,price*.08,price-c],money)
 case 2:return q(m?'Find only the simple interest earned.':'Find the change after buying both items.',m?price*.05*b:price-a-b,m?'Multiply principal × annual rate × years. Leave out the original deposit.':'Subtract both costs from the cash paid.',m?B('$'+price,'5% per year',b+' years'):B('pay $'+price,'$'+a+' and $'+b),[price,price-a,price*1.05],money)
 case 3:return q(m?'Interest compounds annually. Find the balance after two years.':'How much do the items cost altogether?',m?100*a*1.21:a*b,m?'Multiply the starting balance by 1.10 twice. Year two includes earnings from year one.':'Multiply the unit cost by the quantity.',m?B('$'+100*a,'10% per year'):B(b+' items','$'+a+' each'),[120*a,110*a,a+b,21*a],money)
 case 4:return q(m?'A price drops 20%, then 10% tax is applied to the reduced price. Find the final cost.':'Each item was $'+price+' and now costs $'+(price-b)+'. How much do you save on '+c+' items?',m?price*.88:b*c,m?'Keep 80% of the price, then multiply by 1.10. The tax applies to the sale price.':'Multiply the savings per item by the quantity.',m?B('$'+price,'−20%   →   +10%'):B('$'+price+' → $'+(price-b),c+' items'),[price*.9,price*.8,a+b],money)
 case 5:return q(m?'After a 20% discount the item costs $'+4*a+'. Find the original price.':'Share $'+a*b+' equally among '+b+' people. What does each get?',m?5*a:a,m?'The sale price is 80% of the original. Divide by 0.80.':'Divide the total amount by the number of people.',m?B('80% → $'+4*a,'100% → ?'):B('$'+a*b+' ÷ '+b),[4*a,4.8*a,a*b,b],money)
 }}
 }
}

function compareMath(t,k){
 let a=6+k,b=2+k%5,d=[0,-1,1,0,1,-1][k%6],v=a+d,u=10+a;
 let [aLabel,bLabel,left,right,explain,context]=[
 ['90° − '+a+'°',(90-v)+'°',90-a,90-v,'Subtract from 90 to find the complement.'],
 ['Perimeter of a square','Perimeter of a rectangle',4*a,2*(a-2+v+2),'Use four equal sides for the square and twice the sum of the rectangle dimensions.','The square has side '+a+'. The rectangle is '+(a-2)+' by '+(v+2)+'.'],
 ['Radius of circle A','Diameter of circle B',a,v,'Halve the first diameter and double the second radius.','Circle A has diameter '+2*a+'. Circle B has radius '+v/2+'.'],
 [a+' × 2 × 3 box',v+' × 6 × 1 box',6*a,6*v,'Multiply length, width and height for each box.','Compare volumes in cubic units.'],
 [a+' meters',100*v+' centimeters',100*a,100*v,'Convert meters into centimeters by multiplying by 100.'],
 ['Length on new map','Length on old map',null,null,'No scale is given for the new map. A larger or a smaller scale could change the order.','A path is '+a+' km long. On the old map 1 cm represents 2 km. Both maps show the same path.'],
 ['−'+a,'−'+v,-a,-v,'The negative value closer to zero is greater.'],
 ['('+a+' + 2) × 3',3*v+' + 6',3*(a+2),3*v+6,'Multiply both terms inside the parentheses by 3.'],
 ['25% of '+4*a,'1/5 of '+5*v,a,v,'Take one quarter of the first amount and one fifth of the second.'],
 ['x²',a+'x',null,null,'Try x = 1 and x = '+(a+1)+'. The first makes x² smaller and the second makes it greater.','x is a positive integer.'],
 ['Mean','Median',(3*a+d*3)/3,a,'The sorted middle number is the median. Divide the sum by 3 for the mean.','The data are '+(a-4)+', '+a+', '+(a+4+d*3)+'.'],
 ['P(red)','P(blue)',null,null,'The number of blue tokens is missing. The bag could contain fewer or more blue tokens than red tokens.','A bag holds '+a+' red tokens and some blue tokens. One token is drawn at random.'],
 ['10% off $'+10*a,'20% off $'+5*v,a,v,'Multiply each original price by its discount rate.','Compare the amounts saved, in dollars.']
 ][t];
 if(k%4!==0&&[5,9,11].includes(t)){left=a;right=v;context='A length of '+a+' cm is scaled by a factor of '+b+'. Compare the lengths in cm.';aLabel='New length';bLabel=String(v*b);left*=b;right*=b;explain='Multiply the original length by the scale factor.';
 if(t===9){context='x + '+b+' = '+(a+b)+'.';left=a;right=v;aLabel='x';bLabel=String(v);explain='Subtract '+b+' from both sides.'}
 if(t===11){context='One token is drawn at random from '+a+' red and '+v+' blue tokens.';left=a;right=v;aLabel='P(red)';bLabel='P(blue)';explain='Both probabilities share the same denominator. Compare the counts alone.'}}
 if(k%8===3&&[0,1,2,3,4,6,7,8,10,12].includes(t)){
 [aLabel,bLabel,left,right,explain,context]=[
 ['The larger part','60°',null,null,'Splits of 45° and 45° would tie the parts. Even with unequal parts, 40° and 50° give a different answer from 20° and 70°.','A right angle is split into two unequal angles by ray '+String.fromCharCode(65+k%20)+'.'],
 ['Length of one side',''+a,null,null,'The perimeter fixes the sum of adjacent sides, but their lengths can vary.','A rectangle has perimeter '+4*a+'.'],
 ['Diameter',''+a,null,null,'The radius could be less than or greater than half of '+a+'.','A circle has radius less than '+a+' and greater than zero.'],
 ['Volume',String(2*a),null,null,'A height of 1 and a height of 3 give opposite comparisons.','A box has base area '+a+' and an unknown height.'],
 ['Time in minutes',String(a*60),null,null,'A shorter or longer trip is possible. No speed is given.','A cyclist travels '+a+' km at a steady speed.'],
 [],['x','0',null,null,'Both '+a+' and −'+a+' meet the condition.','The distance from x to zero is '+a+'.'],
 ['Remainder','1',null,null,'A multiple leaves 0. A multiple plus 2 leaves 2.','A positive integer is divided by '+a+'.'],
 ['Half of x',String(a),null,null,'Try x = 1 and x = '+(2*a+1)+'.','x is positive and less than '+(3*a)+'.'],
 [],['Median',String(a),null,null,'A middle value on either side of '+a+' is possible.','The smallest of three distinct numbers is 0 and the largest is '+2*a+'.'],
 [],['Tax in dollars',String(a),null,null,'The tax rate could be below or above 10%.','The price before tax is $'+10*a+'.']
 ][t]
 }
 let vals=['Column A is greater','Column B is greater','The quantities are equal','Cannot be determined'],ans=vals[left===null?3:left>right?0:left<right?1:2];
 let col=(x,s,l)=>rect(x,10,94,94,'#f0f6f4',gray,1)+txt(x+47,34,l,13,aqua)+s.split(' ').reduce((a,w)=>{if(!a.length||a[a.length-1].length+w.length>12)a.push(w);else a[a.length-1]+=' '+w;return a},[]).map((r,i)=>txt(x+47,58+16*i,r,Math.min(13,138/r.length))).join('');
 return {question:(context||'')+' Compare the two columns.',pic:svg(col(3,aLabel,'A')+col(103,bLabel,'B')),vals:shuffle(vals),ans,why:explain+(left===null?'':' Compare '+left+' with '+right+'.')}
}
