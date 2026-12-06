const images = document.querySelectorAll(".anim img");
let decalage = 0;
setInterval(function(){
    decalage = (decalage + 1) % images.length;
    images.forEach(function(image, i){
        const place = ( i - decalage + images.length) % images.length;
        image.className = "anim" + place;
    });
}, 3000);