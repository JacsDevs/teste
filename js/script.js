/*Animação header*/
window.addEventListener("scroll", function(){
    let header = document.querySelector('#header-main')
    header.classList.toggle('scroll-animation',window.scrollY > 50)
})

/*funcao noticias*/
let count = 1;
document.getElementById("radio1").checked = true;

setInterval( function(){
    nextImage();
}, 5000)

function nextImage(){
    count++;
    if(count>4){
        count = 1;
    }
    document.getElementById("radio"+count).checked = true;
}