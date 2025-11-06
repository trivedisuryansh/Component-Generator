import "../App.css";
import React, { useState } from "react";
import Select from "react-select";
import NavBar from "../Components/NavBar";
import { RiAiGenerate2 } from "react-icons/ri";
import { IoCodeSlashSharp } from "react-icons/io5";
import { FaRegCopy, FaFileExport } from "react-icons/fa6";
import { ImNewTab } from "react-icons/im";
import { LuRefreshCcw } from "react-icons/lu";
import Editor from "@monaco-editor/react";
import { GoogleGenAI } from "@google/genai";
import { ColorRing } from "react-loader-spinner";

const Home = () => {
  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind CSS" },
    { value: "html-bootstrap", label: "HTML + Bootstrap" },
    { value: "html-css-js", label: "HTML + CSS + JS" },
    { value: "html-tailwind-bootstrap", label: "HTML + Tailwind + Bootstrap" },
  ];

  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  // Initialize AI client
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyAlOCK2GnK7UPPBxLrG_SacAEy6GG2fd2A", 
  });


  async function getResponse() {
    if (!prompt.trim()) return alert("Please describe your component first.");

    setLoading(true);
    setOutputScreen(true);
    setCode(""); 

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert web developer. Create a ${framework.label} UI component for: ${prompt}.
Requirements:
- Code must be modern, animated, responsive.
- Use ${framework.label} only.
- No explanation or markdown, return pure HTML code only.`,
      });

    
      const textOutput =
        response?.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
        response.text ||
        "";

      setCode(textOutput);
    } catch (error) {
      console.error("Error generating AI response:", error);
      alert("Failed to generate component. Please try again.");
    }

    setLoading(false);
  }

  const darkSelectStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: "#1a1a1d",
      borderColor: "#333",
      color: "#fff",
      padding: "4px",
      borderRadius: "8px",
      boxShadow: "none",
      ":hover": { borderColor: "#555" },
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#1a1a1d",
      borderRadius: "8px",
      overflow: "hidden",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#3b82f6"
        : state.isFocused
        ? "#333"
        : "transparent",
      color: state.isSelected ? "#fff" : "#ccc",
      cursor: "pointer",
    }),
    singleValue: (base) => ({ ...base, color: "#fff" }),
    placeholder: (base) => ({ ...base, color: "#777" }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#777",
      ":hover": { color: "#fff" },
    }),
    indicatorSeparator: () => ({ display: "none" }),
    input: (base) => ({ ...base, color: "#fff" }),
  };

  const handleFrameworkChange = (selectedOption) => {
    setFramework(selectedOption);
    console.log("Framework Selected:", selectedOption.value);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    alert("Code copied to clipboard!");
  };

  return (
    <>
      <NavBar />

      <div className="flex items-center px-[100px] justify-between gap-[20px]">
        {/* LEFT PANEL */}
        <div className="left w-[50%] h-[80vh] bg-[#141319] mt-5 p-[20px] overflow-y-auto rounded-xl">
          <h3 className="text-[20px] font-semibold sp-text">
            AI Component Generator
          </h3>
          <p className="text-[gray] mt-2 text-[16px]">
            Describe your component and let AI code it for you
          </p>

          {/* Framework Dropdown */}
          <p className="text-[15px] font-[700] mt-5">Framework</p>
          <Select
            className="mt-5"
            options={options}
            styles={darkSelectStyles}
            value={framework}
            onChange={handleFrameworkChange}
          />

          {/* Prompt Box */}
          <p className="text-[15px] font-[700] mt-5">Describe your Component</p>
          <textarea
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            className="w-full h-8 min-h-[250px] rounded-xl bg-[#17171C] mt-2 p-[10px] text-white"
            placeholder="Describe your component in detail..."
          ></textarea>

          {/* Generate Button */}
          <div className="flex items-center justify-between">
            <p className="text-[gray]">
              Click on generate button to generate your code
            </p>
            <button
              onClick={getResponse}
              className="generate flex items-center p-[15px] rounded-lg border-0 bg-gradient-to-r from-purple-800 to-purple-400 mt-2 ml-auto min-w-[120px] px-[10px] gap-[3px] transition-all hover:opacity-[.8]"
            >
              Generate
              <RiAiGenerate2 />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right relative w-[50%] h-[80vh] bg-[#141319] mt-5 overflow-hidden rounded-xl">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-[#141319] bg-opacity-90 z-10">
              <ColorRing
                visible={true}
                height="80"
                width="80"
                ariaLabel="color-ring-loading"
                colors={["#e15b64", "#f47e60", "#f8b26a", "#abbd81", "#849b87"]}
              />
            </div>
          ) : null}

          {!outputScreen ? (
            // Empty skeleton
            <div className="skeleton w-full h-full flex items-center flex-col justify-center">
              <div className="flex items-center justify-center circle p-[20px] w-[70px] h-[70px] rounded-[50%] text-[30px] bg-gradient-to-r from-purple-800 to-purple-400">
                <IoCodeSlashSharp />
              </div>
              <p className="text-[16px] text-[gray] mt-[15px]">
                Your component and code will appear here
              </p>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div className="top w-full h-[60px] bg-[#17171C] flex items-center gap-[15px] px-[20px]">
                <button
                  onClick={() => setTab(1)}
                  className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${
                    tab === 1 ? "bg-[#333]" : ""
                  }`}
                >
                  Code
                </button>
                <button
                  onClick={() => setTab(2)}
                  className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${
                    tab === 2 ? "bg-[#333]" : ""
                  }`}
                >
                  Preview
                </button>
              </div>

              {/* Toolbar */}
              <div className="top-second w-full h-[60px] bg-[#17171C] flex items-center justify-between gap-[15px] px-[20px]">
                <div className="left">
                  <p className="font-bold">Code Editor</p>
                </div>
                <div className="right flex items-center gap-[10px]">
                  {tab === 1 ? (
                    <>
                      <button
                        onClick={handleCopyCode}
                        className="copy w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]"
                      >
                        <FaRegCopy />
                      </button>
                      <button className="export w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]">
                        <FaFileExport />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          const newTab = window.open();
                          newTab.document.write(code);
                          newTab.document.close();
                        }}
                        className="new-tab w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]"
                      >
                        <ImNewTab />
                      </button>
                      <button
                        onClick={() => window.location.reload()}
                        className="export w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]"
                      >
                        <LuRefreshCcw />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Editor / Preview */}
              <div className="editor h-[calc(100%-120px)] overflow-hidden">
                {tab === 1 ? (
                  <Editor
                    height="100%"
                    theme="vs-dark"
                    language="html"
                    value={code}
                    onChange={(val) => setCode(val)}
                  />
                ) : (
                  <iframe
                    title="Preview"
                    className="w-full h-full bg-white"
                    srcDoc={code}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
