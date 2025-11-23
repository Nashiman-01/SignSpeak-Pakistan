import React, { useState, useEffect, useRef } from 'react';
import { Mic, Send, Camera, MessageCircle, Flag, Loader2 } from 'lucide-react';

// --- CUSTOM THEME COLORS ---
const COLORS = {
  PAKISTAN_GREEN: '#01411c', // Primary color for card backgrounds/accents
  DARK_GREEN: '#002a0f',     // Deep background color
  GOLD: '#d4af37',           // Accent color
  WHITE: '#ffffff',
  // Custom utility colors for aesthetics
  GRAY_TEXT: 'rgba(255, 255, 255, 0.7)',
  CARD_ACCENT: '#015923' // A slightly lighter green for internal elements
};

// --- API Placeholders (Simulated Backend Communication) ---
// Note: In a real app, these would live in a separate service file.
const simulatePSLtoUrduAPI = async (gestureData) => {
  console.log("-> API Call: Sending PSL Gesture Data to Backend...");
  // Placeholder: Implement fetch/axios call here
  await new Promise(resolve => setTimeout(resolve, 1500));
  return "اس ہیکاتھون میں شامل ہونا ایک اعزاز کی بات ہے۔"; // Example Urdu output
};

const simulateUrduToAvatarAPI = async (urduText) => {
  console.log(`-> API Call: Sending Urdu Text ('${urduText}') to Avatar Service...`);
  // Placeholder: Implement fetch/axios call here
  await new Promise(resolve => setTimeout(resolve, 1500));
  return 'https://placehold.co/1280x720/015923/d4af37?text=3D+Signing+Animation+Playing';
};

// --- CORE APPLICATION COMPONENT ---

