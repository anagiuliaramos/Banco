function ver (){
    let sal;
    sal= 500;
    saldo.innerHTML=("R$" + sal);
    return(sal);
}
function tirar(){
    let sal, r, t;
    sal= ver();
    t=parseFloat(document.getElementById("txtdin").value);
    tirou.innerHTML=("Você retirou: R$" + t);
    r= sal-t;
    resto.innerHTML=("O seu saldo atual é: R$" + r);
    saldo.innerHTML=r;
    if (t > sal){
        alert ("Saldo Insuficiente.")
    }
}
