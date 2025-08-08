'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const hobbies = [
    {
      name: "pintar",
      perc: "80"
    },
    {
      name: "editar",
      perc: "60"
    },
    {
      name: "sacar fotos",
      perc: "70"
    },
    {
      name: "cocinar",
      perc: "20"
    },
    {
      name: "leer",
      perc: "50"
    }
  ];
  
  const alumna = ["Lola García Marelli"]
  


  return (
    <div className='max-w-[500px] my-8 mx-auto pt-11 xl:max-w-[1200px]'>
      <div class='grid'>
        <div class='image_container col_6 '>
          
        <h2 className='text-3xl font-bold mb-4'>{alumna}</h2>

        <div className='mb-4'>
        {showImage && <Image
        className='border-2 border-orange-700 rounded-3xl'
        src={'/dembe.jpg'}
        width={500}
        height={200}
        alt='mi perro'
        />}
        {!showImage && <button onClick={()=>setShowImage(true)} className='bg-gray-800 text-gray-200 text-lg p-4 rounded-3xl'>Ver imágen</button>}
        </div>
            
        <h2 className='text-2xl font-semibold mb-2'>Sobre mi:</h2>
        <p className='mb-2 text-lg'>Soy Lola, tengo 20 años (casi 21 porque cumplo el 29 de Agosto), vivo en Villa Devoto y curso en Maimónides. Me encanta lo artístico y el diseño. aaahhh y la programación obvio !!! La foto es de mi perro salchicha que se llama Dembe que lo amo, espero que me de suerte:).</p>
        
        <div className='mb-4'>
          <p className='text-lg'>También tengo un emprendimiento de cerámica:</p>
          <Link href={"https://www.instagram.com/milamia.c/"} className='text-2xl text-orange-700'>@milamia.c</Link>
        </div>

        <h2 className='text-2xl font-semibold mb-2'>Mis hobbies:</h2>
        <div>
          <ul className='flex flex-wrap'>
            {
              hobbies.map((hobbie)=>(
                <li className='p-4 bg-orange-200 mb-2 rounded-3xl w-fit mr-2 border-2 border-orange-700 text-orange-700 text-lg'>{hobbie.name} {hobbie.perc}%</li>
              ))
            }
          </ul>
        </div>
      

        </div>
        <div class='content_container col_6 '>
          
        </div>
      </div>
    </div>
  );
}
