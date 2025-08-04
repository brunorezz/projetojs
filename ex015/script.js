function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    if(fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente.')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if (fsex[0].checked) {
            genero = 'Homem'
            if (idade >= 0 && idade < 10) {
                img.setAttribute('src', 'images/bbh.png')
            } else if (idade < 21) {
                img.setAttribute('src', 'images/jovemh.png')
            } else if (idade < 60) {
                img.setAttribute('src', 'images/homem.png')
            } else {
                img.setAttribute('src', 'images/idoso.png')
            }
        } else if (fsex[1].checked) {
            genero = 'Mulher'
            if (idade >= 0 && idade < 10) {
                img.setAttribute('src', 'images/bbm.png')
            } else if (idade < 21) {
                img.setAttribute('src', 'images/jovemm.png')
            } else if (idade < 60) {
                img.setAttribute('src', 'images/mulher.png')
            } else {
                img.setAttribute('src', 'images/idosa.png')
            }
        }
        res.innerHTML = "Detectamos " + genero + " com idade: " + idade
        res.appendChild(img)
    }
}