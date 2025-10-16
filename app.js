// let age=65
// let gender="female"
// if (age>=60)
// {
//     if(gender==="female")
//     {
//         console.log("you can go this side")

//     }
//     else{
//         console.log("you are male go that side")
//     }
// }


//array
let studentarr=["john","alice","xyz"]
let studentIdarr=[1,2,3]
let randomarr=["john",20,true]
studentarr.pop()
console.log(studentarr)
//pop ka kam last wala ko remove krna is me xyz remove ho ga
studentarr.shift()
console.log(studentarr)
//shift ka kam first  wala ko remove krna is me john remove ho ga

let student=[1,2,"john",4]
student.push(0)
console.log(student)
// //push ka kam ha last me add krna koi number
student.unshift(10)
console.log(student)
//unshift last me add krata ha
console.log(student[2])
// student 2 se index bta raha ha ka index 0 1 2 3 4..se ha jese abhi 2 ha to 2 position pr john ha to jhonn a gya


// agr hm ye chahte ha ka john ka bad ek sana name ae tO hm splice ka use kra ga pehla hm index likha ga ka kn sa number pr likhna ha or phir ye number jo delet krna ha 
let student1=["john","alice","xyz"]
student1.splice(1,0,"sana")
console.log(student1)
student1.splice(3,0,"abc")
console.log(student1)

let arr=[2,4,6,8,10,12,14,16,18,20]
for(let index=0;index<11;index++)

{
    console.log(arr[index])
}
























