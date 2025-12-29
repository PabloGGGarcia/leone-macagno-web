"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCargando(true);
    const data = new FormData(e.currentTarget);

    try {
      const res = await fetch("https://formspree.io/f/xdaobgaj", {
        method: "POST",
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        setEnviado(true);
      } else {
        alert("Hubo un problema con el envío. Por favor, intenta nuevamente.");
      }
    } catch (err) {
      alert("Error de conexión. Verifica tu internet.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <main style={{ padding: '80px 20px', minHeight: '100vh', backgroundColor: '#fff', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
        
        {/* LOGO DE BARRAS */}
        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', alignItems: 'flex-end', height: '30px', marginBottom: '20px' }}>
            <div style={{ width: '5px', height: '20px', backgroundColor: '#000' }}></div>
            <div style={{ width: '5px', height: '30px', backgroundColor: '#e11d48' }}></div>
            <div style={{ width: '5px', height: '23px', backgroundColor: '#000' }}></div>
        </div>
        
        <h1 style={{ letterSpacing: '4px', fontSize: '1.5rem', marginBottom: '40px', fontWeight: 'bold' }}>CONTACTO</h1>

        {!enviado ? (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              name="nombre" 
              placeholder="Nombre completo" 
              required 
              style={{ padding: '15px', border: '1px solid #ddd', outline: 'none', fontSize: '14px' }} 
            />
            <input 
              name="email" 
              type="email" 
              placeholder="Correo electrónico" 
              required 
              style={{ padding: '15px', border: '1px solid #ddd', outline: 'none', fontSize: '14px' }} 
            />
            {/* NUEVO CAMPO DE TELÉFONO */}
            <input 
              name="telefono" 
              type="tel" 
              placeholder="Teléfono de contacto (Ej: +54 9 11 ...)" 
              required 
              style={{ padding: '15px', border: '1px solid #ddd', outline: 'none', fontSize: '14px' }} 
            />
            <textarea 
              name="mensaje" 
              placeholder="¿En qué proyecto estás interesado?" 
              rows={5} 
              required 
              style={{ padding: '15px', border: '1px solid #ddd', outline: 'none', resize: 'none', fontSize: '14px' }} 
            />
            
            <button 
              type="submit" 
              disabled={cargando}
              style={{ 
                backgroundColor: cargando ? '#666' : '#000', 
                color: '#fff', 
                padding: '15px', 
                fontWeight: 'bold', 
                border: 'none', 
                cursor: cargando ? 'not-allowed' : 'pointer',
                letterSpacing: '2px',
                transition: '0.3s'
              }}
            >
              {cargando ? "ENVIANDO..." : "ENVIAR CONSULTA"}
            </button>
          </form>
        ) : (
          <div style={{ padding: '60px 20px', border: '1px solid #e11d48', backgroundColor: '#fdfdfd' }}>
            <h2 style={{ color: '#e11d48', letterSpacing: '2px', marginBottom: '15px' }}>¡ENVÍO EXITOSO!</h2>
            <p style={{ color: '#666', lineHeight: '1.6', fontSize: '15px' }}>
              Gracias por contactarnos.<br />Un asesor de <strong>Leone & Macagno</strong> revisará tu mensaje y se comunicará contigo a la brevedad.
            </p>
            <button 
              onClick={() => setEnviado(false)}
              style={{ marginTop: '25px', background: 'none', border: 'none', borderBottom: '1px solid #000', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}
            >
              ENVIAR OTRO MENSAJE
            </button>
          </div>
        )}

        <div style={{ marginTop: '50px' }}>
          <Link href="/" style={{ color: '#000', textDecoration: 'none', fontSize: '11px', fontWeight: 'bold', opacity: 0.4, letterSpacing: '1px' }}>
            ← VOLVER AL INICIO
          </Link>
        </div>
      </div>
    </main>
  );
}