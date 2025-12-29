"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

// --- DATOS DE LOS PROYECTOS ---
const proyectos = [
  {
    id: '1',
    nombre: 'Edificio Beiro I',
    ubicacion: 'Villa Devoto',
    descripcion: 'La síntesis perfecta entre vanguardia y la calidez del barrio. Unidades diseñadas para maximizar la luz y el confort.',
    imagenUrl: '/fotos/beiro-1.jpg', 
  },
  {
    id: '2',
    nombre: 'Edificio Campana I',
    ubicacion: 'Villa del Parque',
    descripcion: 'Espacios flexibles y arquitectura de autor en una ubicación privilegiada. El equilibrio justo entre diseño y funcionalidad.',
    imagenUrl: '/fotos/plano-1.pdf', 
  }
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const playAudio = () => {
      const audio = document.getElementById('bgAudio') as HTMLAudioElement;
      if (audio) audio.play().catch(() => {});
    };
    document.body.addEventListener('click', playAudio, { once: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main style={{ backgroundColor: '#fff', color: '#000', fontFamily: 'serif', scrollBehavior: 'smooth' }}>
      
      {/* NAVBAR */}
      <nav style={{ 
        backgroundColor: scrolled ? '#fff' : 'transparent', 
        color: scrolled ? '#000' : '#fff', 
        padding: '15px 50px', 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        position: 'fixed', top: 0, width: '100%', zIndex: 1000,
        transition: '0.4s all ease',
        borderBottom: scrolled ? '1px solid #ddd' : 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* LOGO SIMBOLICO (Basado en tu imagen) */}
          <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '24px' }}>
            <div style={{ width: '4px', height: '15px', backgroundColor: scrolled ? '#000' : '#fff' }}></div>
            <div style={{ width: '4px', height: '24px', backgroundColor: '#e11d48' }}></div>
            <div style={{ width: '4px', height: '18px', backgroundColor: scrolled ? '#000' : '#fff' }}></div>
          </div>
          <div style={{ fontWeight: 'bold', letterSpacing: '3px', fontSize: '1.2rem', fontFamily: 'sans-serif' }}>LEONE & MACAGNO</div>
        </div>
        
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center', fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', fontFamily: 'sans-serif' }}>
          <a href="#historia" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase' }}>La Marca</a>
          <a href="#proyectos" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase' }}>Proyectos</a>
          <Link href="/contacto" style={{ 
            backgroundColor: scrolled ? '#000' : '#e11d48', 
            color: '#fff', 
            padding: '10px 25px', 
            textDecoration: 'none',
            borderRadius: '2px'
          }}>
            CONTACTO
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: '#000' }}>
        <div style={{ zIndex: 10, textAlign: 'center', color: '#fff' }}>
            {/* LOGO GRANDE CENTRAL */}
            <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', alignItems: 'flex-end', height: '60px', marginBottom: '30px' }}>
                <div style={{ width: '8px', height: '40px', backgroundColor: '#fff' }}></div>
                <div style={{ width: '8px', height: '60px', backgroundColor: '#e11d48' }}></div>
                <div style={{ width: '8px', height: '45px', backgroundColor: '#fff' }}></div>
            </div>
          <h1 style={{ fontSize: '4.5rem', fontWeight: 'bold', letterSpacing: '12px', margin: 0, fontFamily: 'sans-serif' }}>LEONE & MACAGNO</h1>
          <div style={{ width: '100px', height: '2px', backgroundColor: '#e11d48', margin: '20px auto' }}></div>
          <p style={{ letterSpacing: '6px', opacity: '0.9', fontSize: '1rem', textTransform: 'uppercase' }}>Desarrolla y Construye</p>
          <div style={{ marginTop: '40px', fontSize: '10px', letterSpacing: '4px', opacity: 0.6 }}>SCROLL PARA EXPLORAR</div>
        </div>
      </header>

      {/* SECCIÓN HISTORIA */}
      <section id="historia" style={{ padding: '120px 50px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', maxWidth: '1300px', margin: '0 auto', alignItems: 'center' }}>
        <div style={{ height: '650px', boxShadow: '20px 20px 0px #f4f4f4' }}>
          <img src="/fotos/beiro-1.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Arquitectura Leone Macagno" />
        </div>
        <div>
          <span style={{ color: '#e11d48', fontWeight: 'bold', letterSpacing: '3px', fontSize: '12px' }}>VILLA DEVOTO</span>
          <h2 style={{ fontSize: '3rem', fontWeight: 'normal', letterSpacing: '2px', margin: '20px 0', fontFamily: 'sans-serif' }}>Nuestra Marca</h2>
          <p style={{ lineHeight: '2.2', color: '#444', fontSize: '1.1rem', textAlign: 'justify' }}>
            Hace cuatro años, la visión compartida de tres desarrolladores se transformó en un proyecto con un propósito claro: redefinir el estándar de la construcción urbana desde la autenticidad y el respeto por el entorno.
            <br /><br />
            Entendiendo que Villa Devoto es mucho más que coordenadas —es su arboleda, su tranquilidad y su historia—, decidimos que cada estructura debía ser un tributo a esa identidad, fusionando la solidez constructiva con el diseño contemporáneo.
          </p>
        </div>
      </section>

      {/* SECCIÓN PROYECTOS */}
      <section id="proyectos" style={{ backgroundColor: '#000', color: '#fff', padding: '120px 50px' }}>
        <div style={{ textAlign: 'center', marginBottom: '100px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '8px', fontFamily: 'sans-serif' }}>PROYECTOS</h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: '#e11d48', margin: '20px auto' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '60px', maxWidth: '1400px', margin: '0 auto' }}>
          {proyectos.map((p) => (
            <div key={p.id} style={{ border: '1px solid #333', padding: '20px', transition: '0.3s' }}>
              <div style={{ height: '400px', marginBottom: '30px', position: 'relative' }}>
                {p.imagenUrl.endsWith('.pdf') ? (
                  <iframe src={p.imagenUrl + "#toolbar=0"} width="100%" height="100%" style={{ border: 'none' }} />
                ) : (
                  <img src={p.imagenUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                )}
              </div>
              <span style={{ color: '#e11d48', fontWeight: 'bold', fontSize: '12px', letterSpacing: '2px' }}>{p.ubicacion}</span>
              <h3 style={{ fontSize: '1.8rem', margin: '15px 0', letterSpacing: '1px', fontFamily: 'sans-serif' }}>{p.nombre}</h3>
              <p style={{ color: '#aaa', lineHeight: '1.8', marginBottom: '30px', height: '60px', overflow: 'hidden' }}>{p.descripcion}</p>
              <Link href={`/proyecto/${p.id}`} style={{ 
                display: 'inline-block',
                backgroundColor: '#e11d48', 
                color: '#fff', 
                textDecoration: 'none', 
                padding: '12px 35px', 
                fontSize: '12px', 
                fontWeight: 'bold',
                letterSpacing: '1px'
              }}>
                VER DETALLES
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* BOTÓN WHATSAPP */}
      <a 
        href="https://wa.me/54911XXXXXXXX" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{ position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#25D366', color: '#fff', width: '60px', height: '60px', borderRadius: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(0,0,0,0.4)', zIndex: 2000, textDecoration: 'none', fontSize: '28px' }}
      >
        📱
      </a>

      {/* AUDIO */}
      <audio id="bgAudio" loop>
        <source src="/audio/musica.mp3" type="audio/mpeg" />
      </audio>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#fff', padding: '100px 50px', textAlign: 'center', borderTop: '1px solid #eee' }}>
        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', alignItems: 'flex-end', height: '30px', marginBottom: '20px' }}>
            <div style={{ width: '5px', height: '20px', backgroundColor: '#000' }}></div>
            <div style={{ width: '5px', height: '30px', backgroundColor: '#e11d48' }}></div>
            <div style={{ width: '5px', height: '23px', backgroundColor: '#000' }}></div>
        </div>
        <div style={{ fontWeight: 'bold', letterSpacing: '6px', fontSize: '1.4rem', marginBottom: '20px', fontFamily: 'sans-serif' }}>LEONE & MACAGNO</div>
        <div style={{ marginBottom: '40px', fontSize: '13px', color: '#666', letterSpacing: '1px' }}>
          <p>VILLA DEVOTO — BUENOS AIRES</p>
          <p style={{ margin: '10px 0' }}>INFO@LEONEMACAGNO.COM</p>
        </div>
        <div style={{ opacity: 0.3, fontSize: '10px', letterSpacing: '2px' }}>© 2025 TODOS LOS DERECHOS RESERVADOS</div>
      </footer>
    </main>
  );
}