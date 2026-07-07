// ==========================================
// SISTEMA DISTRIBUIDORA DE GÁS
// SCRIPT.JS COMPLETO
// ==========================================


// ===============================
// BANCO LOCAL
// ===============================

let fechamento =
JSON.parse(localStorage.getItem("fechamentoGas")) || [];




// ===============================
// CONFIGURAÇÕES
// ===============================

const TABELAS = {

    76:76,
    78:78,
    80:80

};


const MAX_COMPLEMENTO = 120;
const MIN_COMPLEMENTO = 40;





// ===============================
// CALCULADORA DE CARGA
// ===============================

function calcularCarga(){


    let valor =
    Number(
        document.getElementById("valorCarga").value
    );


    let tabela =
    Number(
        document.getElementById("tabela").value
    );


    if(!valor){

        alert("Digite o valor da carga");
        return;

    }



    let preco =
    TABELAS[tabela];



    let resultado =
    encontrarMelhorCarga(
        valor,
        preco
    );



    mostrarResultadoCarga(
        valor,
        tabela,
        preco,
        resultado
    );



}








// ===============================
// BUSCA DA MELHOR CARGA
// ===============================


function encontrarMelhorCarga(valor,preco){


    let melhor=null;



    let maxP13 =
    Math.floor(valor/preco);



    for(
        let qtd=maxP13;
        qtd>=0;
        qtd--
    ){


        let valorP13 =
        qtd * preco;



        let sobra =
        valor - valorP13;



        let complemento =
        calcularComplementos(
            sobra
        );



        if(!complemento)
        continue;




        let total =
        valorP13 +
        complemento.total;



        let diferenca =
        Math.abs(
            valor-total
        );



        let media =
        complemento.lista.length
        ?
        complemento.total /
        complemento.lista.length
        :
        0;



        let candidato={


            quantidadeP13:qtd,

            valorP13,

            complemento:

            complemento.lista,

            total,

            diferenca,

            media


        };





        if(
            melhor===null
        ){

            melhor=candidato;

        }

        else{


            let melhorProximo =
            Math.abs(
                MAX_COMPLEMENTO -
                melhor.media
            );


            let atualProximo =
            Math.abs(
                MAX_COMPLEMENTO -
                candidato.media
            );



            if(

                atualProximo <
                melhorProximo

                ||

                (
                atualProximo === melhorProximo
                &&
                candidato.complemento.length <
                melhor.complemento.length
                )

            ){


                melhor=candidato;


            }


        }



    }



    return melhor;



}








// ===============================
// CALCULA COMPLEMENTOS
// ===============================


function calcularComplementos(valor){


    if(valor===0){

        return {

            lista:[],

            total:0

        };

    }



    let melhor=null;



    for(
        let qtd=1;
        qtd<=10;
        qtd++
    ){



        let valorCada =
        valor/qtd;



        if(
            valorCada > MAX_COMPLEMENTO
        )
        continue;



        if(
            valorCada < MIN_COMPLEMENTO
        )
        continue;




        let lista=[];



        for(
            let i=0;
            i<qtd;
            i++
        ){

            lista.push(valorCada);

        }




        let media =
        valorCada;



        let candidato={


            lista,

            total:valor,


            media


        };




        if(

            melhor===null

            ||

            Math.abs(
                MAX_COMPLEMENTO-media
            )
            <
            Math.abs(
                MAX_COMPLEMENTO-melhor.media
            )


        ){


            melhor=candidato;


        }



    }



    return melhor;


}




// ===============================
// COMPLEMENTO CORRIGIDO
// ===============================

