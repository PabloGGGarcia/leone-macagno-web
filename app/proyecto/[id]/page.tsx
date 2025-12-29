"use client";
import { useParams } from 'next/navigation';
import Link from 'next/link';

// Definimos qué datos puede tener un proyecto para que no de error
interface Proyecto {
  nombre: string;
  tipo: 'galeria' | 'pdf';
  historia: string;
  detalles: string[];
  fotos?: string[];
  pdfUrl?: string;
  pdfExtra?: string;
}

const detalleProyectos: Record<string, Proyecto> = {
  '1': {
    nombre: "Edificio Beiro I",
    tipo: "galeria",
    fotos: ["/fotos/beiro-1.jpg", "/fotos/beiro-2.jpg"],
    historia: "El Edificio Beiro I es un hito de Leone Macagno en Villa Devoto. Un diseño pensado para maximizar la luz natural y el confort.",
    detalles: ["9 Pisos de categoría", "Unidades de 2, 3 y 4 ambientes", "Piscina y Solarium"]
  },
  '2': {
    nombre: "Edificio Campana I",
    tipo: "pdf",
    pdfUrl: "/fotos/plano-1.pdf",
    pdfExtra: "/fotos/plano-6.pdf",
    historia: "Ubicado en Villa del Parque, Campana I representa nuestra visión de la vivienda moderna con espacios flexibles y conectividad.",
    detalles: ["7 Pisos con diseño exclusivo", "Amplios Balcones", "Local Comercial a metros de Beiro"]
  }
};

export default function ProyectoDetalle() {
  const params = useParams();
  const id = params.id as string;
  const proyecto = detalleProyectos[id];

  if (!proyecto) {
    return (
      <div style={{ padding: "100px", textAlign: "center", fontFamily: "sans-serif" }}>
        <h2>Proyecto no encontrado</h2>
        <Link href="/">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <main style={{ fontFamily: "sans-serif", backgroundColor: "#fff", minHeight: "100vh" }}>
      <nav style={{ padding: "20px", backgroundColor: "#000", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}>← VOLVER</Link>
        <div style={{ letterSpacing: "2px", fontWeight: "bold" }}>LEONE MACAGNO</div>
      </nav>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>
        <h1 style={{ fontSize: "3rem", textTransform: "uppercase", marginBottom: "10px" }}>{proyecto.nombre}</h1>
        <div style={{ height: "5px", width: "80px", backgroundColor: "#e11d48", marginBottom: "40px" }}></div>

        <div style={{ marginBottom: "50px" }}>
          {proyecto.tipo === "galeria" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {proyecto.fotos?.map((foto, index) => (
                <img key={index} src={foto} alt="Vista" style={{ width: "100%", height: "450px", objectFit: "cover", borderRadius: "4px" }} />
              ))}
            </div>
          ) : (
            <div style={{ border: "1px solid #eee", borderRadius: "4px", overflow: "hidden" }}>
              <iframe src={proyecto.pdfUrl} width="100%" height="600px" style={{ border: "none" }}></iframe>
            </div>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "60px" }}>
          <div>
            <h3 style={{ textTransform: "uppercase", letterSpacing: "2px" }}>Historia y Concepto</h3>
            <p style={{ lineHeight: "1.8", color: "#444", fontSize: "1.1rem" }}>{proyecto.historia}</p>
          </div>
          <div style={{ backgroundColor: "#f9f9f9", padding: "30px", borderTop: "4px solid #e11d48" }}>
            <h3 style={{ textTransform: "uppercase", fontSize: "0.9rem", marginBottom: "20px" }}>Ficha Técnica</h3>
            <ul style={{ paddingLeft: "20px", color: "#555", marginBottom: "20px" }}>
              {proyecto.detalles.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            
            {proyecto.tipo === "pdf" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <a href={proyecto.pdfUrl} download style={{ backgroundColor: "#000", color: "#fff", padding: "10px", textAlign: "center", textDecoration: "none", fontWeight: "bold", fontSize: "12px" }}>
                  DESCARGAR PLANO 1
                </a>
                {proyecto.pdfExtra && (
                  <a href={proyecto.pdfExtra} download style={{ backgroundColor: "#333", color: "#fff", padding: "10px", textAlign: "center", textDecoration: "none", fontWeight: "bold", fontSize: "12px" }}>
                    DESCARGAR PLANO 2
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}