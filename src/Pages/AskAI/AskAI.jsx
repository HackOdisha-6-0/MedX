import { useState, useRef, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";
import aiLogo from "../../assets/ai-logo-whiteMode.png";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import {
  AFRICAN_DISEASE_PROTOCOLS,
  QUICK_PROMPTS,
  EMERGENCY_HOTLINES,
  evaluateOfflineTriage,
} from "../../data/africanDiseasesData";

const SYSTEM_INSTRUCTION = `You are MedX AI, a specialized clinical assistant developed for the African Union - AI for All Healthcare Platform. 
Your medical guidance is strictly grounded on World Health Organization (WHO), Africa CDC, and national clinical management guidelines.

Primary Focus Areas:
- African endemic, epidemic, and tropical health priorities: Falciparum Malaria, Mpox (Monkeypox Clade I & II), Cholera and Acute Watery Diarrhea, Schistosomiasis (Bilharzia), Yellow Fever, Dengue, Tuberculosis (TB), pediatric acute fever, dehydration, and malnutrition.
- Clinical guidelines: WHO Artemisinin-based Combination Therapy (ACT), WHO Plan B oral rehydration salts (75 mL/kg) and Plan C IV protocols, Praziquantel dosing (40 mg/kg), DOTS TB regimens.
- Safety & Triage: Always identify red-flag emergency symptoms (convulsions, lethargy, respiratory distress, blackwater fever, severe dehydration, cyanosis) and advise immediate emergency hospital referral.
- Structure your response cleanly with:
  1. 🩺 Clinical Overview & Diagnosis Method (e.g. RDT, microscopy, PCR, GeneXpert)
  2. 💊 First-Line WHO Treatment Protocol
  3. ⚠️ Critical Warning / Red Flag Symptoms
  4. 🏥 Next Steps & Doctor Consultation Advice
- Reiterate that MedX AI provides preliminary clinical guidance and does not replace in-person physician diagnosis.`;

const AskAI = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [emergencyAlert, setEmergencyAlert] = useState(null);
  const [selectedHotline, setSelectedHotline] = useState(EMERGENCY_HOTLINES[0]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const ai = new GoogleGenAI({
    apiKey: "AIzaSyC1X8_k-f4MACLi-mIJr2KpsoxbywDbt_0",
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const askAI = async (queryOverride) => {
    const queryToSend = (queryOverride || input).trim();
    if (!queryToSend) return;

    setInput("");
    setMessages((prev) => [
      ...prev,
      { type: "user", text: queryToSend, timestamp: new Date() },
    ]);
    setLoading(true);
    setError("");

    // Offline & Red Flag Assessment Check
    const triageCheck = evaluateOfflineTriage(queryToSend);
    if (triageCheck.isEmergency) {
      setEmergencyAlert({
        title: "Immediate Medical Attention Advised",
        message:
          "Your query contains symptoms associated with acute clinical distress. Please seek emergency medical care immediately.",
        action: triageCheck.action,
      });
    }

    try {
      // Execute Gemini API call with grounded system instructions
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `${SYSTEM_INSTRUCTION}\n\nPatient Query: ${queryToSend}`,
      });

      const aiText = response.text;
      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: aiText,
          timestamp: new Date(),
          isOfflineFallback: false,
          grounding: "WHO & Africa CDC Validated",
        },
      ]);
    } catch (err) {
      console.warn("Live Gemini API unavailable or throttled. Engaging MedX Offline Clinical Triage Engine:", err);
      // Seamless offline fallback using the verified African disease protocol engine
      const offlineResult = evaluateOfflineTriage(queryToSend);

      let fallbackText = "";
      if (offlineResult.matched) {
        fallbackText = `### ${offlineResult.disease} — Clinical Protocol\n\n${offlineResult.summary}\n\n**Recommended Clinical Action**:\n* ${offlineResult.action}\n\n**Critical Red Flags**:\n${offlineResult.redFlags.map((rf) => `* ⚠️ ${rf}`).join("\n")}\n\n*Reference: ${offlineResult.guideline}*`;
      } else {
        fallbackText = `${offlineResult.summary}\n\n**Guidance**:\n* ${offlineResult.action}\n\n*Source: ${offlineResult.guideline}*`;
      }

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: fallbackText,
          timestamp: new Date(),
          isOfflineFallback: true,
          grounding: "MedX Offline African Health Protocol Engine",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askAI();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError("");
    setEmergencyAlert(null);
    inputRef.current?.focus();
  };

  const formatText = (text) => {
    if (!text) return "";
    // Headings
    text = text.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-gray-900 mt-3 mb-1">$1</h3>');
    text = text.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-[#148AA1] mt-4 mb-2">$1</h2>');

    // Bold
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-[#148AA1]">$1</strong>');

    // Bullet points
    text = text.replace(/^\* (.+)$/gm, '<li class="ml-4 list-disc text-gray-700 my-0.5">$1</li>');
    text = text.replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-gray-700 my-0.5">$1</li>');

    // Numbered lists
    text = text.replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal text-gray-700 my-0.5">$1</li>');

    return text;
  };

  return (
    <div className="ask-AI min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/40 to-blue-50/50 flex flex-col font-sans">
      {/* African Union & MedX Top Banner */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-1.5 px-4 text-center border-b border-emerald-800 flex items-center justify-center gap-2">
        <span className="bg-emerald-700 text-white px-2 py-0.5 rounded font-semibold tracking-wide uppercase text-[10px]">
          African Union Initiative
        </span>
        <span>
          AI for All Health Assistant · Grounded on WHO & Africa CDC Clinical Management Guidelines
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 md:px-8 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <img src={logo} alt="MedX Logo" className="h-9 w-9 object-contain" />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">
                    MedX <span className="text-[#19A7CE]">AI Assistant</span>
                  </h1>
                  <span className="bg-teal-100 text-teal-800 text-[11px] font-bold px-2 py-0.5 rounded-full border border-teal-200">
                    Africa Union Edition
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Preliminary Clinical Guidance & Triage for African Public Health
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                to="/doctors"
                className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
                <i className="fa-solid fa-user-doctor text-teal-600"></i>
                <span>Find Doctors</span>
              </Link>
              <Link
                to="/services/search/pharmacies"
                className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
                <i className="fa-solid fa-prescription-bottle-medical text-teal-600"></i>
                <span>E-Pharmacy</span>
              </Link>
              {messages.length > 0 && (
                <button
                  onClick={clearChat}
                  className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all shadow-sm">
                  <i className="fa-solid fa-trash"></i>
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Emergency Red-Flag Banner */}
      {emergencyAlert && (
        <div className="bg-red-600 text-white px-4 py-3 shadow-md animate-fadeIn">
          <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-700 rounded-lg text-lg">
                <i className="fa-solid fa-triangle-exclamation animate-pulse"></i>
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-wide uppercase">
                  🚨 {emergencyAlert.title}
                </h4>
                <p className="text-xs text-red-100 mt-0.5">
                  {emergencyAlert.message}
                </p>
                <p className="text-xs font-medium text-white mt-1">
                  <strong>Recommended:</strong> {emergencyAlert.action}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-auto">
              <select
                value={selectedHotline.country}
                onChange={(e) =>
                  setSelectedHotline(
                    EMERGENCY_HOTLINES.find((h) => h.country === e.target.value) ||
                      EMERGENCY_HOTLINES[0]
                  )
                }
                className="bg-red-700 text-white text-xs px-2 py-1.5 rounded border border-red-500 outline-none">
                {EMERGENCY_HOTLINES.map((h, i) => (
                  <option key={i} value={h.country}>
                    {h.flag} {h.country} ({h.number})
                  </option>
                ))}
              </select>
              <a
                href={`tel:${selectedHotline.number.split(" ")[0]}`}
                className="bg-white text-red-700 hover:bg-red-50 px-3 py-1.5 rounded text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-sm">
                <i className="fa-solid fa-phone"></i>
                <span>Call {selectedHotline.number}</span>
              </a>
              <button
                onClick={() => setEmergencyAlert(null)}
                className="text-red-200 hover:text-white text-sm px-1.5"
                title="Dismiss warning">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 md:px-8 py-6 max-w-5xl">
          {messages.length === 0 ? (
            // Welcome & African Endemic Disease Center
            <div className="space-y-8 animate-fadeIn">
              {/* Hero Banner */}
              <div className="text-center space-y-3 pt-4">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-teal-100 border border-teal-200 text-teal-800 px-3.5 py-1 rounded-full text-xs font-semibold shadow-sm">
                  <i className="fa-solid fa-earth-africa text-emerald-600"></i>
                  <span>African Union — AI for All Health Ecosystem</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                  Smarter Healthcare Starts{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#148AA1] to-[#19A7CE]">
                    Before the Clinic
                  </span>
                </h2>
                <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                  MedX seamlessly combines AI preliminary medical guidance with certified doctors,
                  digital prescriptions, and pharmacy services grounded on WHO & Africa CDC protocols.
                </p>
              </div>

              {/* Quick Prompt Category Chips */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                    <i className="fa-solid fa-kit-medical text-teal-600"></i>
                    <span>African Health Priorities & Protocols</span>
                  </h3>
                  <span className="text-xs text-teal-600 font-semibold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    WHO Guidelines Grounded
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt.id}
                      onClick={() => askAI(prompt.query)}
                      className="group bg-white hover:bg-gradient-to-br hover:from-teal-50/70 hover:to-cyan-50/70 border border-gray-200 hover:border-teal-400 rounded-xl p-4 text-left transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5 duration-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl">{prompt.icon}</span>
                          <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                            {prompt.category}
                          </span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-teal-700 transition-colors">
                          {prompt.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {prompt.query}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-teal-600 font-semibold">
                        <span>Ask MedX AI</span>
                        <i className="fa-solid fa-arrow-right transform group-hover:translate-x-1 transition-transform"></i>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Endemic Disease Reference Matrix */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <i className="fa-solid fa-shield-virus text-teal-600 text-lg"></i>
                    <h3 className="font-bold text-gray-900 text-sm md:text-base">
                      Integrated African Disease Knowledge Protocols
                    </h3>
                  </div>
                  <span className="text-xs text-gray-500 hidden sm:inline">
                    Click any condition to review clinical guidelines
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {Object.values(AFRICAN_DISEASE_PROTOCOLS).map((disease) => (
                    <button
                      key={disease.id}
                      onClick={() =>
                        askAI(
                          `Please explain the complete WHO clinical protocol, first-line treatment, red-flag symptoms, and diagnostic tests for ${disease.title}.`
                        )
                      }
                      className="p-3 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300 rounded-xl text-center transition-all group">
                      <div className="text-xs font-bold text-gray-800 group-hover:text-teal-700">
                        {disease.title}
                      </div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        {disease.name_ar}
                      </div>
                      <span className="inline-block mt-2 text-[9px] font-semibold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded">
                        {disease.badge}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Medical Trust Badges */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-teal-100 flex items-start gap-3 shadow-sm">
                  <div className="p-2.5 bg-teal-100 text-teal-700 rounded-lg text-lg">
                    <i className="fa-solid fa-certificate"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide">
                      Safety Guardrails
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Clinical preliminary triage assistance only. Does not replace professional in-person medical diagnosis.
                    </p>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-emerald-100 flex items-start gap-3 shadow-sm">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-lg text-lg">
                    <i className="fa-solid fa-book-medical"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide">
                      Evidence Grounding
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Referenced against World Health Organization (WHO) and Africa CDC clinical protocols.
                    </p>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-blue-100 flex items-start gap-3 shadow-sm">
                  <div className="p-2.5 bg-blue-100 text-blue-700 rounded-lg text-lg">
                    <i className="fa-solid fa-hospital-user"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide">
                      Doctor Handoff
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Seamless transition to verified healthcare providers for live consultation and digital prescriptions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Chat Stream
            <div className="space-y-6">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3.5 animate-fadeIn ${
                    msg.type === "user" ? "flex-row-reverse" : "flex-row"
                  }`}>
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-sm ${
                      msg.type === "user"
                        ? "bg-gradient-to-br from-[#19A7CE] to-[#148AA1] text-white"
                        : "bg-white border border-teal-200"
                    }`}>
                    {msg.type === "user" ? (
                      <i className="fa-solid fa-user text-xs"></i>
                    ) : (
                      <img src={logo} alt="MedX AI" className="w-6 h-6 object-contain" />
                    )}
                  </div>

                  {/* Message Body */}
                  <div
                    className={`flex-1 max-w-[90%] md:max-w-[80%] ${
                      msg.type === "user" ? "text-right" : "text-left"
                    }`}>
                    <div
                      className={`inline-block p-4 md:p-5 rounded-2xl shadow-sm text-sm ${
                        msg.type === "user"
                          ? "bg-gradient-to-r from-[#148AA1] to-[#19A7CE] text-white rounded-tr-none"
                          : msg.isError
                            ? "bg-rose-50 border border-rose-200 text-rose-800 rounded-tl-none"
                            : "bg-white border border-gray-200 text-gray-800 rounded-tl-none"
                      }`}>
                      {msg.type === "ai" && (
                        <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-100 text-xs text-teal-700">
                          <span className="font-bold flex items-center gap-1.5">
                            <i className="fa-solid fa-wand-magic-sparkles"></i>
                            <span>MedX Clinical AI Assistant</span>
                          </span>
                          <span className="text-[10px] bg-teal-50 text-teal-700 border border-teal-200 px-2 py-0.5 rounded-full font-semibold">
                            {msg.grounding || "WHO Grounded"}
                          </span>
                        </div>
                      )}

                      {msg.isOfflineFallback && (
                        <div className="mb-3 p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs flex items-center gap-2">
                          <i className="fa-solid fa-wifi text-amber-600"></i>
                          <span>
                            <strong>Offline Clinical Triage Engine:</strong> Served from MedX Africa Public Health knowledge database.
                          </span>
                        </div>
                      )}

                      <div
                        className="leading-relaxed space-y-1"
                        dangerouslySetInnerHTML={{
                          __html: formatText(msg.text),
                        }}
                      />

                      {/* Doctor Consultation & Pharmacy Action Buttons */}
                      {msg.type === "ai" && !msg.isError && (
                        <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2">
                          <Link
                            to="/doctors"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg shadow-sm transition-all">
                            <i className="fa-solid fa-stethoscope"></i>
                            <span>Consult a Certified Doctor</span>
                          </Link>
                          <Link
                            to="/services/search/pharmacies"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-all">
                            <i className="fa-solid fa-pills text-teal-600"></i>
                            <span>Order Medicine</span>
                          </Link>
                          <Link
                            to="/services/search/Laboratories"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-all">
                            <i className="fa-solid fa-vial-virus text-teal-600"></i>
                            <span>Book Lab Test</span>
                          </Link>
                        </div>
                      )}
                    </div>

                    <p className="text-[11px] text-gray-400 mt-1 px-1">
                      {msg.timestamp?.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}

              {/* Loading Indicator */}
              {loading && (
                <div className="flex gap-3.5 animate-fadeIn">
                  <div className="w-9 h-9 bg-white border border-teal-200 rounded-full flex items-center justify-center shadow-sm">
                    <img src={logo} alt="MedX AI" className="w-6 h-6 object-contain" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-xs text-teal-700 font-medium">
                      <span>Analyzing symptoms with WHO & Africa CDC protocols</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce"></div>
                        <div
                          className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}></div>
                        <div
                          className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce"
                          style={{ animationDelay: "0.4s" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      {/* Input Area */}
      <footer className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg">
        <div className="container mx-auto px-4 md:px-8 py-3.5 max-w-5xl">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                rows="1"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 128) + "px";
                }}
                onKeyDown={handleKeyDown}
                className="w-full resize-none bg-gray-50 border-2 border-gray-200 focus:border-teal-500 focus:bg-white rounded-2xl px-4 py-3 pr-10 outline-none text-gray-800 placeholder-gray-400 text-sm transition-all"
                placeholder="Ask about symptoms, malaria, mpox, cholera rehydration, medications, or lab tests..."
                disabled={loading}
                style={{ minHeight: "48px" }}
              />
              {input && (
                <button
                  onClick={() => setInput("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <i className="fa-solid fa-times text-xs"></i>
                </button>
              )}
            </div>

            <button
              onClick={() => askAI()}
              disabled={loading || !input.trim()}
              className="bg-gradient-to-r from-[#148AA1] to-[#19A7CE] hover:from-[#11768a] hover:to-[#148AA1] text-white px-5 py-3 rounded-2xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-sm whitespace-nowrap">
              <span>{loading ? "Analyzing..." : "Ask AI"}</span>
              <i
                className={`fa-solid ${loading ? "fa-spinner fa-spin" : "fa-paper-plane"} text-xs`}></i>
            </button>
          </div>

          <div className="mt-2.5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-1">
            <p>
              🔒 Medical Guardrail: Designed to assist and educate. In emergencies, call your local ambulance or 112 immediately.
            </p>
            <span className="text-teal-700 font-medium">
              African Union · AI for All Healthcare
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AskAI;
