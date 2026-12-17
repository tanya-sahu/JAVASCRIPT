// Strings

// let myFullName = "Tanya Sahu";
// console.log(myFullName.length);

// Escape Char

// let m1 = "My name is 'Tanya Sahu'";
// let m2 = 'My name is "Tanya Sahu"';
// let m3 = "My name is \"Tanya Sahu\"";
// let m4 = 'My name is \'Tanya Sahu\'';
// let m5 = `My name is \"Tanya Sahu\" and I want to be \"Successful\"`
// console.log(m1);
// console.log(m2);
// console.log(m3);
// console.log(m4);
// console.log(m5);



// String Search Methods

// //1.indexOf(searchString , position) => first occurance o/w -1
// let myFullName = "Tanya Sahu";
// console.log(myFullName.indexOf("ay" , 3));



//2. lastIndexOf(searchString , position) same as array
// console.log(myFullName.lastIndexOf('Sa' , 9));


// let strArr = Array.from(myFullName);
// console.log(strArr);

// const strMap = strArr.map((currEle)=> currEle.toUpperCase())

// console.log(strMap);

// 3. search()
let text = "Hello JavaScript , welcom to the world best JavaScript Course";
// let result = text.search(/JAvascript/i);// regex // no start position argument
// console.log(result);


// 4. match() => returns an array of the matched values or null if no match is found
// // let result = text.match('Javascript');// if not match null o/w array
// let result = text.match(/Javascript/gi);// if not match null o/w array
// console.log( result);


//5. matchAll() => return an iterator of all matches 
// , providing detailed information about each match. Returns an empty iterator i not match if found

// here the js converts the normal text into regular expression  text.match(/JavaScript/g) also add g flag at the end


// let matched = text.matchAll('JavaScript')
// let notMatched = text.matchAll('Javascript')
// let result = text.matchAll('tanya') reference error
// console.log(matched);
// console.log(notMatched);
// console.log(result);

// for(let item of matched){
//     console.log(item[0]);
//     console.log("I am Tanya");
    
// }

// console.log("LOOP END");


// console.log(...matched);
// console.log("===================");

// console.log(...notMatched);


// // 6. includes() => returns 
// console.log(text.includes("Javac"));

// //7. startswith()
// console.log(text.startsWith("HE"));

// //8. endsWith()
// console.log(text.endsWith("se"));



// Extracting string 
// substr => deprescated

// slice() => used extracted part in new string , exclude last index


// let result = text.slice(6,15);
// console.log(result);


// // substring(start , end) // exclude last same as slice()
// console.log(text.substring(6,15));


// replace => replaces
// replaceAll()
// charAt(index) only positive index + 0
// charCodeAt()
// // diff
// console.log(text.substring(-6));
// console.log(text.slice(-6 , -3));

// console.log(text.replace("JavaScript" , ""));
/**to perform case -insentitive replacement in replace() use regex /xxx/i */
// console.log(text.replaceAll("JavaScript" , ""));
// console.log(text);
// console.log(text.replace(/java/gi , "JAVA"));
// g=> all ke liye , i => case -insenstive



// console.log(text.charAt(6));
// console.log(text.charCodeAt(6));


// ECMA2022 => at()  negative index also
// console.log(text.at(-1));


// // OTHER USEFUL METHODS
// console.log(text.toLowerCase() , text);

// // trim()
// console.log(text.split(" ").reverse());
// console.log(text.split(" ").reverse().join().length, text.length);
// let val = text.split(" ").reverse().join()
// console.log(val);



for(let char = 97 ; char< 123 ; char++){
    console.log(String.fromCharCode(char));
    
}






































