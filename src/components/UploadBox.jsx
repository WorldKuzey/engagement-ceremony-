import { useRef, useState } from "react";
import { supabase } from "../supabase";

export default function UploadBox() {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const openPicker = () => {
    fileInputRef.current.click();
  };

  const uploadPhoto = async () => {
    if (!file) {
      alert("Lütfen bir fotoğraf seçin");
      return;
    }

    try {
      setLoading(true);

      // 1. Cloudinary upload
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "engagement_upload");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dojolbn0k/image/upload",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await res.json();

      if (!data.secure_url) {
        throw new Error("Cloudinary yükleme başarısız");
      }

      const imageUrl = data.secure_url;

      // 2. Save Supabase
      const { error } = await supabase
        .from("photos")
        .insert([{ url: imageUrl }]);

      if (error) throw error;

      // 3. reset
      setFile(null);
      fileInputRef.current.value = "";

      alert("💖 Fotoğraf başarıyla kaydedildi!");
    } catch (err) {
      console.error(err);
      alert("Yükleme başarısız");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* 👇 TEK TEMİZ BUTON */}
      <div style={styles.button} onClick={openPicker}>
        {file ? "Fotoğrafı Yükle" : "Fotoğraf Seç"}
      </div>

      {/* hidden input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => setFile(e.target.files[0])}
        style={{ display: "none" }}
        accept="image/*"
      />

      {file && <p style={styles.fileName}>{file.name}</p>}

      {file && (
        <button onClick={uploadPhoto} style={styles.uploadBtn}>
          {loading ? "Yükleniyor..." : "Yüklemeyi Onayla"}
        </button>
      )}
    </div>
  );
}

/* 🎨 CLEAN UI */
const styles = {
  wrapper: {
    textAlign: "center",
  },

  button: {
    padding: "12px 16px",
    borderRadius: 12,
    background: "#111",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    userSelect: "none",
  },

  fileName: {
    marginTop: 10,
    fontSize: 12,
    color: "#666",
  },

  uploadBtn: {
    marginTop: 10,
    padding: "10px 16px",
    borderRadius: 12,
    border: "none",
    background: "#d4af37",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
