import { public_path } from '../../config'

export const asset = url => {
    let link = public_path && public_path !== '/' && public_path || ''
    return link + url
}

export const getDateFromTimestamp = time =>  new Date((time = new Date(Number(time))).getFullYear(), time.getMonth(), time.getDate(), 0, 0, 0, 0).getTime()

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

export const getUTCDate = (time, only_date = false) => {
    if (!time || !Number(time)) return '-'
    time = new Date(Number(time))
    const week = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    let date = time.getUTCDate() + ''
    switch (date.slice(-1)) {
        case 1: date += 'st'; break
        case 2: date += 'nd'; break
        case 3: date += 'rd'; break
        default: date += 'th'
    }
    date = `${week[time.getUTCDay()]}, ${date} ${month[time.getUTCMonth()]}`
    if (only_date) return date
    let hour = time.getUTCHours(), l
    if (hour < 12) {
        hour++, l = 'AM'
    } else {
        hour -= 11, l = 'PM'
    }
    hour = ('0' + hour).slice(-2)
    let minute = ('0' + time.getUTCMinutes()).slice(-2)
    return `${date}, ${hour}:${minute}${l}`
}

export const currencyFormat = (number, precision = 2) => {
    if (!Number(number)) return number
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

export const cloneObject = obj => {
    try {
        return JSON.parse(JSON.stringify(obj))
    } catch {
    }
    return obj
}
