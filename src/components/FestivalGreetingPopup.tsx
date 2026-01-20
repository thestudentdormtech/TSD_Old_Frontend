import React, { useEffect } from "react";
import FestivalEffects from "./FestivalEffects";
import useFestivalSound from "../hooks/useFestivalSound";

interface Props {
  imageUrl: string;
  animation?: "snow" | "fireworks" | "none";
  soundUrl?: string;
  onClose: () => void;
}

const FestivalGreetingPopup: React.FC<Props> = ({
  imageUrl,
  animation = "none",
  soundUrl,
  onClose,
}) => {
  const { play, stop } = useFestivalSound(soundUrl);

  0.
  0.
  useEffect(() => {
    if (soundUrl) play();
    return () => stop();
  }, [soundUrl]);

  return (
    <>
      <FestivalEffects type={animation} />

      <div
        style={{
          position: "fixed",
          inset: 0,
        //    background: "rgba(0,0,0,0.55)",
        //   backdropFilter: "blur(4px)", 
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2000,
          padding: "10px",
          animation: "fadeIn 0.4s ease-out",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "90%",
            maxWidth: "480px",     // SMALLER WIDTH
            maxHeight: "920vh",     // REDUCED HEIGHT
            overflowY: "auto",
            borderRadius: "12px",
            background: "white",
            boxShadow: "0 8px 28px rgba(0,0,0,0.35)",
            animation: "popupShow 0.35s ease-out",
          }}
        >
          <button
            onClick={() => {
              stop();
              onClose();
            }}
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "rgba(0,0,0,0.65)",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              zIndex: 50,
              fontSize: "16px",
              lineHeight: "28px",
            }}
          >
            ✕
          </button>

          <img
            src={imageUrl}
            alt="Festival Greeting"
            style={{
              width: "100%",
              display: "block",
              borderRadius: "10px",
               opacity: 0.9, 
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes popupShow {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
};

export default FestivalGreetingPopup;
