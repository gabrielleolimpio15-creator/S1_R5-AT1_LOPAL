let numero=Number(prompt("digite um número: "));
 
if(isNaN(numero)){
    alert("Insira um número válido!");
}else{
    let mensagem =`tabuada do ${numero}: `;
}

     for(let i=1; i<=10; i++)
mensagem += `\n${numero} x ${i} = ${numero * i}|`;

alert(mensagem);
   



