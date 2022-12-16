import {
    formattedDate, formattedDateTime, getDateFromTimestamp,
    formattedNumber, currencyFormat
} from './helpers'
import { trimEnd } from 'lodash'

export const defaultColDef = {
    sortable: true,
    resizable: true,
    suppressMenu: true,
    floatingFilter: true,
}

export const valueFormatter = {
    numberFormat(params) {
        return formattedNumber(params.value)
    },
    dateFormat(params) {
        return formattedDate(params.value)
    },
    dateTimeFormat(params) {
        return formattedDateTime(params.value)
    },
    currencyFormat(params) {
        return currencyFormat(params.value)
    },
}

export const comparator = {
    dateComparator(value1, value2) {
        return getDateFromTimestamp(value1) - getDateFromTimestamp(value2)
    },
    durationComparator(a, b) {
        const aVal = a.split(' '), bVal = b.split(' ')
        const aUnit = trimEnd(aVal[1], 's'), bUnit = trimEnd(bVal[1], 's')
        if (aUnit !== bUnit) {
            if (aUnit === 'day') return -1
            else if (aUnit === 'month') {
                if (bUnit === 'day') return 1
                return -1
            } else if (aUnit === 'year') {
                if (['day', 'month'].includes(bUnit)) return 1
                return -1
            }
            return 1
        }
        return parseInt(aVal[0]) - parseInt(bVal[0])
    }
}

export const filterParams = {
    textMatcher({filterOption, value, filterText, data}) {
        const filter = filterText.toLowerCase()
        const name = value.toString().toLowerCase(), username = data.username.toString().toLowerCase(),
            displayName = (data.displayName || '').toString().toLowerCase()
        switch (filterOption) {
            case 'contains':
                return name.indexOf(filter) >= 0 || username.indexOf(filter) >= 0 || displayName.indexOf(filter) >= 0
            case 'notContains':
                return name.indexOf(filter) === -1 || username.indexOf(filter) === -1 || displayName.indexOf(filter) === -1
            case 'equals':
                return name === filter || username === filter || displayName === filter
            case 'notEqual':
                return name !== filter || username !== filter || displayName !== filter
            case 'startsWith':
                return name.indexOf(filter) === 0 || username.indexOf(filter) === 0 || displayName.indexOf(filter) === 0
            case 'endsWith':
                let index = name.lastIndexOf(filter), uIndex = username.lastIndexOf(filter), dIndex = displayName.lastIndexOf(filter)
                return (index >= 0 && index === (name.length - filter.length))
                    || (uIndex >= 0 && uIndex === (username.length - filter.length))
                    || (dIndex >= 0 && dIndex === (displayName.length - filter.length))
            default:
                // should never happen
                console.warn('invalid filter type ' + filterOption)
                return false
        }
    },
}