function montarComplemento(valor){

    if(valor === 0){

        return {
            lista:[],
            total:0
        };

    }


    const MINIMO_COMPLEMENTO = 40;
    const MAXIMO_COMPLEMENTO = 120;


    let melhor = null;


    // tenta de 1 até 10 complementos
    for(let quantidade = 1; quantidade <= 10; quantidade++){


        let valorCada = valor / quantidade;


        // não pode passar de 120
        if(valorCada > MAXIMO_COMPLEMENTO)
            continue;


        // não aceita valores muito pequenos
        if(valorCada < MINIMO_COMPLEMENTO)
            continue;



        let lista=[];


        for(let i=0;i<quantidade;i++){

            lista.push(valorCada);

        }



        let total =
        lista.reduce(
            (a,b)=>a+b,
            0
        );



        let candidato={

            lista,

            total,

            quantidade,

            proximidade:
            Math.abs(MAXIMO_COMPLEMENTO - valorCada)

        };



        if(
            melhor === null ||

            candidato.quantidade < melhor.quantidade ||

            (
             candidato.quantidade === melhor.quantidade &&
             candidato.proximidade < melhor.proximidade
            )

        ){

            melhor = candidato;

        }


    }



    return melhor;

}








// ===============================
// MOSTRAR RESULTADO
// ===============================


function mostrarResultado(valor,tabela,preco,r){



let texto="";



texto += `

<b>Valor informado:</b>

R$ ${dinheiro(valor)}

<br><br>


<b>Tabela:</b>

${tabela}


<br>

P13 = R$ ${dinheiro(preco)}

<br><br>



<b>P13:</b>

<br>

${r.p13}

×

R$ ${dinheiro(preco)}

=

R$ ${dinheiro(r.valorP13)}

<br><br>

`;





if(r.complemento.length){


texto += "<b>Complementos:</b><br><br>";



r.complemento.forEach((v,i)=>{


texto += `

Complemento ${i+1}:

1 × R$ ${dinheiro(v)}

<br>

`;



});


}



texto += `

<br>

<b>Total:</b>

R$ ${dinheiro(r.total)}

<br><br>


<b>Diferença:</b>

R$ ${dinheiro(r.diferenca)}

<br><br>


<b>Quantidade P13:</b>

${r.p13}

`;




document.getElementById(
"resultadoCarga"
).innerHTML=texto;



}






function dinheiro(v){

return Number(v)
.toLocaleString(
"pt-BR",
{
minimumFractionDigits:2,
maximumFractionDigits:2
}
);

}
// ===============================
// MOSTRAR RESULTADO DA CARGA
// ===============================


function mostrarResultadoCarga(
valor,
tabela,
preco,
resultado
){



if(!resultado){


document.getElementById(
"resultadoCarga"
).innerHTML =
`
<b>Não foi encontrada uma combinação válida.</b>
`;

return;

}




let html = `


<b>Valor informado:</b>

R$ ${dinheiro(valor)}


<br><br>


<b>Tabela utilizada:</b>

${tabela}


<br>

P13 = R$ ${dinheiro(preco)}


<br><br>


<b>Conta da carga:</b>


<br><br>


P13:

<br>

${resultado.quantidadeP13}

×

R$ ${dinheiro(preco)}

=

R$ ${dinheiro(resultado.valorP13)}



<br><br>



`;





if(resultado.complemento.length > 0){


html += `<b>Complementos:</b><br><br>`;


resultado.complemento.forEach(
(valor,index)=>{


html += `

Complemento ${index+1}:

1 × R$ ${dinheiro(valor)}

<br>

`;


});


}




html += `


<br>


<b>Total:</b>

R$ ${dinheiro(resultado.total)}


<br><br>


<b>Diferença:</b>

R$ ${dinheiro(resultado.diferenca)}


<br><br>


<b>Quantidade P13:</b>

${resultado.quantidadeP13}


<br>


<b>Quantidade complementos:</b>

${resultado.complemento.length}



`;



document.getElementById(
"resultadoCarga"
).innerHTML =
html;



}








// ===============================
// FORMATA DINHEIRO
// ===============================


function dinheiro(valor){

return Number(valor)
.toLocaleString(
"pt-BR",
{
minimumFractionDigits:2,
maximumFractionDigits:2
}
);


}








