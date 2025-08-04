function carregar(){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()

    msg.innerHTML = "Agora são " + hora + " horas"
    if (hora >= 0 && hora < 12) {
        img.src = 'images/manha.png'
        document.body.style.background = "#00505B"
        document.body.style.color = "#C5F8FF"
    } else if (hora >= 12 && hora < 18){
        img.src = 'images/tarde.png'
        document.body.style.background = "#BBD7EB"
        document.body.style.color = "#00505B"
    } else {
        img.src = 'images/noite.png'
        document.body.style.background = "#533B57"
        document.body.style.color = "#f8d8fdff"
    }
}

