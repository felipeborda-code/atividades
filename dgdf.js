function dividir(n1, n2) {
    if (n2 === 0) {
        return "Erro: não é possível dividir por zero!";
    }
    return n1 / n2;
}

let resultado = dividir(10, 10);
console.log(resultado); // 1