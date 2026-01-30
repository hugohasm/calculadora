import {useState, useRef} from 'react'

enum Operadores{
  sumar, restar, multiplicar, dividir
}

export const useCalculadora = () => {
    const [numero,setNumero]= useState('0')
    const [numeroAnterior,setNumeroAnterior]= useState('0')
    const ultimaOperacion= useRef<Operadores>()


    const limpiar= ()=>{
      setNumero('0')
      setNumeroAnterior('0')
    }
  
    const armarNumero = (numeroTexto: string) =>{
      //Si existe punto decimal
      if(numero.includes('.') && numeroTexto === '.') return;
  
      if(numero.startsWith('0') || numero.startsWith('-0')){
        //Punto decimal
        if(numeroTexto === '.'){
          setNumero(numero + numeroTexto);
        }else if(numeroTexto === '0' && numero.includes('.')){
          //Evaluar si es otro cero y hay un punto
          setNumero(numero+numeroTexto)
        }else if(numeroTexto !== '0' && !numero.includes('.')){
          //Evaluar si es diferente de cero y no tiene punto
          setNumero(numeroTexto);
        }else if(numeroTexto==='0' && !numero.includes('.')){
          //Evitar 00000.0
          setNumero(numero);
  
        }else{
          setNumero(numero + numeroTexto);
        }
      }else{
        setNumero(numero + numeroTexto);
      }
    }
  
    const btnDelete=()=>{
      let negativo = '';
      let numeroTem = numero;
      if(numero.includes('-')){
        negativo='-';
        numeroTem= numero.substring(1)
      }
      if( numeroTem.length>1){
        setNumero(negativo + numeroTem.slice(0,-1));
  
      }else{
        setNumero('0')
      }
    }
  
    const positivoNegativo=()=>{
      if(numero.includes('-')){
        setNumero(numero.replace('-',''));
      }else{
        setNumero('-'+numero);
      }
    }
  
    const cambiarNumPorAnterior = () => {
      if(numero.endsWith('.')){
        setNumeroAnterior(numero.slice(0,-1))
      }else{
        setNumeroAnterior(numero);
      }
      setNumero('0')
    }
  
    const btnSumar=()=>{
      cambiarNumPorAnterior();
      ultimaOperacion.current= Operadores.sumar;
    }
    const btnRestar=()=>{
      cambiarNumPorAnterior();
      ultimaOperacion.current= Operadores.restar;
    }
    const btnMultiplicar=()=>{
      cambiarNumPorAnterior();
      ultimaOperacion.current= Operadores.multiplicar;
    }
    const btnDividir=()=>{
      cambiarNumPorAnterior();
      ultimaOperacion.current= Operadores.dividir;
    }
  
    const calcular = () => {
      const num1 = Number(numero);
      const num2 = Number(numeroAnterior);
      switch (ultimaOperacion.current){
        case Operadores.sumar:
          setNumero(`${num1 + num2}`);
          break;
  
        case Operadores.restar:
          setNumero(`${num2 - num1}`);
          break;
  
        case Operadores.dividir:
  
          setNumero(`${num2 / num1}`);
          break;
  
        case Operadores.multiplicar:
        setNumero(`${num1 * num2}`);
        break;
      }
  
      setNumeroAnterior( '0')
    }

return{
  numeroAnterior,
  numero,
  limpiar,
  positivoNegativo,
  btnDelete,
  btnDividir,
  btnMultiplicar,
  btnSumar,
  btnRestar,
  calcular,
  armarNumero

}

}

