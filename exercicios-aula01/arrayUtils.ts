// <T> é um generics, se ele receber um array do tipo number, o T vira number, se for do tipo string, o T vira string.
export interface ManipulaArrays{
    <T>(arr: T[]): T[];
}

export const unique: ManipulaArrays = arr =>{
    return [...new Set(arr)];
}

//keyof T diz ao TypeScript que o segundo parâmetro obrigatoriamente precisa ser o nome de uma chave que exista dentro do objeto T 
// reduce ali vai devolver um novo objeto gigante. O Record serve para tipar objetos mapeados. Ele diz: "O retorno vai ser um objeto onde as chaves serão textos/números (os valores pelos quais você agrupou) e o valor de cada chave será um array de T
export interface GroupFunctions{
    <T>(arr: T[], key: keyof T): Record<string | number | symbol, T[]>;
}


export const groupBy: GroupFunctions = (arr, key) => {
    return arr.reduce((acc, obj) => {
        const groupKey = obj[key] as unknown as string | number | symbol;
        
        (acc[groupKey] = acc[groupKey] || []).push(obj);
        return acc;
    }, {} as Record<string | number | symbol, any>);
}

export interface SumFunctions{
    <T>(arr: T[], key: keyof T):number;
}

export const sumBy: SumFunctions = (arr, key) => {
  return arr.reduce((total, obj) => {
    // Usamos o "as number" no final para acalmar o compilador do TS
    const valorItem = (obj[key] ?? 0) as number;
    
    return total + valorItem;
  }, 0);
};