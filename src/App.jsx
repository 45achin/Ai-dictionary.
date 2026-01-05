import React, { useState } from 'react'
import "./App.css"
import Navbar from './components/navbar.jsx'
import { Search } from 'lucide-react'
import { GoogleGenAI } from "@google/genai"
import FadeLoader from "react-spinners/FadeLoader"
import Markdown from 'react-markdown'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'


const App = () => {
  const[word,setWord]=useState("");
  const[result,setResult]=useState("");
  const[loading,setLoading]=useState(false);

  const ai = new GoogleGenAI({apiKey:process.env.REACT_APP_API_KEY});


    // Fix 1: Correct model initialization and API call
   async function getResult() {
    setLoading(true);
   const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents:`Considered you are a dictionary AI, we will give to a word and you need to
       give all the dictionary details in good form including examples also 
       Meanings, Definition, Synonyms, Phonetics etc. The Word is ${word}`
,
  });
  setResult(response.text); 
  setLoading(false);
}

  const changeBgColor = (e) => {
    let inputBox = document.querySelector(".inputBox");
    // Fix 2: Correct hex color code
    inputBox.style.borderColor = "#9333ea";
  };

  return (
    <> 
      <Navbar/>
      <div className="searchContainer mt-[5px] px-[250px]">  
        {/* Fix 3: Add proper styling to input container */}
        <div className="inputBox flex items-center border border-[#ccc] rounded px-2"> 
          <Search color='gray' className='ml-3 cursor-pointer'/>
          <input 
            onKeyUp={(e)=>{if(e.key==="Enter"){getResult();}}} 
            onChange={(e)=>{setWord(e.target.value)}} 
            value={word} 
            type="text" 
            onFocus={changeBgColor} 
            placeholder='Search a word...'
            className="w-full bg-transparent outline-none px-3 py-2"
          />
        </div> 
        
        <div className="resultContainer py-[20px] mt-[5px] min-h-[40vh]" style={{borderTop:"1px solid #ccc",borderBottom:"1px solid #ccc"}}>
        
          <Markdown remarkPlugins={[remarkGfm]} >{result}</Markdown>
          {loading && <FadeLoader color="#9333ea" className='mt-5'/>}
        </div> 
      </div>
    </>
  )
}

export default App