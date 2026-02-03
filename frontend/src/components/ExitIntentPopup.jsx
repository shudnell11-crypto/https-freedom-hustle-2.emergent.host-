import { useState, useEffect, useCallback } from "react";
import { X, Gift, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  const handleMouseLeave = useCallback((e) => {
    // Only trigger when mouse leaves from the top of the page
    if (e.clientY <= 0 && !hasShown && !isSubmitted) {
      const alreadyShown = localStorage.getItem("exitPopupShown");
      if (!alreadyShown) {
        setIsVisible(true);
        setHasShown(true);
        localStorage.setItem("exitPopupShown", "true");
      }
    }
  }, [hasShown, isSubmitted]);

  useEffect(() => {
    // Check if popup was already shown
    const alreadyShown = localStorage.getItem("exitPopupShown");
    const alreadySubmitted = localStorage.getItem("exitPopupSubmitted");
    
    if (alreadySubmitted) {
      setIsSubmitted(true);
      return;
    }
    
    if (alreadyShown) {
      setHasShown(true);
    }

    // Add exit intent listener
    document.addEventListener("mouseleave", handleMouseLeave);
    
    // Also show after 30 seconds if user hasn't seen it
    const timer = setTimeout(() => {
      if (!alreadyShown && !alreadySubmitted) {
        setIsVisible(true);
        setHasShown(true);
        localStorage.setItem("exitPopupShown", "true");
      }
    }, 30000);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(timer);
    };
  }, [handleMouseLeave]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await axios.post(`${API}/leads`, {
        email: email,
        source: "exit_intent"
      });
      setIsSubmitted(true);
      localStorage.setItem("exitPopupSubmitted", "true");
      
      // Close popup after showing success
      setTimeout(() => {
        setIsVisible(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to submit email:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      data-testid="exit-intent-popup"
    >
      <div 
        className="relative bg-[#F4F1DE] rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-[#3D405B]/10 hover:bg-[#3D405B]/20 transition-colors z-10"
          data-testid="popup-close-btn"
        >
          <X className="w-4 h-4 text-[#3D405B]" />
        </button>

        {/* Decorative top bar */}
        <div className="h-2 bg-gradient-to-r from-[#E07A5F] via-[#F2CC8F] to-[#81B29A]"></div>

        <div className="p-8 pt-6">
          {!isSubmitted ? (
            <>
              {/* Icon */}
              <div className="w-16 h-16 bg-[#E07A5F]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Gift className="w-8 h-8 text-[#E07A5F]" />
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-bold text-[#3D405B] text-center mb-3">
                Wait! Don't Leave Empty-Handed
              </h3>
              <p className="text-[#3D405B]/70 text-center mb-6">
                Get our <span className="font-semibold text-[#E07A5F]">FREE guide</span> on starting your digital product business + exclusive tips straight to your inbox.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-6 rounded-xl border-2 border-[#3D405B]/10 focus:border-[#E07A5F] bg-white text-[#3D405B] placeholder:text-[#3D405B]/40"
                  data-testid="popup-email-input"
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary rounded-xl px-6 py-6 text-lg font-semibold"
                  data-testid="popup-submit-btn"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Get My Free Guide
                    </>
                  )}
                </Button>
              </form>

              <p className="text-xs text-[#3D405B]/50 text-center mt-4">
                No spam, ever. Unsubscribe anytime.
              </p>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-[#81B29A]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-[#81B29A]" />
              </div>
              <h3 className="text-2xl font-bold text-[#3D405B] mb-2">
                You're In!
              </h3>
              <p className="text-[#3D405B]/70">
                Check your inbox for your free guide. Welcome to the journey!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
