- Array (mảng) : là 1 cấu trúc dữ liệu cho phép người dungf lưu trữ mhieefu giá trị
name = tony
name = a
name = b
=> Name = ["Trung","a","b"]
=> Number= [1,2,3,4,5,6]
=> Empty = []
- Cấu tạo:
+ index : chỉ số của phẩn tử,bắt đầu 0 
+ Element: phần tử , bắt đầu từ 1
- Các phương thức cơ bản của array thường dùng
+ Truy xuấn mảng: dộ dài của mảng , lấy phần tử theo index
Cú pháp : console.log(<array.[index]>)
+ Chuyển aray --> String
Cú pháp : array.toString
+ join (): Ngăn cách kết quả bằng 1 dấu , kí tự bất kì
Cú pháp : array.join('')
+ Shift() : Xoá phần tử đầu mản và trả vêf phần tử đã xoá
Cú Pháp: array.shift()
+ splice(): Xoá phần tử từ vị trí con rỏ x,y là phần kết thúc
Cú pháp : array.splice(1,2)
+ push (): Thêm 1 hoặc nhiều phần tử vào cuối mản , trả  vêf độ dài mới của mảng
Cu phap : array.push(4,5)
+ unshift() Thêm vào đầu mản



- Object (đới thượng) : làm kiểu dữ liệu cơ bản dùng để lưu trữ tập hợp các cặp key-value . 
Quan trong thườn dùng để mô tả thông tin cấu trúc dữ liệ hoặc làm việc cới JSON
+ Cú pháp :
let <pussy> = {
    key1 = value1,
    key2 : value2,
    ...
}