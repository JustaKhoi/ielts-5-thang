{
const {I,B,D,Y,R,G,O,W,S,L,N,r,c,p,f,t,g,man,arr,tick,home,doc,bub,gear}=Z;
const P=(a,b=a,c2=b)=>[a,b,c2],heart=(x,y,k=1)=>g(x,y,k,f('M0 14C-22-2-12-18 0-7 12-18 22-2 0 14z',R)),baby=(x,y,k=1)=>g(x,y,k,f('M-16 34q-4-26 16-26t16 26q-16 10-32 0z',Y)+c(0,0,13,S)+p('M0-13q6-8 1-12',I,2.500)+p('M-5 0h.1M5 0h.1',I,4)+p('M-4 6q4 4 8 0',I,2.500)),star=(x,y,k=1,q=Y)=>g(x,y,k,f('M0-14l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z',q)),
mouth=(rx,ry,n)=>({k:'svg',svg:`<svg viewBox="0 0 200 150" style="max-width:320px;background:#e6ebee;border-radius:12px">${f('M38 62q0-58 62-58t62 58q-8-26-62-26T38 62z',I)}${f('M42 56q0-34 58-34t58 34v36q0 56-58 56T42 92z',S)}${f('M42 58q2-40 58-40t58 40q-20-22-58-22T42 58z',I)}${c(76,62,5,I)}${c(124,62,5,I)}${p('M66 50q10-6 20 0M114 50q10-6 20 0',I,3.500)}${p('M100 64q-8 16 2 17',O,3.500)}<ellipse cx="100" cy="110" rx="${rx+7}" ry="${ry+6}" fill="${R}"/><ellipse cx="100" cy="110" rx="${rx}" ry="${ry}" fill="${I}"/></svg>`,mo:n,title:n});
DAY[4]={id:'d04',n:4,name:'Âm /ɔː/ và /ɒ/, nói về bản thân',goal:'Nghe ra và đọc khác nhau sport với spot, và có 10 cụm để giới thiệu bản thân.',
auto:{'1_0':['pron'],'1_1':['ph'],'2_0':['read','pair']},also:{'0_0':['listen']},
need:['Nghe đúng ít nhất 5 trên 6 cặp từ','Ghi âm 4 câu có hai âm này','Thuộc 10 cụm về thông tin cá nhân'],
extra:['Video BBC và Rachel’s English ở mục Tài liệu gốc cuối trang','Ngày 6 bạn sẽ dùng 10 cụm hôm nay để trả lời câu hỏi'],
plan:{pron:P('3 thẻ, 6 cặp từ để nghe, 4 câu hỏi, 4 câu đọc to'),ph:P('10 cụm giới thiệu bản thân'),read:P('Bài về tên người ở các nước, 8 câu, 12 phút'),pair:P(null,'8 cặp cùng nghĩa trong bài đọc'),log:P('Chọn 1 lỗi','Chọn 2 lỗi','Chọn tối đa 3 lỗi')},
pron:{tag:'Lẫn âm /ɔː/ với /ɒ/',tip:'Âm dài kéo ra, môi tròn và chúm lại. Âm ngắn bật ra nhanh, miệng mở to hơn.',cards:[
 {h:'/ɔː/ dài, môi tròn',p:['Chúm môi tròn như chữ ô của tiếng Việt, rồi kéo dài ra. Dấu hai chấm trong ký hiệu nghĩa là âm dài.'],fig:mouth(9,10,'Môi chúm tròn, lỗ miệng nhỏ'),li:[['or, ore','short, sport, more'],['aw, au','saw, daughter, August'],['al, all','walk, talk, tall'],['ar sau w','warm, war']]},
 {h:'/ɒ/ ngắn, miệng mở to hơn',p:['Mở miệng gần như chữ o trong “to”, môi chỉ hơi tròn, bật ra thật nhanh rồi dừng.'],fig:mouth(21,18,'Miệng mở rộng hơn, môi hơi tròn'),li:[['o','hot, shop, doctor'],['a sau w','want, watch, what']]},
 {h:'Vì sao phải phân biệt?',p:['Hai âm này làm đổi nghĩa của từ. Nói nhầm thì người nghe hiểu sang từ khác.','Giọng Mỹ đọc hai âm này hơi khác. Web dùng giọng Anh nếu máy bạn có. Bạn đổi giọng ở bước Nghe chép.'],duo:[[1,'I like sport.','Tôi thích thể thao'],[0,'I like spot.','Người nghe: thích đốm nào?']]}],
 pairs:[['sport','spot','thể thao','đốm, chỗ'],['short','shot','ngắn, thấp','cú bắn, cú sút'],['port','pot','cảng','cái nồi'],['forks','fox','những cái nĩa','con cáo'],['stork','stock','con cò','hàng trong kho'],['cord','cod','sợi dây','cá tuyết']],
 q:[
 {q:'Từ nào có âm dài /ɔː/?',o:['daughter','doctor','bottle','problem'],why:'Au thường đọc là /ɔː/. Chữ gh trong daughter câm.',x:['Doctor đọc ngắn /ɒ/.','Bottle đọc ngắn /ɒ/.','Problem đọc ngắn /ɒ/.'],tag:'Lẫn âm /ɔː/ với /ɒ/'},
 {q:'Từ nào có âm ngắn /ɒ/?',o:['watch','water','warm','walk'],why:'Watch đọc ngắn. Chữ a đứng sau w hay đọc thành /ɒ/: want, what, watch.',x:['Water đọc dài /ɔː/.','Warm có ar sau w nên đọc dài.','Walk có al nên đọc dài, chữ l câm.'],tag:'Lẫn âm /ɔː/ với /ɒ/'},
 {q:'Chữ nào câm?',big:'walk, talk, half',o:['Chữ l','Chữ k','Chữ a'],why:'Trong ba từ này chữ l không đọc.',x:['K ở walk và talk vẫn phải đọc rõ, vì là âm cuối.','A là nguyên âm chính, phải đọc.'],tag:'Đọc cả chữ câm'},
 {q:'“I was born in Hue.” Từ born đọc thế nào?',o:['Dài, môi tròn: /bɔːn/','Ngắn, mở miệng: /bɒn/','Như chữ bon tiếng Việt'],why:'Có or nên là âm dài. Câu này gần như chắc chắn bạn sẽ nói trong Part 1.',x:['Âm ngắn dùng cho chữ o đứng một mình như hot, shop.','Bon tiếng Việt ngắn hơn hẳn.'],tag:'Lẫn âm /ɔː/ với /ɒ/'}],
 say:[['I was born in a small port town.','Kéo dài ở born, small, port, và nhấn vào ba từ đó.'],['My daughter wants to watch sport.','Daughter và sport dài. Wants và watch ngắn. Nhớ âm s cuối wants.'],['The shop is not far from the office.','Shop, not, office đều ngắn, bật nhanh.'],['It’s a short walk from the bus stop to the port.','Short, walk, port dài. Stop ngắn.']]},
ph:[
 ['family name','họ (trong tên)','My ___ is Tran.','Còn gọi là surname hoặc last name. Trên giấy tờ có thể ghi cả ba kiểu.'],
 ['named after','được đặt tên theo (ai, cái gì)','I was ___ my grandfather.','Luôn ở dạng bị động: be named after somebody.'],
 ['date of birth','ngày sinh','Please write your ___ here.','Hay gặp ở Listening Section 1, thường phải ghi ngày và tháng.'],
 ['born and raised in','sinh ra và lớn lên ở','I was ___ Da Nang.','Dùng để mở đầu Part 1 rất tự nhiên. Nhớ có was.'],
 ['an only child','con một','I am ___, so I spent a lot of time alone.','Only đứng ngay trước child. I am only a child lại có nghĩa: tôi chỉ là một đứa trẻ.'],
 ['mother tongue','tiếng mẹ đẻ','Vietnamese is my ___.','Tongue đọc là /tʌŋ/, chữ ue câm. Cũng nói first language.'],
 ['contact details','thông tin liên lạc','Can you give me your ___?','Gồm số điện thoại, email, địa chỉ. Luôn có s.'],
 ['have a degree in','có bằng đại học ngành','I ___ engineering.','Sau in là tên ngành, không có the.'],
 ['work as','làm nghề','I ___ a nurse in a big hospital.','Sau as là nghề, phải có a hoặc an: work as an engineer.'],
 ['get married','kết hôn','My sister wants to ___ next year.','Cưới ai thì nói marry somebody, hoặc get married to somebody. Không nói marry with.']],
art:{
'family-name':[48,100,152].map((x,i)=>man(x,38+(i===1?-4:6),[B,O,G][i],i===1?1.1:.95)).join('')+r(18,94,164,26,Y,6,`stroke="${I}" stroke-width="3"`)+[48,100,152].map(x=>r(x-18,104,36,6,I,3)).join('')+p('M48 94V88M100 94V88M152 94V88',I,3),
'named-after':man(50,50,N,1.2)+p('M42 58q8 10 16 0',W,6)+baby(150,66,1.25)+star(50,86,1.1)+star(150,96,.9)+arr(82,60,120,66,R,6),
'date-of-birth':doc(24,20,92,92)+r(24,20,92,22,R,3)+p('M44 14v12M96 14v12',I,5)+[0,1,2,3].flatMap(i=>[0,1,2].map(j=>r(31+i*21,49+j*20,16,14,i===1&&j===1?Y:L,2,i===1&&j===1?`stroke="${I}" stroke-width="3"`:''))).join('')+baby(156,56,1.3)+arr(130,84,72,78,R,4),
'born-and-raised-in':home(100,40,1.05)+r(10,112,180,6,G,3)+baby(34,84,.75)+man(84,86,B,.6)+man(122,80,B,.8)+man(164,70,B,1.05)+arr(52,120,140,120,R,4),
'an-only-child':man(52,44,B,1.2)+man(148,44,O,1.2)+man(100,74,G,.95)+p('M72 90L86 98M128 90L114 98',S,6)+c(100,30,17,Y,`stroke="${I}" stroke-width="3"`)+t(100,38,'1',22),
'mother-tongue':f('M38 84V54q0-16 20-16t20 16v30z',I)+man(58,62,O,1.3)+baby(156,84,1.15)+bub(84,14,76,40)+heart(104,34,.75)+r(120,24,30,6,D,3)+r(120,36,20,6,L,3)+arr(120,66,136,76,R,4),
'contact-details':r(20,18,160,96,W,8,`stroke="${I}" stroke-width="4"`)+r(36,32,22,38,I,4)+r(39,37,16,26,L,1)+p('M36 84h24v18H36zM36 84l12 10 12-10',D,3)+r(76,46,86,7,I,3)+r(76,90,64,7,I,3)+p('M20 76h160',L,2),
'have-a-degree-in':f('M100 20L176 50 100 80 24 50z',I)+f('M58 66v24q42 22 84 0V66l-42 17z',D)+p('M168 53v34',Y,5)+c(168,92,7,Y)+r(66,106,68,14,W,6,`stroke="${I}" stroke-width="3"`)+r(94,104,12,18,R,2),
'work-as':man(64,62,B,1.35)+f('M46 54q0-24 18-24t18 24z',Y)+r(42,52,44,6,Y,3)+g(142,48,.85,gear,12)+r(116,84,56,32,'#8b5a2b',5)+p('M134 84v-8h20v8M116 98h56',I,3.500),
'get-married':man(62,54,I,1.25)+man(126,54,W,1.25)+f('M108 52q-6-30 18-30t18 30l10 44q-10-6-10-40-18-12-36-4z','#ffffffcc')+heart(94,24,1.1)+c(160,102,11,'none',`stroke="${Y}" stroke-width="5"`)+c(176,102,11,'none',`stroke="${O}" stroke-width="5"`)},
read:{title:'What Is in a Name?',mins:12,paras:[
["A","In Vietnam, the family name comes first. A woman called Nguyen Thu Mai is Mai to her friends, her teachers and even her boss. In most English-speaking countries, the order is the opposite: the first name comes first and the family name comes last. This can cause small problems. When a Vietnamese student fills in an English form, it is easy to write the right name in the wrong box."],
["B","Not everyone in the world has a family name. In Iceland, most people use the first name of a parent. If a man called Jon has a daughter called Anna, her full name is Anna Jonsdottir, which means “Jon’s daughter”. Her brother is called Jonsson. People in Iceland use first names in almost every situation, and the phone book lists people by their first names too."],
["C","In Spain, people usually have two family names, one from the father and one from the mother. Spanish women do not normally change their names when they get married, so a mother and her children often have different full names. Hotels and airports in other countries sometimes find this difficult."],
["D","A name can also tell a family story. Some children are named after a grandparent, and others are named after a place or a famous person. In many countries, parents now want a name that is easy to say in more than one language. Their children may study or work abroad, and nobody wants to spell their name ten times a day."]],
sets:[{h:'Câu 1–4: Ghép tiêu đề với đoạn',p:'Đọc hết đoạn, tự tóm tắt bằng vài chữ tiếng Việt, rồi mới nhìn danh sách. Có hai tiêu đề thừa.',heads:[['i','A parent’s name instead of a family name'],['ii','One name from each parent'],['iii','When the order of names causes confusion'],['iv','Why names are getting longer'],['v','Reasons behind the names parents choose'],['vi','How to change your name']],q:[
 {n:1,k:'head',t:'Paragraph A',a:'iii',ev:'This can cause small problems.',why:'Đoạn so thứ tự họ tên ở hai nơi rồi nói gây rắc rối nhỏ. Order là thứ tự, confusion là nhầm lẫn.'},
 {n:2,k:'head',t:'Paragraph B',a:'i',ev:'most people use the first name of a parent',why:'Iceland không dùng họ, mà lấy tên của bố hoặc mẹ. Instead of là thay cho.'},
 {n:3,k:'head',t:'Paragraph C',a:'ii',ev:'one from the father and one from the mother',why:'Hai họ, mỗi người cho một. Dễ nhầm với vi vì đoạn có chữ change, nhưng bài nói họ không đổi tên.',trap:['Bẫy từ khóa','Tiêu đề vi có change your name. Bài viết do not change, và cũng không hướng dẫn cách đổi.']},
 {n:4,k:'head',t:'Paragraph D',a:'v',ev:'Some children are named after a grandparent',why:'Đoạn kể các lý do bố mẹ chọn tên: theo ông bà, theo nơi chốn, dễ đọc ở nhiều nước. Bài không nói tên dài ra nên iv sai.'}]},
 {h:'Câu 5–6: True, False hay Not Given',p:'TRUE nếu bài nói đúng như vậy, FALSE nếu bài nói ngược lại, NOT GIVEN nếu bài không nói.',q:[
 {n:5,k:'tf',t:'In Iceland, a brother and sister can have different last names.',a:'TRUE',ev:'Her brother is called Jonsson.',why:'Anna là Jonsdottir, em trai là Jonsson. Bài không nói thẳng, nhưng hai cái tên đã cho thấy điều đó.'},
 {n:6,k:'tf',t:'Spanish women usually take their husband’s name.',a:'FALSE',ev:'Spanish women do not normally change their names when they get married',why:'Không đổi tên khi cưới, nghĩa là không lấy họ chồng. Ngược với câu hỏi.'}]},
 {h:'Câu 7–8: Điền từ',p:'Không quá HAI từ, lấy đúng từ trong bài.',q:[
 {n:7,k:'gap',t:'The phone book in Iceland lists people by their ___.',a:['first names','first name'],ev:'the phone book lists people by their first names too',why:'Lists people by their có nguyên trong bài. Hai từ sau đó là first names.'},
 {n:8,k:'gap',t:'Many parents want a name that people in different countries can ___ easily.',a:'say',ev:'a name that is easy to say in more than one language',why:'Easy to say đổi thành can say easily. Sau can cần động từ nguyên mẫu.'}]}]},
trapErr:{'Bẫy từ khóa':'Chọn theo từ giống nhau mà không đọc ý'},
pair:[
 ['completely different, the other way round','the opposite','Gặp the opposite thì biết hai bên ngược nhau.'],
 ['completes a document with personal information','fills in an English form','Fill in là điền vào chỗ trống, fill in a form là điền đơn.'],
 ['shows names in order','lists people','List vừa là danh từ, vừa là động từ.'],
 ['do not usually','do not normally','Normally và usually thay nhau được.'],
 ['become husband and wife','get married','Get là chuyển sang tình trạng mới.'],
 ['in a foreign country','abroad','Abroad không có giới từ: work abroad, không nói in abroad.'],
 ['two or more languages','more than one language','Đề rất hay đổi kiểu đếm này.'],
 ['given the same name as','named after','Theo tên ai đó.']],
dict:['Excuse me, I’m looking for a toy for my niece.','Sure. How old is she?','She’ll be two next month.','Does she like animals or music?','She loves anything that makes a noise.','Then how about this small wooden drum?','It’s lovely, but her parents might hate me.','We also have these soft blocks with letters on them.','Are they safe if she puts them in her mouth?','Yes, they’re made for children over six months.','Great. How much are they?','They’re fifteen dollars, or two boxes for twenty-five.'],
log:[['Lẫn âm /ɔː/ với /ɒ/','Mỗi ngày đọc 6 cặp: sport – spot, short – shot, ghi âm rồi nghe lại'],['Chọn tiêu đề vì có từ giống trong đoạn','Tóm tắt đoạn bằng tiếng Việt trước khi nhìn danh sách'],['Nhầm họ với tên khi điền đơn','Family name, surname, last name đều là họ. First name là tên']]};
}
