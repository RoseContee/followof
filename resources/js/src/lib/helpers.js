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

export const formattedDate = (time, day = true) => {
    if (!time || !Number(time)) return '-'
    time = new Date(Number(time))
    if (day) {
        const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        return `${month[time.getUTCMonth()]} ${time.getUTCDate()}, ${time.getUTCFullYear()}`
    }
    const fullMonth = [
        'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
    ]
    return `${fullMonth[time.getUTCMonth()]}, ${time.getUTCFullYear()}`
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

export const getAllDaysInMonth = time => {
    time = new Date(time)
    const month = time.getMonth(), date = new Date(time.getFullYear(), month, 1)
    let days = 1
    while (date.getMonth() === month) {
        days++
        date.setDate(date.getDate() + 1)
    }
    return days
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

export const cloneObject = obj => {
    try {
        return JSON.parse(JSON.stringify(obj))
    } catch {
    }
    return obj
}

export const checkBrowser = () => {
    let isMobile = false;
    (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) isMobile = true;})(navigator.userAgent||navigator.vendor||window.opera)
    return !isMobile && /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor)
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
