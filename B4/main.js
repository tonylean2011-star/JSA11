let fruits = ["apple","cherry","banana"]
console.log(fruits);

//truy xuất:
console.log(fruits[1]);
let number=[1,2,3,4]
console.log(number);
console.log(number.toString);

//join
console.log(fruits.join("-"));

//shirft
console.log(fruits.shift());

//splice
console.log((fruits.splice1,2));

//push
console.log(number.push(5,6));
let number1 = number.push(5,6)
console.log(number)

//unshift
let number2 = number.unshift(-2,-1)
console.log(number);

let all = [1,"a",5,9,0]

// cập nhật mảng
all[1]= "giá trị mới"
console.log(all);

//Tím kiếm
console.log(all,indexOf(9));


//object
let person = {
    name:"A",
    age : 30,
    job:"proffesional porn hub developer"



}
console.log(person);
console.log(person.name);
person.gender="elephant";
console.log(person);
delete person.age
console.log(person);

//cap nhat
console.log(person.name = "b")

//TIM KEIM
if ("Age" in person){
    console.log("da ton tai");

    
}
else{
    console.log("ko ton tai");
    
}


let x=5;
let y="5";
let z = x ==y;
let w = x ===y;
console.log(w);
console.log(z);
