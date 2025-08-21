function calculoIMC(altura,peso){
	(peso/(altura*altura));
}
function fatorial(numero){
	let fatorial=1;
	while(numero>=1){
		fatorial*=numero;
		numero--;
	}
}
function converterParaReal(dolar){
	dolar*4.80;
}
function calcularAreaEPerimetroRetangulo(altura,largura){
	window.console.log(altura*largura); //Área
	window.console.log(2*(altura+largura)); //Perímetro
}
function calcularAreaEPerímetroCirculo(raio){
	let PI=3.14
	window.console.log(PI*raio*raio) // Área
	window.console.log(PI*2*raio) //Perímetro
}
function tabuada(numero){
	for(let i=0;i<=10;i++){
		window.console.log(`${numero} x ${i} = ${numero*i}`);
	}
}
tabuada(10);