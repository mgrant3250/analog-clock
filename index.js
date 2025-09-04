function setClock(){
    const currentDate = new Date()
    let hours = currentDate.getHours()
    hours12 = hours % 12
    let minutes = currentDate.getMinutes()
    let seconds = currentDate.getSeconds()

    rotationHours = document.documentElement.style.setProperty("--rotationhours", `${hours * 30 + minutes * 0.5}`)
    rotationMinutes = document.documentElement.style.setProperty("--rotationminutes", `${minutes * 6}`)
    rotationSeconds = document.documentElement.style.setProperty("--rotationseconds", `${seconds * 6}`)
}

setClock()

setInterval(setClock, 1000)