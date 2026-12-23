// Lịch 100 ngày, chép từ file LỘ TRÌNH HỌC 5 THÁNG.pdf. Mỗi dòng: [Nghe, Nói, Đọc, Viết]. Ô có nhiều việc thì ngăn bằng " + ". Ô trống là ngày đó không có kỹ năng này.
const LICH=(()=>{
const c=(b,t,s)=>`Cam ${b} Test ${t} Section ${s}`,p=(b,t,x)=>`Cam ${b} Test ${t} Passage ${x}`,s=n=>`Từ vựng pre-IELTS set ${n}`,a='1&2',z='3&4';
const v=(n,t)=>`Từ vựng Unit ${n}: ${t}`,q=(n,t)=>`Trả lời câu hỏi Unit ${n}: ${t}`,am=(n,t)=>`Phát âm Unit ${n}: ${t}`,rv=(n,t)=>`Từ vựng đọc Unit ${n}: ${t}`,iw=n=>`Improve your IELTS Writing Skills Unit ${n} (Task 1)`,d15=(n,t)=>`15 days practice, Day ${n}: ${t}`;
return [
// Tuần 1
['Chuẩn bị: nghe chép Intermediate, đề Cambridge Section 1&2','','Chuẩn bị: Basic Vocabulary','Chuẩn bị: Grammar for IELTS'],
['Lesson 1: A healthy lifestyle','Phát âm và Speaking Part 1: giới thiệu',s(1),''],
[c(8,1,a),'',s(2),'Ngữ pháp: Present tenses'],
['Lesson 2: Baby toys',am(1,'/ɔː/ và /ɒ/')+' + '+v(1,'Personal information'),s(3),''],
[c(8,2,a),'',s(4),'Ngữ pháp: Past tenses 1'],
// Tuần 2
['Lesson 3: Smartphones',am(2,'/ɑː/ và /æ/')+' + '+q(1,'Personal information'),s(5),''],
[c(8,3,a),'',s(6),'Ngữ pháp: Present perfect'],
['Lesson 4: Student loans',am(3,'/əʊ/ và /eə/')+' + '+v(2,'Family'),s(7),''],
[c(8,4,a),'',s(8),'Ngữ pháp: Past tenses 2'],
['Lesson 5: Snack foods',am(4,'/iː/ và /ɪ/')+' + '+q(2,'Family'),s(9),''],
// Tuần 3
[c(9,1,a),'',s(10),'Ngữ pháp: Referring to nouns'],
['Lesson 6: Sleeping problem',am(5,'/tʃ/ và /dʒ/')+' + '+v(3,'Money'),s(11),''],
[c(9,2,a),'',s(12),'Ngữ pháp: Pronouns and referencing'],
['Lesson 7: Running shoes',am(6,'/θ/ và /ð/')+' + '+q(3,'Money'),s(13),''],
[c(9,3,a),'',s(14),'Ngữ pháp: Comparing things'],
// Tuần 4
['Lesson 8: Summer vacations',am(7,'/t/ và /d/')+' + '+v(4,'Daily routine'),s(15),''],
[c(9,4,a),'',s(16),'Ngữ pháp: The noun phrase'],
['Lesson 9: Jewelry store',am(8,'/ʃ/ và /ʒ/')+' + '+q(4,'Daily routine'),s(17),''],
[c(10,1,a),'',s(18),'Ngữ pháp: Modals'],
['Lesson 10: Leisure activities',am(9,'/f/ và /v/')+' + '+v(5,'Weather'),s(19),''],
// Tuần 5
[c(10,2,a),'',s(20),'Ngữ pháp: Prepositions'],
['Lesson 11: Picnic preparations',q(5,'Weather'),s(21),''],
[c(10,3,a),'',s(22),'Ngữ pháp: Relative clauses'],
['Lesson 12: World Cup soccer',v(6,'Vegetables & Fruits'),s(23),''],
[c(10,4,a),'',s(24),'Ngữ pháp: Ways of organising texts'],
// Tuần 6
['Lesson 13: Exercise program',q(6,'Vegetables & Fruits'),s(25),''],
[c(11,1,a),'',s(26),'Ngữ pháp: The passive'],
['Lesson 14: Taxi ride',v(7,'Tea & Coffee'),s(27),''],
[c(11,2,a),'',s(28),'Ngữ pháp: Linking ideas'],
['Lesson 15: Dinner recipes',q(7,'Tea & Coffee'),s(29),''],
// Tuần 7
[c(11,3,a),'',s(30),'Ngữ pháp: Showing your position in a text + Ngữ pháp: Nominalisation in written English'],
['Lesson 16: Vacation plans',v(8,'Hometown'),'Chuẩn bị: luyện đề và Advanced Vocabulary',''],
[c(11,4,a),'',rv(1,'Health'),'Chuẩn bị: Improve your IELTS Writing Skills'],
['Lesson 17: Medical advice',q(8,'Hometown'),'Dạng True, False, Not Given + '+p(6,1,2),''],
[c(12,1,a),'',rv(2,'Environment'),iw(1)],
// Tuần 8
['Lesson 18: Bus trip',v(9,'School'),p(6,1,1),''],
[c(12,2,a),'',rv(3,'Agriculture'),iw(2)],
['Lesson 19: Movie showtimes',q(9,'School'),p(6,2,1),''],
[c(12,3,a),'',rv(4,'Psychology'),iw(3)],
['Lesson 20: Smoking: kicking the habit',v(10,'Sport'),p(6,2,3),''],
// Tuần 9
[c(12,4,a),'',rv(5,'Economics'),iw(4)],
['Lesson 21: Our family roots',q(10,'Sport'),'Dạng SC (hoàn thành câu) + '+p(7,1,1),''],
[c(13,1,a),'',rv(6,'Technology'),iw(5)],
['Lesson 22: Grocery shopping',v(11,'Music'),p(7,3,2),''],
[c(13,2,a),'',rv(7,'Language'),iw(6)],
// Tuần 10
['Lesson 23: Parenting',q(11,'Music'),p(8,1,1),''],
[c(13,3,a),'',rv(8,'Space'),iw(7)],
['Lesson 24: Payday loans',v(12,'Film'),p(8,1,2),''],
[c(13,4,a),'',rv(9,'History'),iw(8)],
['Chuẩn bị: nghe chép Advanced, đề Cambridge Section 3&4',q(12,'Film'),'Dạng SM (hoàn thành tóm tắt) + '+p(7,2,2),''],
// Tuần 11
['Advanced 1: How to save money on your beauty','',rv(10,'Education'),iw(9)],
[c(8,1,z),v(13,'Holiday'),p(7,3,1),''],
['Advanced 2: The Truffle Kingpin of New York City','',p(7,4,1),iw(10)],
[c(8,2,z),v(14,'Birthday party'),p(7,3,3),''],
['Advanced 3: Propane Safety Tips','','Dạng Multiple Choice + '+p(7,4,3),d15(1,'The IELTS writing test')],
// Tuần 12
[c(8,3,z),q(14,'Birthday party'),p(8,2,3),''],
['Advanced 4: Mongoose vs Cobra','',p(8,3,1),d15(2,'Mini writing practice')],
[c(8,4,z),v(15,'The Internet'),'Dạng Matching Information + '+p(8,1,1),''],
['Advanced 5: Koala Facts','',p(9,2,1),d15(7,'Essay writing task 2')],
[c(9,1,z),q(15,'The Internet'),p(9,2,2),''],
// Tuần 13
['Advanced 6: Author David Bienenstock On How Jesus Used Cannabis','',p(9,3,2),d15(8,'Opinion essays')],
[c(9,2,z),v(16,'Computer'),'Dạng Matching Headings + '+p(8,1,2),''],
['Advanced 7: Chinatown of Singapore','',p(8,2,2),d15(8,'Balanced-argument essays')],
[c(9,3,z),q(16,'Computer')+' + Speaking Part 2: giới thiệu',p(8,3,3),''],
['Advanced 8: Introverts and Extroverts','',p(8,4,1),d15(9,'Discussion essays')],
// Tuần 14
[c(9,4,z),'Chuẩn bị: Advanced Vocabulary + '+v(17,'Accommodation'),'Dạng Matching Endings + '+p(7,4,2),''],
['Advanced 9: World of Warships Blitz: German Battleships',q(17,'Accommodation'),'',d15(10,'Enumerative essays')],
[c(10,1,z),v(18,'Business'),p(8,4,2),''],
['Advanced 10: Halcyon Traveler Pro BC System',q(18,'Business'),'',d15(11,'Skills for argument writing essay')],
[c(10,2,z),v(19,'City life'),'Dạng Matching Persons + '+p(7,4,3),''],
// Tuần 15
['Advanced 11: Can you solve the unstoppable blob riddle?',q(19,'City life'),'',d15(12,'Sample essays')],
[c(10,3,z),v(20,'Education'),p(8,4,3),''],
["Advanced 12: Finally, We Get the Scoop On Elizabeth Warren's Skincare Routine",q(20,'Education'),'',d15(13,'Essay writing practice')],
[c(10,4,z),v(21,'Environment'),'Dạng Pick from a list + '+p(8,3,2),''],
['Advanced 13: 10 Surprising Health Benefits of Castor Oil',q(21,'Environment'),'','Giải đề Simon: Task 1'],
// Tuần 16
['Cam 11 Test 1 trọn đề nghe',v(22,'Fashion'),p(9,3,2),''],
['Advanced 14: Working as an Unpaid Intern in California',q(22,'Fashion'),'','Giải đề Simon: Task 2'],
['Cam 11 Test 2 trọn đề nghe','Speaking Part 3: giới thiệu + '+v(23,'Festival'),'Cam 11 Test 1 trọn đề đọc',''],
['Advanced 15: Muscle Fibers Explained',q(23,'Festival'),'','Giải đề Simon: Task 1'],
['Cam 11 Test 3 trọn đề nghe',v(24,'Finance'),'Cam 11 Test 2 trọn đề đọc',''],
// Tuần 17
['Advanced 16: What Is a Fatwa?',q(24,'Finance'),'','Giải đề Simon: Task 2'],
['Cam 11 Test 4 trọn đề nghe',v(25,'Food'),'Cam 11 Test 3 trọn đề đọc',''],
['Advanced 17: The fascinating secret lives of giant clams',v(25,'Food'),'','Giải đề Simon: Task 1'],
['Cam 12 Test 1 trọn đề nghe',q(25,'Food'),'Cam 11 Test 4 trọn đề đọc',''],
['Advanced 18: Downing Street defends coronavirus strategy after Italy lockdown',q(25,'Food'),'','Giải đề Simon: Task 2'],
// Tuần 18
['Cam 12 Test 2 trọn đề nghe',v(26,'Free time'),'Cam 12 Test 1 trọn đề đọc',''],
['Advanced 19: Are Swedish Meatballs Even Swedish?',q(26,'Free time'),'','Giải đề Simon: Task 1'],
['Cam 12 Test 3 trọn đề nghe',v(27,'Health'),'Cam 12 Test 2 trọn đề đọc',''],
['Advanced 20: Are Humans omnivores, carnivores or herbivores?',q(27,'Health'),'','Giải đề Simon: Task 2'],
['Cam 12 Test 4 trọn đề nghe',v(28,'Law'),'Cam 12 Test 3 trọn đề đọc',''],
// Tuần 19
['Advanced 21: Koalas 101',q(28,'Law'),'','Giải đề Simon: Task 1'],
['Cam 13 Test 1 trọn đề nghe',v(29,'Media & News'),'Cam 12 Test 4 trọn đề đọc',''],
['Advanced 22: Is Creatine Actually Dangerous?',q(29,'Media & News'),'','Giải đề Simon: Task 2'],
['Cam 13 Test 2 trọn đề nghe',v(30,'Relationship'),'Cam 13 Test 1 trọn đề đọc',''],
['Advanced 23: Fertilization',q(30,'Relationship'),'','Giải đề Simon: Task 1'],
// Tuần 20
['Cam 13 Test 3 trọn đề nghe',v(31,'Technology'),'Cam 13 Test 2 trọn đề đọc',''],
['Advanced 24: Online Ads 101: Display Ads',q(31,'Technology'),'','Giải đề Simon: Task 2'],
['Cam 13 Test 4 trọn đề nghe',v(32,'Tourism'),'Cam 13 Test 3 trọn đề đọc',''],
['Cam 14 Test 1 trọn đề nghe',q(32,'Tourism'),'','Giải đề Simon: Task 1'],
['Cam 14 Test 2 trọn đề nghe','','Cam 13 Test 4 trọn đề đọc','Giải đề Simon: Task 2']];
})();

