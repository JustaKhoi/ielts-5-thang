{
const {I,B,D,Y,R,G,O,W,S,L,N,r,c,p,f,t,g,man,arr,tick,cross,clock,sun,drop,doc}=Z;
const P=(a,b=a,c2=b)=>[a,b,c2],moon=(x,y,k=1)=>g(x,y,k,f('M4-16a16 16 0 1 0 12 22A13 13 0 0 1 4-16z',Y)),bed=(x,y)=>r(x,y,96,16,B,4)+r(x-6,y-26,8,54,I,2)+r(x+94,y-4,8,32,I,2)+r(x+4,y-12,26,14,W,5)+c(x+20,y-14,11,S)+f(`M${x+30} ${y+2}q4-20 28-18h28q8 0 8 18z`,L),
heart=(x,y,k=1)=>g(x,y,k,f('M0 14C-22-2-12-18 0-7 12-18 22-2 0 14z',R)),bar=(x,y,k=1)=>g(x,y,k,p('M-42 0H42',I,5)+r(-46,-16,10,32,D,3)+r(36,-16,10,32,D,3)+r(-35,-11,7,22,O,2)+r(28,-11,7,22,O,2));
DAY[2]={id:'d02',n:2,name:'Lối sống lành mạnh, làm quen Speaking Part 1',goal:'Trả lời một câu Part 1 bằng 2 đến 3 câu, không chỉ yes hoặc no.',
auto:{'1_0':['learn','speak'],'2_0':['ph','read','pair']},also:{'0_0':['listen']},
need:['Nghe và chép xong bài A healthy lifestyle','Ghi âm đủ 5 câu Part 1','Thuộc 10 cụm từ về sức khỏe'],
extra:['Video Speaking Part 1 ở mục Tài liệu gốc cuối trang','Video BBC: xem bài mở đầu, khoảng 5 phút'],
plan:{learn:P('4 thẻ, 4 câu hỏi, 1 câu tự viết'),ph:P('10 cụm về sức khỏe, có hình'),read:P('Bài về 10.000 bước chân, 8 câu, 12 phút'),pair:P('8 cặp cùng nghĩa trong bài đọc'),speak:P('3 câu đầu','Đủ 5 câu','Đủ 5 câu, nói lại lần hai'),log:P('Chọn 1 lỗi','Chọn 2 lỗi','Chọn tối đa 3 lỗi')},
learn:{cards:[
 {h:'Speaking Part 1 là gì?',p:['Giám khảo hỏi khoảng 4 đến 5 phút về chuyện quen thuộc: nhà ở, công việc, sở thích, thói quen.','Không có đáp án đúng sai. Giám khảo chỉ nghe xem bạn nói có rõ, có trôi chảy, có đủ từ hay không.']},
 {h:'Công thức ba phần',p:['Mỗi câu trả lời dài khoảng 20 giây. Ghép ba phần này là đủ.'],li:[['Trả lời thẳng','Yes, I do. / Not really.'],['Lý do','because…, mainly because…'],['Chi tiết thật','khi nào, ở đâu, với ai, lần gần nhất']],duo:[[0,'Do you exercise? – Yes, I do. I like it.','Quá ngắn'],[1,'Yes, I do. I usually go running because it helps me relax after work. I went last night, actually, and it was raining a little.','Đủ ba phần, có chuyện thật']]},
 {h:'Phát âm: giám khảo nghe gì?',p:['Bạn không cần giọng Anh hay giọng Mỹ. Bạn cần nói để người khác hiểu ngay.'],li:[['Âm cuối','like, works, stopped. Người Việt hay bỏ mất.'],['Trọng âm','PHOto nhưng phoTOgrapher. Nhấn sai thì khó nhận ra từ.'],['Âm dài và ngắn','sport và spot là hai từ khác nhau.']]},
 {h:'Lịch học phát âm',p:['Từ Ngày 4 tới Ngày 20 có 9 bài phát âm, mỗi bài so hai âm dễ lẫn. Mỗi tuần nên ghi âm ít nhất hai lần rồi tự nghe lại.','Hôm nay chỉ cần để ý một thứ: nói rõ âm cuối.']}],
 q:[
 {q:'Câu trả lời nào tốt nhất?',big:'Do you eat healthy food?',o:['Most of the time, yes. I cook at home on weekdays because eating out is expensive, and I try to have vegetables with every meal.','Yes, I eat healthy food every day.','Healthy food is important for all people in the world. It gives us energy and it helps the economy.'],why:'Có trả lời thẳng, có lý do, có chi tiết về chính bạn.',x:['Chỉ lặp lại câu hỏi. Giám khảo chưa nghe được gì thêm.','Đang nói về cả thế giới. Part 1 hỏi về bạn.'],tag:'Trả lời Part 1 quá ngắn hoặc lạc sang chuyện chung'},
 {q:'Giám khảo hỏi về thứ bạn không thích. Nên làm gì?',big:'Do you like cooking?',o:['Nói là không thích, rồi nói vì sao','Nói dối là thích cho dễ','Xin đổi câu hỏi khác'],why:'Not really, because… vẫn là câu trả lời tốt. Chuyện thật thì dễ nói dài.',x:['Nói dối thì bí chi tiết, dễ ngập ngừng.','Part 1 không cho đổi câu hỏi. Bạn chỉ được xin nhắc lại.'],tag:'Bí ý vì không nói chuyện thật của mình'},
 {q:'Từ nào có âm cuối phải đọc rõ?',big:'He works out twice a week.',o:['works','he','a'],why:'Works kết thúc bằng hai âm k và s. Bỏ s thì thành he work, giám khảo tính cả lỗi ngữ pháp.',x:['He kết thúc bằng nguyên âm, không có phụ âm cuối.','A là từ nhỏ, đọc lướt.'],tag:'Bỏ mất âm cuối khi nói'},
 {q:'Chưa nghe rõ câu hỏi thì nói gì?',o:['Sorry, could you say that again, please?','What?','Đoán đại rồi trả lời'],why:'Xin nhắc lại một lần là bình thường, không bị trừ điểm.',x:['Nghe cộc lốc trong tiếng Anh.','Dễ trả lời lạc đề, còn mất điểm hơn.'],tag:'Không dám hỏi lại khi chưa nghe rõ'}],
 own:[{q:'Viết câu trả lời dài hơn',s:'Do you get enough sleep? – No, I don’t.',tip:'thêm because và một chi tiết về tối hôm qua',good:'No, not really. I usually go to bed after midnight because I like watching films, and last night I only slept for five hours.',why:'Có trả lời thẳng, có because, và có chuyện thật tối qua. Ba phần này đủ khoảng 15 giây.'}]},
ph:[
 ['stay in shape','giữ cơ thể khỏe, giữ dáng','I walk to work to ___.','Dùng khi nói lý do tập thể dục. Đi với to: to stay in shape.'],
 ['work out','tập thể dục, tập gym','I ___ at home three times a week.','Nói về việc tập có chủ ý. Danh từ viết liền: a workout.'],
 ['a balanced diet','chế độ ăn đủ chất, cân đối','My mother makes sure we have ___.','Diet ở đây là cách ăn hằng ngày, không phải ăn kiêng.'],
 ['junk food','đồ ăn vặt nhiều dầu, đường, ít chất','I eat too much ___ when I am stressed.','Không đếm được: too much junk food, không thêm s.'],
 ['cut down on','giảm bớt (ăn, uống, dùng)','I am trying to ___ sugar.','Sau on là danh từ hoặc V-ing: cut down on eating out.'],
 ['get enough sleep','ngủ đủ giấc','I don’t ___ during exam weeks.','Enough đứng trước danh từ: enough sleep, enough time.'],
 ['take the stairs','đi thang bộ','I ___ instead of the lift.','Take dùng cho cả đường đi và phương tiện: take the bus, take the stairs.'],
 ['out of breath','thở hổn hển, hụt hơi','I was ___ after running for the bus.','Đi với be hoặc get: be out of breath.'],
 ['make time for','thu xếp thời gian cho','It is hard to ___ exercise when you are busy.','Sau for là danh từ hoặc V-ing: make time for reading.'],
 ['skip breakfast','bỏ bữa sáng','I often ___ because I get up late.','Skip dùng được với meal, class, a question: skip lunch, skip class.']],
art:{
'stay-in-shape':man(66,62,B,1.25)+tick(66,112,1.1,W)+p('M104 40v52',N,3)+[40,57,74,91].map(y=>p(`M98 ${y}h12`,N,3)).join('')+heart(154,60,2.2)+p('M124 60h14l6-14 10 26 7-12h22',W,4),
'work-out':man(100,62,O,1.2)+p('M84 88L66 40M116 88L134 40',S,9)+bar(100,34,1.5)+drop(146,72,.4)+drop(56,74,.4),
'a-balanced-diet':c(100,65,54,W,`stroke="${I}" stroke-width="4"`)+f('M100 65V24A41 41 0 0 1 135.500 85.500z',O)+f('M100 65L135.500 85.500A41 41 0 0 1 64.500 85.500z',Y)+f('M100 65L64.500 85.500A41 41 0 0 1 100 24z',G)+p('M22 30v26q0 8 7 8t7-8V30M29 30v70M172 100V30q-10 8-10 30h10',I,4),
'junk-food':f('M22 60q0-32 38-32t38 32z',O)+r(18,62,84,8,G,4)+r(20,72,80,12,'#7a3b12',5)+r(18,86,84,8,Y,3)+f('M22 96h76q0 16-14 16H36q-14 0-14-16z',O)+[126,137,148,159,170].map((x,i)=>r(x,24+(i%2)*8,8,50,Y,1,`stroke="${I}" stroke-width="1.5"`)).join('')+f('M118 60h68l-8 52h-52z',R),
'cut-down-on':[0,1,2].map(i=>r(20+i*22,82,19,19,W,3,`stroke="${I}" stroke-width="2.500"`)).join('')+[0,1].map(i=>r(31+i*22,60,19,19,W,3,`stroke="${I}" stroke-width="2.500"`)).join('')+r(42,38,19,19,W,3,`stroke="${I}" stroke-width="2.500"`)+arr(98,70,134,70,R,6)+r(152,82,19,19,W,3,`stroke="${I}" stroke-width="2.500"`)+p('M116 24v22M108 38l8 10 8-10',R,5),
'get-enough-sleep':bed(44,88)+moon(164,32,1.1)+t(100,58,'z',20,D)+t(116,42,'z',26,D)+clock(34,32,20)+tick(172,72,1.1),
'take-the-stairs':f('M20 116V96h30V78h30V60h30V42h30V24h44v92z',L)+p('M20 96h30V78h30V60h30V42h30V24h44',I,4)+man(96,26,O,.72)+arr(40,60,72,34,R,5),
'out-of-breath':c(86,66,40,S)+f('M46 62q-2-44 40-44t40 44q-12-26-40-26t-40 26z',I)+p('M66 60l12 4M106 60l-12 4',I,4)+`<ellipse cx="86" cy="86" rx="12" ry="14" fill="${I}"/>`+drop(48,44,.6)+drop(128,46,.6)+[0,1,2].map(i=>p(`M${132+i*4} ${76+i*13}q14-9 26 0t26 0`,W,5)).join(''),
'make-time-for':doc(26,22,96,88)+r(26,22,96,16,R,3)+[0,1,2,3].flatMap(i=>[0,1,2].map(j=>r(33+i*22,46+j*20,17,14,i===2&&j===1?Y:L,2,i===2&&j===1?`stroke="${I}" stroke-width="2.500"`:''))).join('')+clock(158,42,22)+heart(158,94,1.2)+arr(136,92,104,74,I,3),
'skip-breakfast':sun(34,30,.9)+c(100,74,42,W,`stroke="${I}" stroke-width="4"`)+f('M72 76q-2-20 20-18 14-10 26 4 14 8 4 20-10 14-26 8-22 4-24-14z','#fffbe8')+c(98,74,11,Y,`stroke="${O}" stroke-width="2"`)+p('M56 32L144 116',R,9)+clock(168,34,18)},
read:{title:'Do We Really Need 10,000 Steps?',mins:12,paras:[
["A","Many people try to walk 10,000 steps a day to stay in shape. The number appears on phones, watches and health posters, so it is easy to believe that doctors chose it. In fact, it came from a business. In 1965, a Japanese company started selling a small machine that counted steps. Its name meant “10,000 steps meter”, and the number was easy to remember."],
["B","Scientists tested the idea much later. In a study published in 2019, researchers in the United States followed more than 16,000 older women. Women who walked about 4,400 steps a day were less likely to die during the study than women who walked only about 2,700. The benefit grew as the number of steps went up, but it stopped growing at around 7,500 steps."],
["C","This is good news for busy people. You do not have to find a free hour or join a gym. You can take the stairs, get off the bus one stop early or walk while you talk on the phone. These small changes are easier to keep than a hard exercise plan."],
["D","Walking is only one part of a healthy life, of course. People who walk every day but eat a lot of junk food and sleep five hours a night will not feel well for long. Most doctors give the same simple advice: eat a balanced diet, get enough sleep, cut down on sugar and make time for some activity every day. None of this costs much money, but all of it takes time to become a habit."]],
sets:[{h:'Câu 1–3: True, False hay Not Given',p:'TRUE nếu bài nói đúng như vậy, FALSE nếu bài nói ngược lại, NOT GIVEN nếu bài không nói.',q:[
 {n:1,k:'tf',t:'Doctors were the first people to choose the number 10,000.',a:'FALSE',ev:'In fact, it came from a business.',why:'Câu trước nói mọi người dễ tin là bác sĩ chọn. Rồi In fact mở ra sự thật: con số đến từ một công ty.',trap:['Dừng quá sớm','Đọc tới doctors chose it rồi chọn TRUE. Phải đọc hết câu có In fact, But, However ở ngay sau.']},
 {n:2,k:'tf',t:'The Japanese machine was expensive.',a:'NOT GIVEN',ev:'a Japanese company started selling a small machine that counted steps',why:'Bài nói máy nhỏ, đếm bước, có tên dễ nhớ. Giá thì không nhắc.',trap:['Tự thêm ý','Có chữ selling nên dễ nghĩ tới giá. Bài không có con số hay từ nào về giá.']},
 {n:3,k:'tf',t:'In the 2019 study, the benefit stopped increasing at about 7,500 steps.',a:'TRUE',ev:'it stopped growing at around 7,500 steps',why:'Growing đổi thành increasing, around đổi thành about. Ý giữ nguyên.'}]},
 {h:'Câu 4–5: Điền từ',p:'Mỗi chỗ một từ, lấy đúng từ trong bài.',q:[
 {n:4,k:'gap',t:'The name of the machine meant “10,000 steps ___”.',a:'meter',ev:'Its name meant',why:'Meant có sẵn trong câu hỏi. Tìm meant trong bài rồi lấy từ còn thiếu trong ngoặc kép.'},
 {n:5,k:'gap',t:'The study in the United States followed a large group of older ___.',a:'women',ev:'followed more than 16,000 older women',why:'Older có sẵn, từ ngay sau là women. A large group là cách nói khác của more than 16,000.'}]},
 {h:'Câu 6: Chọn A, B, C hoặc D',p:'Chỉ có một đáp án đúng.',q:[
 {n:6,k:'mc',t:'What does the writer suggest for busy people?',o:['Join a gym near the office','Find one free hour every day','Add walking to things they already do','Follow a hard exercise plan at weekends'],a:'C',ev:'walk while you talk on the phone',why:'Ba ví dụ thang bộ, xuống xe sớm, vừa đi vừa gọi đều là việc sẵn có, chỉ thêm đi bộ vào. A và B bị bài nói là không cần. D ngược ý: kế hoạch nặng thì khó giữ.',trap:['Bẫy từ khóa','Gym, free hour, hard exercise plan đều có trong bài, nhưng nằm trong câu phủ định hoặc câu so sánh.']}]},
 {h:'Câu 7–8: Thông tin này ở đoạn nào?',p:'Chọn đoạn A, B, C hoặc D.',q:[
 {n:7,k:'info',t:'a list of simple health advice',a:'D',ev:'Most doctors give the same simple advice',why:'Sau dấu hai chấm là bốn lời khuyên nối nhau. Đó là a list. Đoạn C cũng có gợi ý, nhưng chỉ về đi bộ.'},
 {n:8,k:'info',t:'where a popular number came from',a:'A',ev:'In 1965, a Japanese company started selling a small machine',why:'Where… came from là nguồn gốc. Đoạn A kể năm 1965 và công ty Nhật. Đoạn B nói về nghiên cứu sau này.'}]}]},
trapErr:{'Bẫy từ khóa':'Chọn theo từ giống nhau mà không đọc ý','Dừng quá sớm':'Chưa đọc hết ý đã chọn đáp án','Tự thêm ý':'Tự suy ra điều bài không nói'},
pair:[
 ['keep your body fit','stay in shape','Shape ở đây là thể trạng, không phải hình dạng.'],
 ['walk up instead of using the lift','take the stairs','Take cộng đường đi.'],
 ['eat less of something','cut down on','Đề hay đổi reduce, eat less, use less thành cụm này.'],
 ['chips, sweets and similar food','junk food','Đề hay kể ví dụ, còn bài dùng từ chung.'],
 ['the right mix of healthy food','a balanced diet','Balanced là cân bằng, tức đủ các nhóm chất.'],
 ['became larger','went up','Went up dùng cho số lượng. Sang Task 1 bạn sẽ gặp lại rất nhiều.'],
 ['leave the bus before your usual place','get off the bus one stop early','Get off là xuống xe. Early là sớm hơn bình thường.'],
 ['had a smaller chance of dying','were less likely to die','Likely to là có khả năng. Less likely là ít khả năng hơn.']],
dict:['You look really tired this morning.','I went to bed at two o’clock again.','Again? That’s the third time this week.','I know, but I had to finish a report for work.','Did you have anything for breakfast?','Just a cup of coffee and some biscuits.','You need to look after yourself a bit better.','I joined a gym last month, but I’ve only been twice.','Why don’t you walk to work with me?','It only takes twenty minutes, and we can talk on the way.','That sounds good, but what if it rains?','Then we’ll take the bus and get off two stops early.'],
speak:{p1:[
 ['Do you have a healthy lifestyle?','Trả lời thẳng: I think so, hoặc Not really. Rồi nêu một thói quen tốt hoặc xấu của bạn.'],
 ['What do you do to stay in shape?','Kể một việc thật: đi bộ, chạy, đá bóng. Nói thêm mấy lần một tuần và với ai.'],
 ['Do you usually have breakfast?','Dùng skip breakfast nếu bạn hay bỏ bữa. Nói lý do bằng because.'],
 ['How many hours do you sleep at night?','Nói con số, rồi nói có đủ không: get enough sleep. Thêm tối qua bạn ngủ lúc mấy giờ.'],
 ['Is there any food you want to eat less of?','Dùng cut down on hoặc junk food. Nói vì sao khó bỏ.']],
 watch:[['Câu nào ngắn quá, dưới 10 giây?','Ghi số câu, lần sau thêm because'],['Bạn có bỏ âm cuối không?','Nghe lại works, like, sleep, eat'],['Đã dùng cụm nào hôm nay?','Mục tiêu là 3 cụm']],
 model:[['Do you have a healthy lifestyle?','Not as healthy as I’d like, to be honest. I eat quite well because my mother cooks every day, but I don’t get enough sleep. Last night, for example, I was up until one watching football.'],['What do you do to stay in shape?','I work out at home about three times a week. I used to go to a gym, but it was too far, so I kept missing sessions. Now I just use my living room and follow videos.']]},
log:[['Trả lời Part 1 quá ngắn','Mỗi câu thêm because và một chi tiết có thật'],['Bỏ mất âm cuối khi nói','Đọc chậm 5 từ có s, k, t ở cuối, ghi âm rồi nghe lại'],['Chưa đọc hết ý đã chọn đáp án','Gặp In fact, but, however thì đọc tiếp hết câu sau']]};
}
