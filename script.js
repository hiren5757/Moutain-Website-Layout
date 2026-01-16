
let menubtn=document.getElementById("menubtn")
let menubar=document.getElementById("menubar")

let crossbtn=document.getElementById("crossbtn")



menubtn.addEventListener("click",()=>{

    menubar.classList.toggle("hidden")

})

crossbtn.addEventListener("click",()=>{

    menubar.classList.toggle("hidden")
})


let img=document.getElementById("img1")

window.addEventListener("load",()=>{

    img.classList.remove("opacity-0","translate-y-4")
})


let form=document.getElementById("form")

form.addEventListener("submit",(e)=>{

    e.preventDefault()

    let name = document.getElementById("name").value.trim()
    let email = document.getElementById("email").value.trim()
    let number = document.getElementById("number").value.trim()
    let location = document.getElementById("select").value.trim()
    let adult = document.getElementById("adult").value.trim()
    let child = document.getElementById("child").value.trim()
    let date = document.getElementById("date").value.trim()
    let term = document.getElementById("term")


    let name_error = document.getElementById("name_error")
    let email_error = document.getElementById("email_error")
    let number_error = document.getElementById("number_error")
    let location_error = document.getElementById("location_error")
    let adult_error = document.getElementById("adult_error")
    let child_error = document.getElementById("child_error")
    let date_error = document.getElementById("date_error")


    if (name === "") {

        name_error.innerHTML = "Name is required !"
        return
    }

    name_error.innerHTML = ""

    if (email === "") {
        email_error.innerHTML = "Email is required !"
        return

    }

    email_error.innerHTML = ""

    if (number === "") {
        number_error.innerHTML = "Mobile No is required !"
        return

    }

    number_error.innerHTML = ""

    if(number.length<9){
        number_error.innerHTML="Mobile No is not valid !"
        return
    }

    number_error.innerHTML=""

    if(location === ""){
        location_error.innerHTML="Need to Select !"
        return
    }

    location_error.innerHTML=""

    if(adult === ""){
        adult_error.innerHTML="Need to Select !"
        return
    }

    adult_error.innerHTML=""

    if(child === ""){
        child_error.innerHTML="Need to Select !"
        return
    }

    child_error.innerHTML=""

    if(date === ""){
        date_error.innerHTML="Need to Select !"
        return
    }

    date_error.innerHTML=""

    if(term.checked){

        form.reset();
    }
    
})


let feedback_btn=document.getElementById("submit-feedback")
let feedback_email=document.getElementById("feedback-email").value.trim();

let feedback_email_error=document.getElementById("feedback-email_error")

feedback_btn.addEventListener("submit",()=>{
    
    if(feedback_email === ""){
        feedback_email_error.innerHTML="Email is requied !"
        return
    }

    feedback_email_error.innerHTML=""
})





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


    isAdd(x,y) {

       console.log(x+y);
       
    }
}

class Second extends First{

    isAdd(a,b){
        
        super.isAdd(a,b)
        
    }
}

let add=new Second()

add.isAdd(12,25)


// Inheritance

class Parent {

    constructor(num) {
        this.num = num
    }

    x=158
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

let one={

    hello:function(){
        console.log("hello");  
    }
}

let two={

    hyy:function(){
        console.log("hyyy"); 
    }
}

one.__proto__=two;

one.hello()
one.hyy()


// Prototype Chaining


function Birds(name){

    this.name=name;
}

Birds.prototype.fly=function(){

    console.log("Bird is "+this.name);
    
}

let bird1=new Birds("parrot")

bird1.fly()


//  Object.setPrototypeOf() method through

let person={

    personEat:true
}

let wildanimal={

    wildanimalRun:false
}

Object.setPrototypeOf(person,wildanimal)

console.log(person.wildanimalRun);



class Test{

    #num=789;

    print(){
        console.log("Number is "+this.#num);
    }

    setNumber(numm){

        this.#num=numm
    }
}


let obj1=new Test()

obj1.print()
obj1.setNumber(2323)
obj1.print()


function Data(name,age){
    this.name=name;
    this.age=age;
}

Data.prototype.printData=function (){

    console.log("Name is "+this.name +"and Age is " +this.age);
}

let objj=new Data("karan",25);

objj.printData()