//s for home links
function mousemove(listener, visible, border){
    let visibles = document.getElementById(visible)
    let borders = document.getElementById(border)
    let listeners = document.getElementById(listener)
    listeners.addEventListener('mouseover', function(){
        visibles.style.visibility = 'visible'
        borders.style.borderBottom = 'solid cornflowerblue'
    })
    listeners.addEventListener('mouseout', function(){
        visibles.style.visibility = 'hidden'
        borders.style.borderBottom = 'initial'
    })
}
mousemove('ppractice', 'practice', 'mpractice')
mousemove('plearn', 'learn', 'mlearn')


//js for practice page
let paste = document.getElementById('paste')
let pastep = document.getElementById("pastep")
let pasten = document.getElementById("pasten")
let pasted = document.getElementById('pasted')
let mark = 0
let answered = 0
function submit(arrayname, res, nbutton, pbutton, description){
  let array = document.getElementsByName(arrayname)
  let result = ""
  for (i = 0; i < array.length; i++){
    if (array[i].checked){
      result = array[i].value
      answered++
      pasted.innerHTML = description
      if (result === res){
        paste.innerHTML = "you nailed it!." 
        paste.style.color = "green"
        mark++
      }else{
        paste.innerHTML = "oh, you are almost there. try again please!!!"
        paste.style.color = "red"

      }
    }
    if (result === "") {
      paste.innerHTML = "please choose one  first"
      paste.style.color = 'blue'
      pasted.innerHTML = ''  
    }
  }
  
  pastep.innerHTML = pbutton
  pasten.innerHTML = nbutton
  paste.style.display = 'block'
  pasten.style.display = "block"
  pastep.style.display = "block"
  pasted.style.display = 'block'
}
function submit1(name, ans, description){
  nbutton = "<button onclick='next1()'>next</button>"
  pbutton = ""
  submit(name, ans, nbutton, pbutton, description)
}
function submit2(name, ans, description){ 
nbutton = "<button onclick='next2()'>next</button><br>"
pbutton = '<button onclick="previous1()">previous</button>'
submit(name, ans, nbutton, pbutton, description)
}
function submit3(name, ans, description){
  nbutton = "<button onclick='next3()'>next</button><br>"
  pbutton = "<button onclick='previous2()'>previous</button>"
  submit(name, ans, nbutton, pbutton, description)
}
function submit4(name, ans, description){
  nbutton = "<button onclick='next4()'>next</button><br>"
  pbutton = "<button onclick='previous3()'>previous</button>"
  submit(name, ans, nbutton, pbutton, description)

}
function submit5(name, ans, description){
  nbutton = "<button onclick='result()'>result</button>"
  pbutton = "<button onclick='previous4()'>previous</button>"
  submit(name, ans, nbutton, pbutton, description)

}

function next(idnone,  idblock, i){
  document.getElementsByClassName(idnone)[0].style.display = "none"
  document.getElementsByClassName(idblock)[0].style.display = "block"
  paste.style.display = "none"
  pasten.style.display = "none"
  pastep.style.display = "none"
  pasted.style.display = 'none'

}
function previous(idblock, idnone, i){
  document.getElementsByClassName(idnone)[0].style.display = "none"
  document.getElementsByClassName(idblock)[0].style.display = "block"
  paste.style.display = "none"
  pasten.style.display = "none"
  pastep.style.display = "none"
  pasted.style.display = 'none'
}
function previous1(){
      previous('q1', 'q2') 
}
function previous2(){
  previous('q2', 'q3')
}
function previous3(){
  previous('q3', 'q4')
}
function previous4(){
  previous('q4', 'q5')
}

function next1(){
  next("q1", "q2")
}
function next2(){
  next("q2", "q3")
}
function next3(){
  next("q3", "q4")
}
function next4(){
  next("q4", "q5")
}
function result(){
  let average = (mark / answered)*100
  paste.innerHTML = "mark: " + mark + "<br>accuraccy: " + average + "%<br><button onclick='retake()'>retake quiz</buttoon>"
  pasten.innerHTML = ''
  pastep.innerHTML = ''
  pasted.innerHTML = ''
  if (mark > 2){
    paste.style.color = 'green'
  }else{
    paste.style.color = 'red'

  }
    mark = 0
    answered = 0

}
function retake(){
  previous('q1', 'q5')
}
