import React, { useEffect, useState } from "react";
import 'remixicon/fonts/remixicon.css'
import 'animate.css';
import { toast,ToastContainer } from "react-toastify";

const data = [
{
  label:"Illustration",
  value:"illustration",
  url:"https://api.dicebear.com/7.x/avataaars/svg?seed="
},
{
  label:"Cartoon",
  value:"cartoon",
  url:"https://api.dicebear.com/7.x/adventurer/svg?seed="
},
{
  label:"Sketchy",
  value:"sketchy",
  url:"https://api.dicebear.com/7.x/croodles/svg?seed="
},
{
  label:"Robots",
  value:"robots",
  url:"https://api.dicebear.com/7.x/bottts/svg?seed="
},
{
  label:"Arts",
  value:"arts",
  url:"https://api.dicebear.com/7.x/pixel-art/svg?seed="
},
{
  label:"Male",
  value:"male",
  url:"https://randomuser.me/api/portraits/men"
},
{
  label:"Female",
  value:"female",
  url:"https://randomuser.me/api/portraits/women"
}

  
]

const App = () =>{
  
  const [src,setSrc] = useState()
  const [option,setOption] = useState("male")

  const generateRandomNumber = () =>{

   const r =  Math.floor(Math.random() * 99)+1
   return r

  }

  const onChangeOption = (e) =>{
   const value = e.target.value
   setOption(value)
  }

  const generate = ()=>{
  const obj =  data.find((item)=>item.value === option)
  const url = obj.url

  if(option === "male" || option === "female")
  {
  const imgUrl = `${url}/${generateRandomNumber()}.jpg`
  setSrc(imgUrl)
  }else{
  const uniqueValue = Date.now()
  const imgUrl = `${url}${uniqueValue}`
  setSrc(imgUrl)
  }
  
  }

  const download = (url) => {

    const a = document.createElement("a")
    a.href = url
    a.download = `${Date.now()}.jpg`
    a.target = "_blank"
    a.click()
    a.remove()

  }

  const copy = (url) =>{
    navigator.clipboard.writeText(url)
    toast.success("Url Copied !",{position:"top-center"})
  }

 useEffect(()=>{
  generate()
 },[option])
  

  return(
    <div className="animate__animated animate__fadeIn min-h-screen bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 flex items-center justify-center text-white">
      <div className="animate__animated animate__bounceIn animate__slow gap-6 flex flex-col items-center w-full max-w-md border rounded-2xl shadow-xl backdrop-blur-xl border-slate-600 p-10 ">
       <img src={src || "/avt.jpg" } className="w-32 h-32 border-4 rounded-full border-slate-600 shadow-lg object-cover" />
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-wide">Avatar Generator</h1>
          <p className="text-slate-300">Genrate Unlimited Avatars</p>
        </div>

        <div className="w-full space-y-4">
        <select className="bg-slate-900/60 w-full p-3 rounded-xl" value={option} onChange={onChangeOption}>
        {
          data.map((list,index)=>(
          <option value={list.value} key={index}>{list.label}</option>
          ))
        }
          
        </select>

        <div className="bg-slate-900/60 w-full p-3 rounded-xl">
          {src}
        </div>

        </div>
        
        <div className="w-full flex gap-4">
          <button className="flex-1 bg-gradient-to-r from-rose-500 to-orange-600 font-medium rounded-lg p-2 hover:scale-105 transition-transform" onClick={generate}>
            <i className="ri-restart-line mr-1"></i>
            Change
          </button>
           <button className="flex-1 bg-gradient-to-r from-green-500 to-cyan-600 font-medium rounded-lg p-2 hover:scale-105 transition-transform" onClick={()=>download(src)}>
            <i className="ri-download-line mr-1"></i>
            Download
          </button>
           <button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 font-medium rounded-lg p-2 hover:scale-105 transition-transform" onClick={()=>copy(src)}>
            <i className="ri-file-copy-line mr-1"></i>
            Copy
          </button>
        </div>


      </div>
      <ToastContainer />
    </div>
  )
}

export default App