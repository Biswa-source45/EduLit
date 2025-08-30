import React, { useRef, useEffect } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import { db } from "./firebase/firebase"; 
import { addDoc, collection } from "firebase/firestore";

function SnapshotCloudinary() {
  const webcamRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (webcamRef.current) {
        const imageSrc = webcamRef.current.getScreenshot();

        if (imageSrc) {
          try {
            // Upload snapshot to Cloudinary
            const formData = new FormData();
            formData.append("file", imageSrc);
            formData.append("upload_preset", "exam_snapshots"); // 👈 use your Cloudinary preset

            const response = await axios.post(
              "https://api.cloudinary.com/v1_1/dgfsn7xab/image/upload", // 👈 use your Cloud name
              formData
            );

            const imageUrl = response.data.secure_url; // ✅ permanent link
            console.log("✅ Uploaded:", imageUrl);

            // Store ONLY imageUrl in Firestore
            await addDoc(collection(db, "snapshots"), {
              imageUrl,
              timestamp: new Date(),
            });

          } catch (err) {
            console.error("❌ Error uploading snapshot:", err);
          }
        }
      }
    }, 5000); // take snapshot every 5 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-4 p-6">
      <Webcam
        ref={webcamRef}
        audio={false}
        screenshotFormat="image/jpeg"
        className="rounded-lg border-2 border-gray-400 w-64 h-48"
      />
      <p className="text-sm text-gray-600">
        Uploading snapshot URLs to Firestore every 5 seconds...
      </p>
    </div>
  );
}

export default SnapshotCloudinary;