// ===============================
// FECHAMENTO DIÁRIO
// ===============================


function adicionarFechamento(){



let produto =
document.getElementById("tipoGas").value;



let status =
document.getElementById("statusGas").value;



let quantidade =
Number(
document.getElementById("quantidadeGas").value
);



if(!quantidade){

alert("Informe a quantidade");

return;

}



let item={


id:Date.now(),


data:
new Date()
.toLocaleDateString(),


produto,


status,


quantidade



};




fechamento.push(item);



salvar();



mostrarTabela();



dashboard();



}







function salvar(){


localStorage.setItem(

"fechamentoGas",

JSON.stringify(fechamento)

);


}







// ===============================
// MOSTRAR TABELA
// ===============================


function mostrarTabela(){


let tabela =
document.getElementById(
"tabelaFechamento"
);



if(!tabela)
return;



tabela.innerHTML="";



fechamento.forEach(item=>{


tabela.innerHTML += `


<tr>


<td>
${item.data}
</td>


<td>
${item.produto}
</td>


<td>
${item.status}
</td>


<td>
${item.quantidade}
</td>



<td>


<button onclick="editar(${item.id})">

Editar

</button>



<button onclick="excluirItem(${item.id})">

Excluir

</button>


</td>


</tr>


`;



});



}







// ===============================
// EDITAR
// ===============================


function editar(id){


let item =
fechamento.find(
x=>x.id===id
);



let novo =
prompt(
"Nova quantidade:",
item.quantidade
);



if(novo!==null){


item.quantidade =
Number(novo);



salvar();


mostrarTabela();


dashboard();



}



}







// ===============================
// EXCLUIR
// ===============================


function excluirItem(id){


if(confirm("Excluir lançamento?")){


fechamento =
fechamento.filter(
x=>x.id!==id
);



salvar();



mostrarTabela();



dashboard();



}



}
// ===============================
// DASHBOARD
// ===============================


function dashboard(){


let dados={


P13Cheio:0,
P13Vazio:0,


P20Cheio:0,
P20Vazio:0,


P45Cheio:0,
P45Vazio:0


};




fechamento.forEach(item=>{


let chave =
item.produto +
item.status;



if(dados[chave] !== undefined){


dados[chave] += item.quantidade;


}



});





let p13Cheio =
document.getElementById("p13Cheio");


let p13Vazio =
document.getElementById("p13Vazio");


let p20Cheio =
document.getElementById("p20Cheio");


let p20Vazio =
document.getElementById("p20Vazio");


let p45Cheio =
document.getElementById("p45Cheio");


let p45Vazio =
document.getElementById("p45Vazio");





if(p13Cheio)
p13Cheio.innerHTML=dados.P13Cheio;


if(p13Vazio)
p13Vazio.innerHTML=dados.P13Vazio;


if(p20Cheio)
p20Cheio.innerHTML=dados.P20Cheio;


if(p20Vazio)
p20Vazio.innerHTML=dados.P20Vazio;


if(p45Cheio)
p45Cheio.innerHTML=dados.P45Cheio;


if(p45Vazio)
p45Vazio.innerHTML=dados.P45Vazio;



}









// ===============================
// EXPORTAR DADOS
// ===============================


function exportarDados(){


let arquivo =
new Blob(

[
JSON.stringify(
fechamento,
null,
2
)

],

{
type:"application/json"
}

);



let link =
document.createElement("a");



link.href =
URL.createObjectURL(arquivo);



link.download =
"fechamento-gas.json";



link.click();



}








// ===============================
// LIMPAR DADOS
// ===============================


function limparDados(){


if(
confirm(
"Apagar todos os lançamentos?"
)

){


fechamento=[];



salvar();



mostrarTabela();



dashboard();



}


}








// ===============================
// INICIAR SISTEMA
// ===============================


document.addEventListener(
"DOMContentLoaded",
()=>{


mostrarTabela();


dashboard();


}
);