const ADMIN_PASSWORD = "admin123";

/* ---------- ADMIN LOGIN ---------- */

function login(){

const pass=document.getElementById("adminPass").value

if(pass===ADMIN_PASSWORD){

localStorage.setItem("adminLogged","true")

document.getElementById("loginBox").style.display="none"
document.getElementById("adminPanel").style.display="block"

}else{

alert("Wrong password")

}

}

/* ---------- YOUTUBE LINK FIX ---------- */

function convertYoutube(url){

if(!url) return ""

if(url.includes("watch?v="))
return url.replace("watch?v=","embed/")

if(url.includes("youtu.be/"))
return url.replace("youtu.be/","youtube.com/embed/")

return url

}

/* ---------- ADD LECTURE ---------- */

function addLecture(){

const course=document.getElementById("courseSelect").value
const title=document.getElementById("title").value
const description=document.getElementById("description").value
const youtube=document.getElementById("youtubeLink").value
const file=document.getElementById("videoFile").files[0]

let lectures=JSON.parse(localStorage.getItem(course))||[]

if(file){

const reader=new FileReader()

reader.onload=function(e){

lectures.push({
title,
description,
type:"file",
link:e.target.result
})

localStorage.setItem(course,JSON.stringify(lectures))

alert("Lecture added")

}

reader.readAsDataURL(file)

}else if(youtube){

lectures.push({
title,
description,
type:"youtube",
link:convertYoutube(youtube)
})

localStorage.setItem(course,JSON.stringify(lectures))

alert("Lecture added")

}

}

/* ---------- DELETE LECTURE ---------- */

function deleteLecture(course,index){

let lectures=JSON.parse(localStorage.getItem(course))||[]

if(confirm("Delete this lecture?")){

lectures.splice(index,1)

localStorage.setItem(course,JSON.stringify(lectures))

location.reload()

}

}

/* ---------- COURSE PAGE ---------- */

if(window.location.pathname.includes("course.html")){

const params=new URLSearchParams(window.location.search)
const course=params.get("course")

const titles={
vector:"Vector Graphic",
raster:"Raster Graphic",
photo:"Fundamentals of Photography"
}

document.getElementById("courseTitle").innerText=titles[course]

const sidebar=document.getElementById("lectureSidebarList")
const videoPlayer=document.getElementById("videoPlayer")
const videoInfo=document.getElementById("videoInfo")
const search=document.getElementById("searchLecture")

let lectures=JSON.parse(localStorage.getItem(course))||[]

const isAdmin = localStorage.getItem("adminLogged")==="true"

function loadVideo(index){

const lecture=lectures[index]

let video=""

if(lecture.type==="youtube"){

video=`<iframe src="${lecture.link}" allowfullscreen></iframe>`

}else{

video=`<video controls src="${lecture.link}"></video>`

}

let deleteBtn=""

if(isAdmin){

deleteBtn=`<button class="deleteBtn" onclick="deleteLecture('${course}',${index})">Delete Lecture</button>`

}

videoPlayer.innerHTML=`<div class="videoWrapper">${video}</div>`

videoInfo.innerHTML=`

<h2>${lecture.title}</h2>

<p>${lecture.description}</p>

${deleteBtn}

`

}

function render(filter=""){

sidebar.innerHTML=""

lectures.forEach((lecture,i)=>{

if(

lecture.title.toLowerCase().includes(filter)||
lecture.description.toLowerCase().includes(filter)

){

const div=document.createElement("div")

div.className="sidebarLecture"

div.innerHTML=`Lecture ${i+1}: ${lecture.title}`

div.onclick=()=>loadVideo(i)

sidebar.appendChild(div)

}

})

}

render()

if(lectures.length>0) loadVideo(0)

search.addEventListener("input",()=>{

render(search.value.toLowerCase())

})

}