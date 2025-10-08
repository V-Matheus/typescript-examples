export function forSimples(array : number[]) {
    const resultado = [] as number[]
    for(let i = 0; i < array.length; i++) {
        resultado.push(array[i] ** 2)
    }
    return resultado
}

export function forEachSimples(array : number[]) {
    const resultado = []  as number[]
    array.forEach(num => {
        resultado.push(num ** 2)
    })

    return resultado
}

export function joinSimples(array: string[]) {
    const resultado = array.join(' ')
   return resultado
}

export function sortSimples(array: string[]) {
    const resultado = array.sort()
    return resultado
}

export function sliceSimples(array: number[]) {
    const resultado = array.slice(0, 2)
    return resultado
}

export function filterSimples(array: number[]) {
    const resultado = array.filter(num => num % 2 === 0)
    return resultado
}