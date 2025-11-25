document.write("hello world")
console.log("this is a statement")
console.warn("warning")
console.error("error")
//variable declaration
/*
these
are
commented
*/
//let cons var
let name1 = "sana"
console.log(name1)

let salary = 80000
console.log(salary)
console.log(typeof(salary))
salary=90000
console.log(salary)

const pi = 3.14
console.log(pi)

//cannot reassign a const value
//pi=3.1418
//console.log(pi)

var isValid= false
console.log(isValid)
isValid= true
console.log(isValid)

let myAge
console.log(myAge) //undefined datatype bcoz age is not assigned

console.log(100+200)
console.log(100-200)
console.log(100*200)
console.log(100/200)
console.log(10%5)  //modulus operator
console.log(5**2)  //exponent

let a = 10
let b = 20
let c = a+b
console.log(`sum of ${a} and ${b} is ${c}`)    // `` used to find sum

c = a++
console.log(c)

let d =++a
console.log(d)   //10+1=1(2 times so d=12)

let x = 5
 x = x+5   // x = x+5 
x+=5
console.log(x)

let y = 10
y= y-10
y-=10
console.log(y)

//logical oprations
    //OR       ||
   // AND     &&
  // NOT      !
let flag1=true
let flag2=false
//comparison operator
console.log(flag1==flag2)   //value comparison
console.log(flag1==flag2)   //value and type comparison
console.log((flag1 != flag2)  || (2<3))
console.log((flag1 != flag2)  && (2<3))

//conditional statement
if(5>3){
    console.log("5 is greater than 3")
}
else if(5==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is equal to 3")
}

let time = new date().gethours()
console.log(time)

if (time<12){
    console.log("good morning")
}
else if (time<=18){
    console.log("good evening")
}
else{
    console.log("good night")
}


//Loops
let sum=0
for(let i=0;i<=10;i++){
    sum+=i    
}
console.log(sum)

//product
for(let i=1;i<=10;i++){     // i=1 bcoz i=0 always gives 0 in all values in multipl
    product*=i
}
console.log(product)

//refernce types
//objects
let student ={
    name:"sana",
    age:20,
    hobby:"music"
}
console.log(student)
console.log(student.name)     //. represent only give single ans
console.log(student.age)

const employee={
    name:"sana",
    salary:"80000",
    job: "web developer"
}
console.log(employee)
console.log(employee.job)
console.log(employee.salary)



