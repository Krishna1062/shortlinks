"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import Image from "next/image";


const shorten = () => {
    const [url, setUrl] = useState("")
    const [shortUrl, setShortUrl] = useState("")
    const [generated, setGenerated] = useState("")

    const generate = () => {
        
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shortUrl": shortUrl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setUrl("")
                setShortUrl("")
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`)
                alert(result.message)
                console.log(result)})
            .catch((error) => console.error(error));
    }
    const copy=()=>{
        navigator.clipboard.writeText(generated)
        console.log("copied")
    }
    return (
        <div>
            <h1 className='text-2xl my-6 font-semibold text-center'>Generate your short URL</h1>
            <div className='flex flex-col justify-center items-center gap-4 w-3/4 mx-auto my-4'>
                <input className='px-4 py-2 w-3/4 rounded-lg outline-none focus:ring-4 focus:ring-rose-300' type="text" value={url} placeholder='Enter your' onChange={e => { setUrl(e.target.value) }} />
                <input className='px-4 py-2 w-3/4 rounded-lg outline-none focus:ring-4 focus:ring-rose-300' type="text" value={shortUrl} placeholder='Enter your preffered short URL' onChange={e => { setShortUrl(e.target.value) }} />
                <button onClick={generate} className='bg-rose-500 text-white py-2 px-4 flex justify-center items-center w-20 rounded-xl'>Generate</button>
                <div className='my-3'>
                {generated &&<div className='w-full mx-auto relative'> <div className='w-full text-left mx-auto relative'><p className='mx-auto text-left text-xl font-bold mb-2'>Your link</p> <span className='text-white bg-gray-900 p-4 rounded-lg w-[90vw] md:w-[60vw] flex mx-auto overflow-x-scroll'><Link href={generated}>{generated}</Link></span>
                </div><button onClick={copy} ><Image className="absolute right-[7px] top-[42px]" src={"/icons/copy.svg"} width={10} height={10} alt="vector image" /></button></div>}
                
            </div></div>
        </div>
    )
}

export default shorten
