// Bài Cambridge làm ngay trong web. Từng cuốn ở sach/c<cuốn>.js: chỉ có số trang, đáp án, lời giải thích tự soạn và khung tô sáng, KHÔNG có chữ hay ảnh của sách.
// Trang sách và băng nghe mở từ file trên máy người học. Khóa: <cuốn>T<đề>S<section> hoặc P<passage>. q: [số câu, đáp án, nhãn, vì sao, bẫy, khung [trang,x,y,rộng,cao] phần nghìn, nhóm thứ tự nào cũng được].
const TRANG={7:177,8:173,9:165,10:178,11:145,12:136,13:140,14:95,140:44}; // số trang của từng file, để biết người học chọn đúng file. 140 là file lời thoại của Cam 14
const SACH={};
