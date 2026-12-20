// Welcome to Node.js v26.14.0.
// Type ".help" for more information.
let firstname = "Shmruti"
undefined
> console.log(firstname.length)
7
undefined
> (firstname[3])
'r'
> firstname at(4)
firstname at(4)
          ^^

Uncaught SyntaxError: Unexpected identifier 'at'
> firstnameat(4)
Uncaught ReferenceError: firstnameat is not defined
> firstname.at(4)
'u'
> firstname.at(-1)
'i'
> (firstname[-2])
undefined
> toUpperCase
Uncaught ReferenceError: toUpperCase is not defined
> .toUpperCase()
Invalid REPL keyword
> firstname.toUpperCase()
'SHMRUTI'
> firstname.toLowerCase()
'shmruti'
let city = "__Mumbai__"
undefined
> console.log(city)
__Mumbai__
undefined
> city.trim()
'__Mumbai__'
let subject ="Javascript"
undefined
> subject.slice(3,6)
'asc'
> subject.slice(2,-6)
'va'
> subject.slice(-6)
'script'
> subject.slice(-1,-6)
> subject.endsWith("script")
true
> subject.endsWith("scrit")
false
> subject.startsWith("scrit")
false
> subject.startsWith("Java")
true
subject.replace("Java","Type")
'Typescript'
subject = subject.replace("Java","Type")
'Typescript'
> let cities = ["mumbai", "nagpur", "pune", "nashik", 8]
undefined
> console.log(cities)
[ 'mumbai', 'nagpur', 'pune', 'nashik', 8 ]
undefined
> console.logcities[1]
Uncaught TypeError: Cannot read properties of undefined (reading '1')
> console.log cities[1]
console.log cities[1]
            ^^^^^^

Uncaught SyntaxError: Unexpected identifier 'cities'
> console.log(cities[1])
nagpur
undefined
> cities.length
5
> cities,length[-1]
Uncaught ReferenceError: length is not defined
> cities.length[-1]
undefined
> cities.[cities.length-1]
cities.[cities.length-1]
       ^

Uncaught SyntaxError: Unexpected token '['
> cities.[cities.length[-1]]
cities.[cities.length[-1]]
       ^

Uncaught SyntaxError: Unexpected token '['
> cities[cities.length[-1]]
undefined
> cities[cities.length-1]
8
> cities[cities.length-2]
'nashik'
 cities[1] = "nashik"
 > cities[cities.length-2]
'nashik'
> cities[1] = "nashik"
'nashik'
> console.log(cities)
[ 'mumbai', 'nashik', 'pune', 'nashik', 8 ]
undefined
>> cities.push("Delhi")
6
> console.log(cities)
[ 'mumbai', 'nashik', 'pune', 'nashik', 8, 'Delhi' ]
undefined
> cities.pop()
'Delhi'
> cities.indexOf("nashik")
1
> cities.indexOf("Nashik")
-1
> let fruits = ["apple", "mango"]
undefined
> cities.concat(fruits)
[
  'mumbai', 'nashik',
  'pune',   'nashik',
  8,        'apple',
  'mango'
]
> let name = "Shmruti"
undefined
> function greet(){
|  console.log("hello" + " " + name)
| }
undefined
> greet()
hello Shmruti
undefined