// Từ một dòng việc suy ra: cách làm, link mở được, có ô ghi điểm không. Link đã thử ngày 23/12/2026.
const NGHE='https://justakhoi.github.io/ielts-nghe-chep/',ESL='https://www.esl-lab.com/intermediate/';
const ESLP='healthy-lifestyle baby-toys smart-phones student-loans snack-foods sleeping-problem running-shoes summer-vacations jewelry-store leisure-activities picnic-preparations world-cup-soccer exercise-program taxi-ride dinner-recipes vacation-plans medical-advice bus-trip movie-shows quit-smoking family-history grocery-shopping parenting payday-loans'.split(' ');
const THIEU=['c13t3s2'];// bài không có trong web nghe chép
const viec=t=>{let m;
 const cam=(b,k,ss)=>{const y=+b===12?+k+4:+k;return ss.map(s=>[`Chép Section ${s}`,`c${b}t${y}s${s}`]).filter(x=>!THIEU.includes(x[1])).map(([a,i])=>[a,NGHE+'#l-'+i])},n12=b=>+b===12?' Sách Cam 12 in tên là Test 5 đến 8, nên Test 1 ở đây là Test 5 trong sách.':'';
 if(m=t.match(/^Lesson (\d+)/))return {do:'Nghe từng câu của một đoạn hội thoại cùng chủ đề rồi gõ lại. Web chỉ ra ngay từ bạn nghe sót.',link:[['Mở bài nghe',ESL+ESLP[m[1]-1]+'/'],]};
 if(/^Advanced \d+/.test(t))return {do:'Nghe từng câu rồi gõ lại. Nhóm Advanced nên để tốc độ Bình thường hoặc Nhanh.',link:[]};
 if(m=t.match(/^Cam (\d+) Test (\d) Section (\d)&(\d)/))return {cam:1,do:'Mở sách ra, còn lại làm hết trong web: có đồng hồ, ô điền đáp án, chấm và tự lưu điểm.'+n12(m[1]),qs:m[3]==='1'?[['Section 1',1,10],['Section 2',11,20]]:[['Section 3',21,30],['Section 4',31,40]],mins:15,link:cam(m[1],m[2],m[3]==='1'?[2]:[3,4]),max:20};
 if(m=t.match(/^Cam (\d+) Test (\d) trọn đề nghe/))return {cam:1,do:'Mở sách ra, còn lại làm hết trong web: có đồng hồ, ô điền đáp án, chấm và tự lưu điểm.'+n12(m[1]),qs:[1,2,3,4].map(k=>['Section '+k,k*10-9,k*10]),mins:30,link:cam(m[1],m[2],[2,3,4]),max:40,band:'L'};
 if(m=t.match(/^Cam (\d+) Test (\d) trọn đề đọc/))return {cam:1,do:'Mở sách ra, còn lại làm hết trong web: có đồng hồ, ô điền đáp án, chấm và tự lưu điểm.'+n12(m[1]),qs:[['Passage 1',1,13],['Passage 2',14,26],['Passage 3',27,40]],mins:60,link:[],max:40,band:'R'};
 if(m=t.match(/^Cam (\d+) Test \d Passage (\d)/))return {cam:1,do:'Mở sách ra, còn lại làm hết trong web: có đồng hồ, ô điền đáp án, chấm và tự lưu điểm.'+n12(m[1]),qs:[['Passage '+m[2],...[[1,13],[14,26],[27,40]][m[2]-1]]],mins:20,link:[],max:13,free:1};
 if(/^Dạng /.test(t))return {do:'Học cách làm dạng này, rồi luyện ngay một bài đọc trong web.',link:[]};
 if(/pre-IELTS set/.test(t))return {do:'Xem hình, chọn nghĩa, rồi tự gõ. Sau đó gặp lại các từ này trong bài đọc.',link:[]};
 if(/^Từ vựng đọc/.test(t))return {do:'Học từ theo chủ đề, gặp lại trong bài đọc, rồi ôn các cụm đến hạn.',link:[['Ôn cụm đến hạn','#review']]};
 if(/^Từ vựng Unit/.test(t))return {do:'Xem hình, chọn nghĩa, rồi tự gõ. Ngày trả lời câu hỏi sẽ dùng lại các cụm này.',link:[]};
 if(/^Trả lời câu hỏi/.test(t))return {do:'Đọc câu hỏi, bấm ghi âm và trả lời ngay trong web, rồi nghe lại giọng mình.',link:[]};
 if(/^Phát âm/.test(t))return {do:'Xem khẩu hình, nghe từng cặp từ để chọn, rồi ghi âm đọc theo.',link:[['Video BBC','https://www.youtube.com/watch?v=fdRmGvmeY1U&list=PL3B9945D36E1FF870'],["Video Rachel's English",'https://www.youtube.com/watch?v=TWO6g9x-TgI&list=PL2mJQXcCjW7X7nv0VV6xocR5fAc3FlgSh']]};
 if(m=t.match(/Speaking Part (\d)/))return {do:'Học cách mở rộng câu trả lời, rồi nói thử và ghi âm trong web.',link:[]};
 if(/^Ngữ pháp/.test(t))return {do:'Học bài ngắn có ví dụ đúng sai, rồi làm bài tập và viết câu của mình.',link:[]};
 if(/^Improve your/.test(t))return {do:'Học cách làm dạng biểu đồ này, rồi viết bài ngay trong web, có đồng hồ và bài mẫu.',link:[['Web Luyện viết','https://justakhoi.github.io/ielts-writing/']]};
 if(/^15 days/.test(t))return {do:'Học cách viết phần này, rồi viết ngay trong web, có danh sách tự soát và bài mẫu.',link:[['Web Luyện viết','https://justakhoi.github.io/ielts-writing/']]};
 if(m=t.match(/^Giải đề Simon: Task (\d)/))return {do:m[1]==='1'?'Viết trong 20 phút ngay trong web. Nộp xong mới mở bài mẫu.':'Lập dàn ý rồi viết trong 40 phút ngay trong web. Nộp xong mới mở bài mẫu.',link:[['Web Luyện viết','https://justakhoi.github.io/ielts-writing/']]};
 return {do:'Xem bài hướng dẫn trong web để biết giai đoạn này học gì và cần chuẩn bị gì.',link:/nghe chép Inter/.test(t)?[['Web nghe chép Cam 8 đến 14',NGHE]]:/nghe chép Adv/.test(t)?[['Web nghe chép Cam 8 đến 14',NGHE]]:[]}};
