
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
//js to change the backgrouund image of the main page
let unique = document.getElementById('unique')
let text = document.getElementById("text")
unique.addEventListener("mouseover", function(){
    unique.style.backgroundImage = "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQomfaPOME3x_anzvBOGN17ZuAS6gt08_4lqZFYHkYL1g&s=10')"
    text.innerHTML = "<div><h1>your journey to your dream starts here</h1></div>"
})
unique.addEventListener("click", function(){
        unique.style.backgroundImage = "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8s4TylQj0Y_oNKhFKBVnAuhXSiGXph_QC5yKzRviHjg&s=10')"
        text.innerHTML = "<h1>learn interactively</h1>"

})
unique.addEventListener("mouseleave", function(){
    unique.style.backgroundImage = "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaiLFEH9bhKkxqTfCWhHpt-gtwcj58flvITi6hbXvhmA&s=10')"
    text.innerHTML = "<dv><h1>UNIQUE ACADEMY</h1><h2>learn data science</h2></div>"

})
let galleryimg = document.querySelectorAll('#gallery img')
let touch = document.getElementsByClassName('pgallery')
let disp = document.getElementsByClassName('gallerynote')
for (let i = 0; i < touch.length; i++){
    touch[i].addEventListener('mouseover', function(){
        disp[i].style.display = 'block'
    })
    touch[i].addEventListener('mouseout', function(){
        disp[i].style.display = 'none'
    })
}
for (let i = 0; i < disp.length; i++){
    disp[i].addEventListener('click', function(){
        galleryimg[i].requestFullscreen()
    })
}
let log = document.getElementById('logpage')
let signin = document.getElementById('signin')
let accomplishments = document.getElementById('accomplishments')
let footer = document.getElementById('footer')
let gallery = document.getElementById('gallery')
let signu = document.getElementById('sign')
let username = document.getElementById('username')
let password = document.getElementById('password')
let newuser = document.getElementById('newuser')
let firstname = document.getElementById('firstname')
let lastname = document.getElementById('lastname')
let newpass = document.getElementById('newpass')
let copass = document.getElementById('copass')
let email = document.getElementById('email')
log.addEventListener('click', function(){
    signin.style.display = 'block'
    unique.style.display = 'none'
    accomplishments.style.display = 'none'
    footer.style.display = 'none'
    gallery.style.display = 'none'
})
function register(){
    signin.style.display = 'none'
    signu.style.display = 'block'
}

function signupnew(){
    if (newuser.value.trim() === '' || firstname.value.trim() === '' || lastname.value.trim() === '' || newpass.value.trim() === '' || copass.value.trim() === '' || email.value.trim() === ''){
        alert('please fill all blanks first')
    } 
    else if (newpass.value !== copass.value){
        alert('the password must be matched with the first')
    }
    else if (email.value.indexOf('@') < 2 || email.value.lastIndexOf('.') < 5){
        alert('please enter a valid email')
    }
   else{
        alert("hello " + newuser.value + '! signup succeful! welcome to unique academy')
        signu.style.display = 'none'
        location.href = 'index.html'
   }
}
function login(){
    if (username.value === '' || password.value === ''){
        alert('please fill the blanks first')
    } else {
        alert('hello ' + username.value + '! login succeful! welcome back to unique academy')
        signu.style.display = 'none'
        location.href = 'index.html'
    }
}
