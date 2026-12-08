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
let holder = document.getElementById('pastegpa')
let score = document.getElementsByName('score')
let credit = document.getElementsByName('credit')
let point = 0
let sum = 0
function calcgpa(){
    for (let i = 0; i < score.length; i++){
        point += Number(credit[i].value)
        if (score[i].value >= 85){
            sum += credit[i].value * 4
        }
        else if (score[i].value >= 80){
            sum += credit[i].value * 3.75
        }
        else if (score[i].value >= 75){
            sum += credit[i].value * 3.5
        }
        else if (score[i].value >= 70){
            sum += credit[i].value * 3
        }
        else if (score[i].value >= 65){
            sum += credit[i].value * 2.75
        }
        else if (score[i].value >= 60){
            sum += credit[i].value * 2.5
        }
        else if (score[i].value >= 55){
            sum += credit[i].value * 2
        }
        else if (score[i].value >= 50){
            sum += credit[i].value * 1.75
        }
        else if (score[i].value >= 45){
            sum += credit[i].value * 1.5
        }
        else if (score[i].value >= 40){
            sum += credit[i].value * 1
        }
        else {
            sum += 0
        }
    }
            let gpa = Math.round((sum / point)*100)/100
            holder.innerText = 'your GPA: ' + gpa
            if (gpa >= 2.5){
                holder.style.color = 'green'
            }else{
                holder.style.color = 'red'
            }
}
document.getElementById('clickgpa').addEventListener('click', function(){
    document.getElementById('gpa').style.display = 'none'
    document.getElementById('different').style.display = 'block'
    document.getElementById('disclaim').style.display = 'none'
})
function continuegpa(){
    document.getElementById('gpa').style.display = 'block'
    document.getElementById('normalgpa').style.display = 'none'
    document.getElementById('newgpa').innerHTML = "<input type='button' onclick='difgpa()' value='calculate your gpa'>"
    document.getElementById('different').style.display = 'none'
    holder.innerHTML = ''
}
let weight = document.getElementsByName('weight')
function difgpa(){
    for (let i = 0; i < score.length; i++){
        point += Number(credit[i].value)
        if (score[i].value >= 90){
            if (weight[0].value === ''){
                sum += credit[i].value * 4
            }else{
                sum += credit[i].value*weight[0].value
            }
        }
        else if (score[i].value >= 85){
            if (weight[1].value === ''){
                sum += credit[i].value * 4
            } else {
                sum += credit[i].value * weight[1].value
            }
            
        }
        else if (score[i].value >= 80){
            if (weight[2].value === ''){
                sum += credit[i].value * 3.75
            } else {
                sum += credit[i].value * weight[2].value
            }
            
        }
        else if (score[i].value >= 75){
            if (weight[3].value === ''){
                sum += credit[i].value * 3.5
            } else {
                sum += credit[i].value * weight[3].value
            }
            
        }
        else if (score[i].value >= 70){
            if (weight[4].value === ''){
                sum += credit[i].value * 3
            } else {
                sum += credit[i].value * weight[4].value
            }
            
        }
        else if (score[i].value >= 65){
            if (weight[5].value === ''){
                sum += credit[i].value * 2.75
            } else {
                sum += credit[i].value * weight[5].value
            }
            
        }
        else if (score[i].value >= 60){
            if (weight[6].value === ''){
                sum += credit[i].value * 2.5
            } else {
                sum += credit[i].value * weight[6].value
            }
            
        }
        else if (score[i].value >= 55){
            if (weight[7].value === ''){
                sum += credit[i].value * 2
            } else {
                sum += credit[i].value * weight[7].value
            }
            
        }
        else if (score[i].value >= 50){
            if (weight[8].value === ''){
                sum += credit[i].value * 1.75
            } else {
                sum += credit[i].value * weight[8].value
            }
            
        }
        else if (score[i].value >= 45){
            if (weight[9].value === ''){
                sum += credit[i].value * 1.5
            } else {
                sum += credit[i].value * weight[9].value
            }
            
        }
        else if (score[i].value >= 40){
            if (weight[10].value === ''){
                sum += credit[i].value * 1
            } else {
                sum += credit[i].value * weight[10].value
            }
            
        }
        else {
            if (weight[10].value === ''){
                sum += 0
            } else {
                sum += credit[i].value * weight[11].value
            }
        }
        
    let gpa = Math.round((sum/point)*100)/100
    holder.innerHTML = 'your GPA: ' + gpa
}
}