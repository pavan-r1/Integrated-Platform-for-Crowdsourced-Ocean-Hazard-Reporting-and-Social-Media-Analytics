import React, { useRef, useEffect, useState } from 'react';

function SignLanguageCamera() {
  const videoRef = useRef(null);
  const [cameraError, setCameraError] = useState(null);

  useEffect(() => {
    let currentVideoRef = videoRef.current;
    async function enableCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (currentVideoRef) {
          currentVideoRef.srcObject = stream;
        }
      } catch (err) {
        setCameraError('Unable to access camera: ' + err.message);
      }
    }
    enableCamera();
    return () => {
      if (currentVideoRef && currentVideoRef.srcObject) {
        currentVideoRef.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="sign-language-camera">
      <h4>Sign Language Recognition (Camera)</h4>
      {cameraError ? (
        <div className="camera-error">{cameraError}</div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          width={320}
          height={240}
          style={{ borderRadius: '12px', border: '2px solid #eee' }}
        />
      )}
    </div>
  );
}

export default SignLanguageCamera;
