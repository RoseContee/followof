export const sleep = delay => new Promise(resolve => setTimeout(() => resolve(), delay))

export const getDateFromTimestamp = time =>  new Date((time = new Date(Number(time))).getFullYear(), time.getMonth(), time.getDate(), 0, 0, 0, 0).getTime()

export const isToday = time => getDateFromTimestamp(time) === getDateFromTimestamp(new Date().getTime())

export const diffMilliseconds = (from, to) => {
    if (!to) to = new Date().getTime()
    return new Date(Number(to)).getTime() - new Date(Number(from)).getTime()
}

export const millisecondsUntilTomorrow = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    return diffMilliseconds(new Date().getTime(), tomorrow.getTime())
}

export const formattedNumber = number => {
    if (!Number(number)) return number
    if (number < 1e4) {
        return new Intl.NumberFormat().format(number)
    } else if (number < 1e6) {
        number = Math.round(number / 1e2) / 10
        return new Intl.NumberFormat().format(number) + 'K'
    } else if (number < 1e9) {
        number = Math.round(number / 1e5) / 10
        return new Intl.NumberFormat().format(number) + 'M'
    }
    return '1000M+'
}

export const formattedDateTime = time => {
    if (!time || !(time = Number(time))) return ''
    time = new Date(time)
    const week = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    let date = time.getUTCDate() + ''
    switch (date.slice(-1)) {
        case 1: date += 'st'; break
        case 2: date += 'nd'; break
        case 3: date += 'rd'; break
        default: date += 'th'
    }
    let hour = time.getUTCHours(), l
    if (hour < 12) {
        hour++, l = 'AM'
    } else {
        hour -= 11, l = 'PM'
    }
    hour = ('0' + hour).slice(-2)
    let minute = ('0' + time.getUTCMinutes()).slice(-2)
    return `${week[time.getUTCDay()]}, ${date} ${month[time.getUTCMonth()]}, ${hour}:${minute}${l}`
}

export const random = (min, max) => Math.floor(Math.random() * (max - min + 1) + min)

export const cloneObject = obj => {
    try {
        return JSON.parse(JSON.stringify(obj))
    } catch {
    }
    return obj
}

export const estimatedTime = estimated => {
    if (isNaN(Number(estimated))) return estimated
    estimated = Math.ceil(estimated / 1000)
    let day, hour, minute, second, text
    second = estimated % 60
    text = `${second}s`
    if (estimated = Math.floor(estimated / 60)) {
        minute = estimated % 60
        text = `${minute}m ${text}`
        if (estimated = Math.floor(estimated / 60)) {
            hour = estimated % 60
            text = `${hour}h ${text}`
            if (day = Math.floor(estimated / 24)) {
                text = `${day}d ${text}`
            }
        }
    }
    return text
}

export const currencyFormat = (number, precision = 2) => {
    if (isNaN(Number(number))) return number
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    })
    number = formatter.format(number)
    if (!precision) {
        const temp = number.split('.')
        if (Number(temp[1]) === 0) number = temp[0]
    }
    return number
}


export const waitElementFor = async selector => {
    let elem
    while (!(elem = document.querySelector(selector))) await sleep(100)
    return elem
}

export const changeElementInnerHTML = (selector, html) => {
    let elem = document.querySelector(selector)
    if (!elem) return
    elem.innerHTML = html
}

export const changeElementsInnerHTML = (selectors, html) => {
    if (Array.isArray(selectors)) {
        selectors.map(selector => changeElementInnerHTML(selector, html))
    } else {
        changeElementInnerHTML(selectors, html)
    }
}

export const addElementClass = (selector, classes) => {
    let elem = document.querySelector(selector)
    if (!elem) return
    classes.split(' ').map(el => elem.classList.add(el))
}

export const addElementsClass = (selectors, classes) => {
    if (Array.isArray(selectors)) {
        selectors.map(selector => addElementClass(selector, classes))
    } else {
        addElementClass(selectors, classes)
    }
}

export const removeElementClass = (selector, classes) => {
    let elem = document.querySelector(selector)
    if (!elem) return
    classes.split(' ').map(el => elem.classList.remove(el))
}

export const removeElementsClass = (selectors, classes) => {
    if (Array.isArray(selectors)) {
        selectors.map(selector => removeElementClass(selector, classes))
    } else {
        removeElementClass(selectors, classes)
    }
}

export const pad = (num, width, ch, right) => {
    let str = num.toString()
    width = width || 2
    ch = ch || '0'
    while (str.length < width) {
        str = (right ? '' : ch) + str + (right ? ch : '')
    }
    return str
}

export const countdown = time => {
    let str
    const sec = time % 60
    time = Math.floor(time / 60)
    str = `${pad(sec)}s`
    if (!time) return str
    const min = time % 60
    time = Math.floor(time / 60)
    str = `${pad(min)}m ${str}`
    if (!time) return str
    const hour = time % 24
    const day = Math.floor(time / 24)
    str = `${hour}h ${str}`
    if (!time) return str
    return `${day}d ${str}`
}
