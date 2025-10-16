const btnGuardar = document.querySelector(".btnGuardar");
const nombre = document.querySelector(".nombre");
const emai = document.querySelector(".email");
const edad = document.querySelector(".edad");
const pais = document.querySelector(".pais");
const saludo = document.querySelector(".saludo");

const textoGuardado = localStorage.getItem('texto'+ 'texto2');
if(textoGuardado !=""){
    saludo.textContent =`Info:${textoGuardado}`;
}



btnGuardar.addEventListener("click",()=>{
    const texto = nombre.value;
    const text2 = emai.value;
    const text3 = edad.value;
    const text4 = pais.value;

    

    if(texto !="" && text2 !="" && text3 !="" && text4 !="" ){
        localStorage.setItem('texto'+'texto2',texto,text2,text3,text4);
        saludo.textContent =`Info:${texto},Email: ${text2}, edad:${text3},pais:${text4} `;
    }else{
        saludo.textContent =`Faltan llenar datos `;

    }
});