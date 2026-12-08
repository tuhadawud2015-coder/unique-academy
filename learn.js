//js for home links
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

//display the specific content only
let topic1 = document.getElementsByClassName('topic1')
let topic2 = document.getElementsByClassName('topic2')
let topic3 = document.getElementsByClassName('topic3')
let topic4 =  document.getElementsByClassName('topic4')
let topic1note = document.getElementsByClassName('topic1note')
let topic2note = document.getElementsByClassName('topic2note')
let topic3note = document.getElementsByClassName('topic3note')
let topic4note = document.getElementsByClassName('topic4note')
let topicnoteid = [topic1note, topic2note, topic3note, topic4note]
function topic(topic, note){
  for (let i = 0; i < topic.length; i++){
    topic[i].addEventListener("click", function(){
      note[i].style.display = 'block'
      document.getElementsByClassName('contents')[i].style.display = 'none'
      for (let j = 0; j < topicnoteid.length; j++){
        if (topicnoteid[j][i] === note[i]){
          continue
        }else {
          if (topicnoteid[j][i].style.display === 'block'){
            topicnoteid[j][i].style.display = 'none'
          }
        }
      }
    })
    topic[i].addEventListener('mouseover', function(){
      topic[i].style.boxShadow = "-10px 10px 20px rgba(5, 0, 20, 0.7)"
    })
    topic[i].addEventListener('mouseout', function(){
      topic[i].style.boxShadow = "initial"
    })
  }
}
topic(topic1, topic1note)
topic(topic2, topic2note)
topic(topic3, topic3note)
topic(topic4, topic4note)