const App = () => {
  // State for communication flow
  const [urduOutput, setUrduOutput] = useState("شروع کرنے کے لیے، کیمرہ آن کریں یا اپنا پیغام ٹائپ کریں۔");
  const [textInput, setTextInput] = useState("");
  const [avatarVideoUrl, setAvatarVideoUrl] = useState("https://placehold.co/1280x720/015923/d4af37?text=3D+Avatar+Animation+Player");
  
  // State for interaction and loading
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);

  // Ref for the camera video element (needed for real MediaPipe integration)
  const videoRef = useRef(null); 

  // --- HANDLERS FOR PSL (Sign Language to Urdu) ---

  const handleCameraToggle = () => {
    setIsCameraActive(prev => {
      const newState = !prev;
      if (newState) {
        console.log("Camera Activated: Initializing MediaPipe stream...");
        // This is where you would initialize the webcam and assign the stream to videoRef.current
        // navigator.mediaDevices.getUserMedia({ video: true }) ...
      } else {
        console.log("Camera Deactivated: Stopping stream.");
        // Stop all tracks on the video stream here
      }
      return newState;
    });
  };

  const handleSignDetection = async (mockGesture) => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      console.log(`Processing captured gesture: ${mockGesture}`);
      const translatedText = await simulatePSLtoUrduAPI(mockGesture);
      setUrduOutput(translatedText);
    } catch (error) {
      console.error("Error during PSL translation:", error);
      setUrduOutput("ترجمہ کرنے میں کوئی خرابی پیش آئی۔ براہ کرم دوبارہ کوشش کریں۔");
    } finally {
      setIsLoading(false);
    }
  };

  // Simulate continuous sign detection after camera is active (for demonstration)
  useEffect(() => {
    if (isCameraActive && !isLoading) {
      const interval = setInterval(() => {
        // Only run the mock detection if the input field is not currently active
        if (!isRecording && !textInput) {
             handleSignDetection("MOCK_GESTURE_" + Math.random().toFixed(2));
        }
      }, 5000); // Trigger a detection every 5 seconds
      return () => clearInterval(interval);
    }
    return () => {};
  }, [isCameraActive, isLoading, isRecording, textInput]);


  // --- HANDLERS FOR URDU (Speech/Text to Avatar) ---

  const handleMicToggle = () => {
    setIsRecording(prev => {
        const newState = !prev;
        if (newState) {
            console.log("Microphone Activated: Starting speech recognition.");
            // Simulate 3s recording and then submission
            setTimeout(() => {
                if (isRecording) { 
                    const mockSpeechText = "آپ کا دن کیسا گزرا؟"; 
                    setTextInput(mockSpeechText);
                    handleTextInputSubmit(mockSpeechText);
                    setIsRecording(false);
                }
            }, 3000); 
        } else {
            console.log("Microphone Deactivated: Stopping recording.");
            // If the user stops manually, don't submit the simulated text
        }
        return newState;
    });
  };

  const handleTextInputSubmit = async (textToSubmit = textInput) => {
    if (!textToSubmit.trim() || isLoading) return;

    setIsLoading(true);
    setTextInput(""); // Clear input box immediately
    
    try {
      const newVideoUrl = await simulateUrduToAvatarAPI(textToSubmit);
      setAvatarVideoUrl(newVideoUrl);
      console.log("Triggering Text-to-Speech playback of: " + textToSubmit);
    } catch (error) {
      console.error("Error during Urdu to Avatar translation:", error);
      setAvatarVideoUrl("https://placehold.co/1280x720/015923/d4af37?text=Error:+Animation+Failed");
    } finally {
      setIsLoading(false);
    }
  };

  // --- UI COMPONENTS ---

  const Header = () => (
    <header 
      style={{ backgroundColor: COLORS.DARK_GREEN, borderBottomColor: COLORS.PAKISTAN_GREEN }}
      className="text-white p-4 shadow-xl border-b-4 fixed top-0 left-0 right-0 z-20"
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wider flex items-center">
          <span style={{ color: COLORS.GOLD }} className="mr-2 font-serif">SignSpeak</span>
          <span className="text-sm md:text-base opacity-80 border-l border-white/30 pl-3">
            Real-Time PSL Translator
          </span>
        </h1>
        <div className="flex items-center space-x-3">
          <span style={{ color: COLORS.GOLD }} className="text-lg font-semibold hidden sm:block">
              HEC Hackathon 2025
          </span>
          <div className="text-4xl" title="Pakistan Flag Theme">
            🇵🇰
          </div>
        </div>
      </div>
    </header>
  );

  // The Main Content Card for both columns
  const MainContentCard = ({ title, children, icon: Icon, className = "" }) => (
    <div 
      style={{ backgroundColor: COLORS.PAKISTAN_GREEN, borderColor: COLORS.GOLD }} 
      className={`p-6 rounded-xl shadow-2xl h-full flex flex-col border-b-4 border-l-4 transition-shadow duration-300 hover:shadow-lg hover:shadow-black/50 ${className}`}
    >
      <h2 
        style={{ color: COLORS.GOLD }} 
        className="text-2xl font-bold mb-4 pb-3 border-b border-white/20 flex items-center"
      >
        {Icon && <Icon className="w-6 h-6 mr-3" />}
        {title}
      </h2>
      {children}
    </div>
  );

  // Button Component with themed styling
  const ThemedButton = ({ children, onClick, active, icon: Icon, color = COLORS.PAKISTAN_GREEN, className = "", disabled }) => {
    const isActiveColor = active ? COLORS.GOLD : color;
    const textColor = active ? COLORS.DARK_GREEN : COLORS.WHITE;
    const hoverStyles = disabled ? '' : `hover:bg-opacity-90 hover:scale-[1.02] active:scale-[0.98]`;

    return (
      <button
        onClick={onClick}
        style={{ backgroundColor: isActiveColor, color: textColor }}
        className={`p-3 rounded-lg font-semibold transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 ${disabled ? 'opacity-50 cursor-not-allowed' : hoverStyles} ${className}`}
        disabled={disabled}
      >
        {Icon && <Icon className="w-5 h-5" />}
        <span>{children}</span>
      </button>
    );
  };


  return (
    <div 
      style={{ backgroundColor: COLORS.DARK_GREEN, minHeight: '100vh' }} 
      className="text-white font-sans pt-16"
    >
      <Header />

      {/* Main Two-Column Layout */}
      <main className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 h-full min-h-[calc(100vh-64px)] max-w-7xl mx-auto">
        
        {/* === COLUMN 1: PSL -> URDU (Sign Input) === */}
        <div className="flex flex-col space-y-6">
          <MainContentCard title="Sign Language Input (PSL)" icon={Camera} className="flex-1">
            
            {/* Camera Streaming Section */}
            <div 
              style={{ borderColor: COLORS.GOLD, backgroundColor: COLORS.CARD_ACCENT }}
              className="relative aspect-video w-full rounded-lg border-4 border-dashed flex items-center justify-center mb-4 transition-all duration-500 overflow-hidden"
            >
              {isCameraActive ? (
                // Actual video element for MediaPipe feed
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
              ) : (
                <div className="text-center p-4">
                  <Camera className="w-16 h-16 text-white/50 mb-3" />
                  <p className="text-white/80">
                    Click "Start Camera" to begin real-time PSL detection.
                  </p>
                  <p className="text-sm text-white/60 mt-1">
                    (Member 1's MediaPipe stream will be displayed here.)
                  </p>
                </div>
              )}
              {/* Overlay for loading state (Sign Detection) */}
              {isLoading && isCameraActive && (
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-lg">
                  <Loader2 style={{ color: COLORS.GOLD }} className="animate-spin h-10 w-10" />
                  <span className="ml-4 text-xl">Detecting Sign...</span>
                </div>
              )}
            </div>

            {/* Camera Control Button */}
            <div className="mt-2">
              <ThemedButton 
                onClick={handleCameraToggle} 
                active={isCameraActive}
                icon={Camera}
                color={COLORS.CARD_ACCENT}
                className="w-full"
                disabled={isLoading}
              >
                {isCameraActive ? 'Stop Camera Stream' : 'Start Camera Stream'}
              </ThemedButton>
            </div>

            {/* Urdu Text Output Section */}
            <div className="mt-6 flex-1 flex flex-col">
              <h3 
                style={{ color: COLORS.GOLD }} 
                className="text-xl font-medium mb-2 flex items-center border-b border-white/20 pb-2"
              >
                <MessageCircle className="w-5 h-5 mr-2" /> 
                Urdu Text Output
              </h3>
              <div 
                style={{ backgroundColor: COLORS.CARD_ACCENT, borderColor: COLORS.GOLD }} 
                className="flex-1 p-4 rounded-lg text-xl border-l-4 overflow-y-auto font-urdu shadow-inner"
              >
                <p className="leading-relaxed whitespace-pre-wrap text-white/90">
                  {urduOutput}
                </p>
              </div>
            </div>

          </MainContentCard>
        </div>

        {/* === COLUMN 2: URDU -> PSL (Avatar Output) === */}
        <div className="flex flex-col space-y-6">
          <MainContentCard title="Avatar Output (PSL Animation)" icon={Flag} className="flex-1">
            
            {/* Avatar Video Player Section */}
            <div 
              style={{ borderColor: COLORS.GOLD, backgroundColor: COLORS.CARD_ACCENT }} 
              className="aspect-video w-full rounded-lg border-4 flex items-center justify-center mb-4 relative overflow-hidden"
            >
              <img 
                src={avatarVideoUrl} 
                alt="3D Avatar Signing Animation Placeholder" 
                className="w-full h-full object-cover rounded-lg" 
              />
               {/* Overlay for loading state (Avatar Generation) */}
              {isLoading && (
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-lg">
                  <Loader2 style={{ color: COLORS.GOLD }} className="animate-spin h-10 w-10" />
                  <span className="ml-4 text-xl">Generating Animation...</span>
                </div>
              )}
            </div>

            {/* Microphone and Text Input Section */}
            <div className="mt-4">
              <h3 
                style={{ color: COLORS.GOLD }} 
                className="text-xl font-medium mb-2 flex items-center border-b border-white/20 pb-2"
              >
                <Mic className="w-5 h-5 mr-2" /> 
                Urdu Text / Speech Input
              </h3>
              
              <div className="flex space-x-2">
                {/* Microphone Button */}
                <ThemedButton 
                  onClick={handleMicToggle} 
                  active={isRecording}
                  icon={Mic}
                  color={isRecording ? '#d9534f' : COLORS.CARD_ACCENT} // Red for recording
                  className="w-16 flex-shrink-0"
                  disabled={isLoading}
                >
                  {isRecording ? 'STOP' : 'MIC'}
                </ThemedButton>

                {/* Text Input Field */}
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="اردو میں اپنا پیغام ٹائپ کریں۔ (Type your message in Urdu)"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: COLORS.GOLD }}
                  className="flex-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-gold-300/50 text-white placeholder-gray-400 font-urdu text-lg"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') handleTextInputSubmit();
                  }}
                  disabled={isLoading || isRecording}
                />
                
                {/* Send Button */}
                <ThemedButton 
                  onClick={() => handleTextInputSubmit()} 
                  icon={Send}
                  color={COLORS.GOLD}
                  className="w-16 flex-shrink-0 text-black"
                  disabled={isLoading || isRecording || !textInput.trim()}
                >
                  Send
                </ThemedButton>
              </div>
            </div>

          </MainContentCard>
        </div>
      </main>

      {/* --- Global Styling for Urdu Font --- */}
      <style jsx="true">{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400..700&display=swap');
        .font-urdu {
          font-family: 'Noto Nastaliq Urdu', serif;
        }
        /* Ensure the main container scrolls nicely and has full height */
        .min-h-\[calc\(100vh-64px\)\] {
            min-height: calc(100vh - 64px);
        }
        /* Fix the video element to prevent flashing */
        video {
          transform: scaleX(-1); /* Flips the webcam horizontally for a mirror effect */
        }
      `}</style>
    </div>
  );
};

export default App;