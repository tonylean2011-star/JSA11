let , const , var
- Sl sánh giữa 3 biến > cùng sử dụng để khai báo biến , tuy nhiên sẽ khác về phạm vi hoạt động (scope)
- VAR : là 1 biến toàn cục (global) , cùng pham vi thì biến sẽ bị ghi đè.
var x = 10
if (true){
    var x = 20;
    console.log(x); 20
}
console.log(x); 20

+ let : biến cục bộ (local) chỉ chạy dc trong block không có khả năng ghi đè

let y = 10
if (true) {
    let y = 20
    console.log(y); 20
}
console.log(y) ;10
+ const : là 1 iến cục bộ , liên quan đến mảng
- Toán tử : + - * / %


Tìm hiểu về vòng lặp for
Cú pháp :
for (init,condition,increment){
    //code
}
+ init: khởi tạo giá trị ban đầu . Chir thực hiện duy nhấn 1 lần đầu tiên
+ condition: Điều kiện để lặp lại 
+ increment: tăng / giảm ( thự hiện sau mỗi lân lặp)
/