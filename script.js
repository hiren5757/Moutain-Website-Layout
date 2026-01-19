
let form = document.getElementById("form")

let bookingData =[];

if (form) {

    form.addEventListener("submit", (e) => {

        e.preventDefault();


        let name = document.getElementById("name")
        let email = document.getElementById("email")
        let number = document.getElementById("number")
        let location = document.getElementById("select")
        let adult = document.getElementById("adult")
        let child = document.getElementById("child")
        let date = document.getElementById("date")
        let term = document.getElementById("term")


        let name_error = document.getElementById("name_error")
        let email_error = document.getElementById("email_error")
        let number_error = document.getElementById("number_error")
        let location_error = document.getElementById("location_error")
        let adult_error = document.getElementById("adult_error")
        let child_error = document.getElementById("child_error")
        let date_error = document.getElementById("date_error")

        let isValid = true

        if (name.value === "") {

            name_error.innerHTML = "Name is required !"
            isValid = !isValid
        }


        if (email.value === "") {
            email_error.innerHTML = "Email is required !"
            isValid = !isValid
        }


        if (number.value === "") {
            number_error.innerHTML = "Mobile No is required !"
            isValid = !isValid
        }


        if (number.value.length < 9) {
            number_error.innerHTML = "Mobile no is not valid !"
            isValid = !isValid

        }


        if (location.value === "") {
            location_error.innerHTML = "Select Location !"
            isValid = !isValid
        }


        if (adult.value === "") {
            adult_error.innerHTML = "Adult person count !"
            isValid = !isValid

        }


        if (child.value === "") {
            child_error.innerHTML = "Child person count !"
            isValid = !isValid

        }


        if (date.value === "") {
            date_error.innerHTML = "Date is required !"
            isValid = !isValid

        }


        name.addEventListener("input", () => {

            name_error.innerHTML = ""
        })


        email.addEventListener("input", () => {

            email_error.innerHTML = ""
        })

        number.addEventListener("input", () => {

            number_error.innerHTML = ""

        })

        location.addEventListener("input", () => {

            location_error.innerHTML = ""

        })

        adult.addEventListener("input", () => {

            adult_error.innerHTML = ""

        })

        child.addEventListener("input", () => {
            child_error.innerHTML = ""


        })

        date.addEventListener("input", () => {

            date_error.innerHTML = ""

        })

        

        if (term.checked) {

            let data={ name: name.value, email: email.value, number: number.value, location: location.value, adult: adult.value, child: child.value, date: date.value }

            if(JSON.parse(localStorage.getItem("bookingdata"))){


                bookingData=JSON.parse(localStorage.getItem("bookingdata"));
                bookingData.push(data)
            }


            localStorage.setItem("bookingdata", JSON.stringify(bookingData))

            alert("Booking Successfull...")

            form.reset();
        }

    })
}


let bookingList = document.getElementById("bookingList")


if (bookingList) {

    bookingData = JSON.parse(localStorage.getItem("bookingdata"))


    bookingData.map((elem,idx) => {

        let tr = document.createElement("tr")
        tr.innerHTML = `
        <td class="text-center p-3 text-lg">${idx+1}</td>
        <td class="text-center p-3 text-lg">${elem.name}</td>
        <td class="text-center p-3 text-lg">${elem.email}</td>
        <td class="text-center p-3 text-lg">${elem.number}</td>
        <td class="text-center p-3 text-lg">${elem.location}</td>
        <td class="text-center p-3 text-lg">${elem.adult}</td>
        <td class="text-center p-3 text-lg">${elem.child}</td>
        <td class="text-center p-3 text-lg">${elem.date}</td>
        <td class="text-center p-3 text-lg"></td>

        `
        bookingList.appendChild(tr)
    })

}

// Encapsulation

class User {

    #address;

    constructor(firstname, lastname, address) {

        this.firstname = firstname;
        this.lastname = lastname;
        this.#address = address;
    }

    setUser() {
        console.log("My name is " + this.firstname + " " + this.lastname + " and I'am from " + this.#address);
    }
}

let user1 = new User("Hiren", "Chavda", "Gir-somnath")

user1.setUser();

console.log(user1.address);


// private Method

class Privatemethod {

    eat() {
        this.#sleep()
    }

    #sleep() {
        console.log("Sleeping....");

    }
}

let method = new Privatemethod()

method.eat()


// Polymorphism

// Overriding

class Animal {

    Speak() {
        console.log("Animal can speak");
    }
}

class Dog extends Animal {

    Speak() {
        console.log("Dog barks");
    }
}

class Cat extends Animal {

    Speak() {
        console.log(("Cat meowwwwwww"));
    }
}

let cat = new Dog()
cat.Speak()

// Overloading

class First {


    isAdd(x, y) {

        console.log(x + y);

    }
}

class Second extends First {

    isAdd(a, b) {

        super.isAdd(a, b)

    }
}

let add = new Second()

add.isAdd(12, 25)


// Inheritance

class Parent {

    constructor(num) {
        this.num = num
    }

    x = 158
}

class Child extends Parent {

    setNum() {
        console.log("Num is " + this.num);

        console.log(this.x);
    }
}

let num1 = new Child(158)

num1.setNum()

// Prototype Based

let one = {

    hello: function () {
        console.log("hello");
    }
}

let two = {

    hyy: function () {
        console.log("hyyy");
    }
}

one.__proto__ = two;

one.hello()
one.hyy()


// Prototype Chaining


function Birds(name) {

    this.name = name;
}

Birds.prototype.fly = function () {

    console.log("Bird is " + this.name);

}

let bird1 = new Birds("parrot")

bird1.fly()


//  Object.setPrototypeOf() method through

let person = {

    personEat: true
}

let wildanimal = {

    wildanimalRun: false
}

Object.setPrototypeOf(person, wildanimal)

console.log(person.wildanimalRun);



class Test {

    #num = 789;

    print() {
        console.log("Number is " + this.#num);
    }

    setNumber(numm) {

        this.#num = numm
    }
}


let obj1 = new Test()

obj1.print()
obj1.setNumber(2323)
obj1.print()


function Data(name, age) {
    this.name = name;
    this.age = age;
}

Data.prototype.printData = function () {

    console.log("Name is " + this.name + "and Age is " + this.age);
}

let objj = new Data("karan", 25);

objj.printData()