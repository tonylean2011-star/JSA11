// setItem(key,value) : thêm lên local Stoảge
localStorage.setItem('name','Trung')

// getItem(key): lấy dữ liệuh từ local storage
const name= localStorage.getItem('name')
console.log('name')

localStorage.removeItem('name')
localStorage.clear()


// example
localStorage.setItem('name','Trung')
localStorage.setItem('age','67')
localStorage.setItem('is Woman','true')
localStorage.setItem('hobbies',JSON.stringify["reading"])
localStorage.setItem('address',JSON.stringify({
    street:"Isaiah",
    City : "Jerusalem",
    Country:'Israel'

}))

localStorage.getItem('name')
localStorage.getItem('age')
localStorage.getItem('is Woman')
const hobbies = JSON.parse(localStorage.getItem("hobbies"));
const address = JSON.parse(localStorage.getItem("address"))