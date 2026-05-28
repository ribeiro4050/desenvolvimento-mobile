import {unique} from './arrayUtils.js';
import {groupBy} from './arrayUtils.js';
import {sumBy} from './arrayUtils.js';

// a função unique transforma um array comum num Set, que por sua vez, não aceita itens repetidos, devolvendo apenas os valores unicos do array
const arr = [1, 2, 2, 3, 4, 4];
const arrayunico = unique(arr);
console.log(arrayunico);

const arr2 = [1, 2, 2, 2, 2, 2, 2, 2, 2, 2];
const arrayunico2 = unique(arr2)
console.log(arrayunico2);

// a função groupBy agrupa os arrays por um determinado tipo
const arrayAutomoveis = [{tipo: 'carro',marca: 'fiat', modelo:'toro', },{tipo: 'moto',marca: 'yamaha', modelo: 'lambreta'}];
const arrayAgrupado = groupBy(arrayAutomoveis, 'tipo');
console.log(arrayAgrupado);

// const arrayLetras
const arrayFrutas = [{fruta: 'abacate', 
                      arvore: 'abacateiro',
                      letra:'A'},

                      {fruta: 'abacaxi',
                        arvore: 'abacaxizeiro',
                        letra: 'A'
                      },

                     {fruta: 'banana',
                        arvore: 'bananeira',
                        letra: 'B'
                     },
                    
                     {fruta: 'caju',
                        arvore: 'cajueiro',
                        letra: 'C'
                     },

                     {fruta: 'coco',
                        arvore: 'coqueiro',
                        letra: 'C'
                     }
                    ]
const frutasAgrupadas = groupBy(arrayFrutas, 'letra');
console.log(frutasAgrupadas);

// a função sumBy soma os valores de uma determinada chave de um array
const arrayNumeros = [{valor: 20}, {valor: 20}, {valor: 20}, {valor: 7}];
const soma = sumBy(arrayNumeros, 'valor');
let conta = arrayNumeros.map(item => item.valor).join(' + ');
console.log(conta + ' = ' + soma);

const arrayProdutos = [{nome: 'hamburguer', preco: 19.50},
                      {nome: 'batata frita', preco: 10.50}];
const precoFinal = sumBy(arrayProdutos, 'preco');
let notaFiscal = arrayProdutos.map(item => item.nome).join(' + ')
console.log(notaFiscal + ' = R$' + precoFinal);