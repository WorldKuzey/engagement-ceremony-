import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "./supabase";
import UploadBox from "./components/UploadBox";

export default function App() {
  const [images, setImages] = useState([]);

  const fetchImages = async () => {
    const { data, error } = await supabase
      .from("photos")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setImages(data.map((item) => item.url));
    }
  };

  useEffect(() => {
    const load = async () => {
      await fetchImages();
    };

    load();

    const channel = supabase
      .channel("photos-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "photos",
        },
        (payload) => {
          const newImage = payload.new.url;
          setImages((prev) => [newImage, ...prev]);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div style={styles.page}>
      {/* HERO */}
      <motion.div style={styles.card}>
        <img src="/couple.png" alt="çift" style={styles.heroImage} />

        <div style={styles.content}>
          <h2 style={styles.title}>Hoş Geldiniz ❤️</h2>

          <p style={styles.text}>
            Nişan törenimize hoş geldiniz. Bu özel günümüzde bizimle olduğunuz
            için çok mutluyuz. Lütfen çektiğiniz tüm fotoğraf ve videoları
            bizimle paylaşın.
          </p>

          <div style={{ marginTop: 20 }}>
            <UploadBox />
          </div>
        </div>
      </motion.div>

      {/* GALLERY */}
      <motion.div style={styles.card}>
        <h3 style={styles.subtitle}>Son Fotoğraflar</h3>

        {images.length === 0 ? (
          <p style={styles.empty}>Henüz fotoğraf yok...</p>
        ) : (
          <div style={styles.grid}>
            {images.map((img, i) => (
              <img key={i} src={img} style={styles.image} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f6f7fb",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 15px",
    fontFamily: "'Inter', sans-serif",
    gap: 20,
  },

  card: {
    width: "100%",
    maxWidth: 650,
    background: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  },

  heroImage: {
    width: "100%",
    height: 420,
    objectFit: "cover",
    objectPosition: "top",
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "600",
    color: "#222",
    fontFamily: "'Playfair Display', serif",
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
    fontFamily: "'Inter', sans-serif",
  },

  text: {
    fontSize: 14,
    lineHeight: "1.7",
    color: "#555",
    fontWeight: "400",
  },

  grid: {
    display: "grid",
    gridTemplateGrid: "repeat(2, 1fr)",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 10,
    padding: 20,
  },

  image: {
    width: "100%",
    height: 150,
    objectFit: "cover",
    borderRadius: 10,
  },

  empty: {
    color: "#888",
    fontSize: 14,
    padding: 20,
  },
};
