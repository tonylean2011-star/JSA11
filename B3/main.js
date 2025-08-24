// toán tử
let x = 7
let y =3
console.log(x+y);
console.log(x-y);
console.log(x*y);
console.log(x/y);
console.log(x%y);
// Toán tử so sánh let b = 15 
let a = 10
let b = 15
console.log (a>b);
console.log (a!=b)
// Toán tử logic: and(&&) or(||) khác (!)
let a1 = true;
let b1 = false;
console.log(a1 && b1);
console.log(a1 || b1);
console.log(!a1);
console.log(!b1);
// câu điều kiện : 
// cú pjas : if (điều kiện đúng) {} else {} 1 điều kiện
// if ( điều kiện đúng) {}else if (điều kiện đúng 2) {} else{}
let nhietdo = 30
if (nhietdo > 25){
    console.log("Nong");
}
else{
    console.log("lanh");
}

let DTB = 8.5
if(DTB >= 8.0){
    console.log("Gioi");

    
}
else if (DTB >= 6.5){
    console.log("kha");
    
}
// bt :
// 1 kiểm tra xem 1 só có phải số dưuong không 
//2. kiểm tra xen 1 số xen n là số âm hay dưuong
// 3. kiểm tra 1 số phải là số chẵn và lớn hươn 10 không

// Bài 1: Kiểm tra số dương
let so1 = 5;
if (so1 > 0) {
  console.log("Số dương");
} else {
  console.log("Không phải số dương");
}

// Bài 2: Kiểm tra số âm hay dương
let n = -3;
if (n > 0) {
  console.log("So duong");
} else if (n < 0) {
  console.log("So âm");
} else {
  console.log("So 0");
}

// Bài 3: Kiểm tra số chẵn và lớn hơn 10
let so2 = 12;
if (so2 % 2 === 0 && so2 > 10) {
  console.log("La ss chan va lon hon 10");
} else {
  console.log("Khong thoa đieu kien");
}
// Ví dụ : in ra màn hinhf từ số 1 đến số 50
for (let i = 1; i <= 50; i++){
    console.log(i);
    
}
// Ví dụ 2 : in ra bang cư chuong 5
for(let i = 1 ; i <= 10; i++){
    console.log("5 x" + i + "=" + (5*i));
    
}
//VD3
for (let i = 2; i<= 20; i+=2){
    console.log(i);
    
}