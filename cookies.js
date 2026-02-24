
document.cookie = "cookie1=valeur%20avec%20espace; cookie2=valeur2"

function getcookie(name){
    const cookies = document.cookie.split('; ')
    const value = cookies
        .find(e=>e.startsWith(name))
        ?.split('=')[1]
            if(value === undefined){
                return null
            }
            else{
                return decodeURIComponent(value)
            }
}

getcookie('navigation')

function setcookie(nom,mes,jours){
    const date = new Date()
    date.setDate(date.getDate() + jours)
    document.cookie = `${nom}=${encodeURIComponent(mes)}; expires=${date.toUTCString()};`
}

setcookie('navigation','vous avez visitez un site malveillant', 1)
