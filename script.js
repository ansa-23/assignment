//Q no 1
// let name = prompt("Enter your first name").toUpperCase();
// let name1 = prompt("Enter your last name").toUpperCase();
// let fullName = name + " " +name1
// alert("Hello! " + fullName);

//Q no 2

// let mobile = prompt("enter your favourite mobile model");
// let lenght = mobile.length;

// document.write("Your favourite phone is "+mobile+ "<br>");
// document.write("the  length of your prompt is "+lenght);

//Q no 3
// let country = "Pakistan";
// let country1 = country.indexOf("n");
// document.write(country + "<br>")
// document.write("index of n is " + country1);


//Q no 4
// let name = "Hello World";

// let name2 = name.lastIndexOf("l");
// console.log(name);
// console.log(name2);

//Q no 5
// let countryName = "Pakistan";
// let final = countryName.charAt("3")
// console.log(countryName);
// console.log(final);

//Q no 6
// var city1 = "Hyderabad";
// var city2 = city1.replace("Hyder","Islam")
// console.log(city1);
// console.log(city2);

//Q no 7
// let msg = "Ali and Sami are best friends. They play cricket and football together."
// let finalMsg = msg.replace(/and/g , "&")
// console.log(msg);
// console.log(finalMsg);

//Q no 8
// let num1 = "472"
// let num2 = Number(num1);
// document.write("value " + num1 + " is " + typeof num1 + "<br>");
// document.write("value " + num2 + " is " +typeof num2 );

//Q no 9
// let input = prompt("Enter your favourite nut").toUpperCase();
// alert("Yummmyyy " + input);

//Q no 10
// let num = 34.99
// let num2 = num.toString();
// console.log(num2)
// let num3 = num2.split(".").join("");
// console.log(num3);

//Q no 11
// let name = prompt("Enter your name");
// let arr =[".",",","!","@"];
// if(
//    name.includes(arr[0])||
//    name.includes(arr[1])||
//    name.includes(arr[2])||
//    name.includes(arr[3])
// ){
//     alert("Invalid user name!")
// }else{
//     alert("Welcome! " + name)
// }

//Q no 12
// let array = ["cake","pastery","apple pie","cookie","chips"]
// let inp =prompt("Enter your favourite refreshment").toLowerCase();
// if(array.includes(inp)){
//     alert("This " + inp + " is available in our bakery at index of " + array.indexOf(inp) )
// }else{
//     alert("Sorry! item is not available in our bakery")
// }

//Q no 13
// let password = prompt("Enter your password");

// if (
//     password.length >= 6 &&           
//     password.match(/[A-Za-z]/) &&       
//     password.match(/[0-9]/) &&           
//     password.match(/^[0-9]/)             
// ){
//     alert("Password accepted");
// } else {
//     alert("Invalid password! \n Password must be at least 6 characters long");
// }

//Q no 14
// let uni = "University of Karachi";
// let array = uni.split("");
// console.log(array);

//Q no 15
// let input = prompt("Enter your city");
// let city =input.charAt(input.length -1);
// console.log("Last character is "+city)

//Q no 16
// let occur = "The quick brown fox jumps over the lazy dog".toLowerCase();
// let words = "the"
// let final = occur.match(/the/g).length;
// console.log(occur);
// console.log("occurences " + words+ " " + final);

