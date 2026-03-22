import React, { use, useState } from 'react'
import './clica_aqui.css'
import Fuck from './fuck_you.js'

function Clica() {

    const [message,setMessage] = useState('Clica ali')
    const [image,setImage] = useState(false)

    function handlechange(){
        setMessage('Ih clicou né, curiosa pra cacete, heheheheheh')
        setImage(true)
    }
  return (
    <>
        <h1 id='titulo'> Oi Maithe, que bom que você entrou </h1>

        <h2 id='titulo 2'>{message}</h2>

        <button id='botao' onClick={handlechange}>AQUIIII!!!!! </button>

        {image && <Fuck/>}
        
    </>
  )
}

export default Clica
