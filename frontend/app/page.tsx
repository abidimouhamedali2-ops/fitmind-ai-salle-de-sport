'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// Intersection Observer Hook for scroll animations
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

// Animated Counter Component
function AnimatedCounter({ target, duration = 2000, suffix = '' }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView();

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouse);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  // Section refs for scroll animations
  const heroRef = useInView(0.2);
  const featuresRef = useInView(0.1);
  const statsRef = useInView(0.2);
  const ctaRef = useInView(0.2);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0f0f2f 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      overflowX: 'hidden'
    }}>
      {/* Advanced Global Styles */}
      <style jsx global>{`
        @keyframes fadeUp {
          from { 
            opacity: 0; 
            transform: translateY(40px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInLeft {
          from { 
            opacity: 0; 
            transform: translateX(-60px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }
        
        @keyframes slideInRight {
          from { 
            opacity: 0; 
            transform: translateX(60px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }
        
        @keyframes scaleUp {
          from { 
            opacity: 0; 
            transform: scale(0.85); 
          }
          to { 
            opacity: 1; 
            transform: scale(1); 
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-15px) rotate(2deg); }
          50% { transform: translateY(-8px) rotate(0deg); }
          75% { transform: translateY(-20px) rotate(-2deg); }
        }
        
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 0 0 rgba(255,107,53,0.4);
          }
          50% { 
            transform: scale(1.03); 
            box-shadow: 0 0 0 20px rgba(255,107,53,0);
          }
        }
        
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes rotate3d {
          0% { transform: perspective(1000px) rotateY(0deg); }
          100% { transform: perspective(1000px) rotateY(360deg); }
        }
        
        @keyframes borderGlow {
          0%, 100% { 
            border-color: rgba(255,107,53,0.3);
            box-shadow: 0 0 20px rgba(255,107,53,0.1);
          }
          50% { 
            border-color: rgba(247,37,133,0.5);
            box-shadow: 0 0 40px rgba(247,37,133,0.2);
          }
        }
        
        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }
        
        @keyframes blink {
          50% { opacity: 0; }
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(255,107,53,0.5) rgba(0,0,0,0.3);
        }
        *::-webkit-scrollbar { width: 8px; }
        *::-webkit-scrollbar-track { background: rgba(0,0,0,0.3); }
        *::-webkit-scrollbar-thumb { 
          background: linear-gradient(135deg, #ff6b35, #f72585);
          border-radius: 4px; 
        }
        
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Animated Background with Parallax */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {/* Mouse-following gradient */}
        <div style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          left: mousePos.x - 300,
          top: mousePos.y - 300,
          transition: 'left 0.5s ease-out, top 0.5s ease-out',
          opacity: mounted ? 1 : 0
        }} />

        {/* Parallax orbs */}
        <div style={{
          position: 'absolute',
          top: '5%',
          left: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'float 12s ease-in-out infinite',
          transform: `translateY(${scrollY * 0.15}px)`
        }} />
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '0%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(247,37,133,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float 15s ease-in-out infinite reverse',
          transform: `translateY(${scrollY * -0.1}px)`
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '20%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,188,212,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float 18s ease-in-out infinite',
          transform: `translateY(${scrollY * 0.08}px)`
        }} />

        {/* Grid pattern */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          opacity: 0.5
        }} />
      </div>

      {/* Header with scroll effect */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: `rgba(10,10,26,${Math.min(scrollY / 80, 0.95)})`,
        backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
        borderBottom: scrollY > 50 ? '1px solid rgba(255,255,255,0.08)' : 'none',
        padding: '20px 50px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.4s ease'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          animation: mounted ? 'slideInLeft 0.8s ease-out' : 'none'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(135deg, #ff6b35, #f72585)',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '24px',
            boxShadow: '0 8px 25px rgba(255,107,53,0.35)',
            animation: 'pulse 3s ease-in-out infinite'
          }}>F</div>
          <span style={{ fontSize: '26px', fontWeight: 'bold' }}>
            FitMind<span style={{
              background: 'linear-gradient(135deg, #ff6b35, #f72585)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>AI</span>
          </span>
        </div>

        <nav style={{
          display: 'flex',
          gap: '40px',
          animation: mounted ? 'fadeIn 0.8s ease-out 0.2s both' : 'none'
        }}>
          {[
            { label: 'Plateforme', href: '/platform' },
            { label: 'Solutions', href: '/features' },
            { label: 'Tarifs', href: '/pricing' },
            { label: 'Contact', href: '/contact' }
          ].map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              style={{
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: '500',
                position: 'relative',
                padding: '8px 0',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = 'white';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{
          display: 'flex',
          gap: '16px',
          animation: mounted ? 'slideInRight 0.8s ease-out' : 'none'
        }}>
          <Link href="/login" style={{
            padding: '12px 24px',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.2)',
            fontSize: '15px',
            fontWeight: '500',
            transition: 'all 0.3s ease',
            background: 'transparent'
          }}>
            Connexion
          </Link>
          <Link href="/register-unified" style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #ff6b35, #f72585)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '12px',
            fontWeight: 'bold',
            fontSize: '15px',
            boxShadow: '0 6px 20px rgba(255,107,53,0.35)',
            transition: 'all 0.3s ease'
          }}>
            Commencer →
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section
        ref={heroRef.ref}
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '140px 50px 80px',
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Announcement Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 24px',
          background: 'rgba(255,107,53,0.1)',
          borderRadius: '50px',
          marginBottom: '35px',
          border: '1px solid rgba(255,107,53,0.2)',
          animation: heroRef.isInView ? 'scaleUp 0.6s ease-out' : 'none',
          opacity: heroRef.isInView ? 1 : 0
        }}>
          <span style={{
            fontSize: '18px',
            animation: 'float 2s ease-in-out infinite'
          }}>✨</span>
          <span style={{ color: '#ff6b35', fontWeight: '500' }}>Coach IA 3.0 disponible</span>
          <span style={{
            width: '10px',
            height: '10px',
            background: '#4ade80',
            borderRadius: '50%',
            boxShadow: '0 0 10px #4ade80'
          }} />
          <span style={{ color: '#4ade80', fontWeight: '500' }}>Actif</span>
        </div>

        {/* Main Headline */}
        <h1 style={{
          fontSize: '80px',
          fontWeight: 'bold',
          marginBottom: '28px',
          lineHeight: '1.05',
          animation: heroRef.isInView ? 'fadeUp 0.8s ease-out 0.1s both' : 'none'
        }}>
          Transformez<br />
          <span style={{
            background: 'linear-gradient(135deg, #ff6b35, #f72585, #ff6b35)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'gradientFlow 4s ease-in-out infinite'
          }}>Votre Fitness</span>
        </h1>

        <p style={{
          fontSize: '22px',
          color: 'rgba(255,255,255,0.7)',
          maxWidth: '700px',
          marginBottom: '45px',
          lineHeight: '1.7',
          animation: heroRef.isInView ? 'fadeUp 0.8s ease-out 0.2s both' : 'none'
        }}>
          L'alliance parfaite entre expertise humaine et intelligence artificielle
          pour des résultats exceptionnels. <span style={{
            color: '#ff6b35',
            fontWeight: 'bold'
          }}>10x plus rapide</span> que les méthodes traditionnelles.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '20px',
          animation: heroRef.isInView ? 'fadeUp 0.8s ease-out 0.3s both' : 'none'
        }}>
          <Link href="/register-unified" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '20px 40px',
            background: 'linear-gradient(135deg, #ff6b35, #f72585)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '18px',
            boxShadow: '0 15px 45px rgba(255,107,53,0.4)',
            animation: 'pulse 3s ease-in-out infinite',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <span style={{ position: 'relative', zIndex: 1 }}>Commencer gratuitement</span>
            <span style={{ position: 'relative', zIndex: 1, fontSize: '20px' }}>→</span>
          </Link>

          <Link href="/demo" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '20px 40px',
            background: 'rgba(255,255,255,0.08)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '18px',
            border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease'
          }}>
            <span style={{ fontSize: '20px' }}>▶</span>
            Voir la démo
          </Link>
        </div>

        {/* Trust badges */}
        <div style={{
          display: 'flex',
          gap: '35px',
          marginTop: '60px',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '15px',
          animation: heroRef.isInView ? 'fadeUp 0.8s ease-out 0.4s both' : 'none'
        }}>
          {['✓ Aucune carte bancaire', '✓ Essai 14 jours', '✓ 10,000+ utilisateurs'].map((text, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {text}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'float 2s ease-in-out infinite',
          opacity: 0.5
        }}>
          <div style={{
            width: '30px',
            height: '50px',
            borderRadius: '15px',
            border: '2px solid rgba(255,255,255,0.3)',
            position: 'relative'
          }}>
            <div style={{
              width: '6px',
              height: '12px',
              background: 'white',
              borderRadius: '3px',
              position: 'absolute',
              top: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              animation: 'fadeUp 1.5s ease-in-out infinite'
            }} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        ref={featuresRef.ref}
        style={{
          padding: '100px 50px',
          background: 'rgba(0,0,0,0.3)',
          position: 'relative',
          zIndex: 1
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '48px',
            marginBottom: '20px',
            animation: featuresRef.isInView ? 'fadeUp 0.8s ease-out' : 'none',
            opacity: featuresRef.isInView ? 1 : 0
          }}>
            La Puissance de l'IA <span style={{ color: '#ff6b35' }}>Au Service</span>
          </h2>
          <p style={{
            textAlign: 'center',
            color: 'rgba(255,255,255,0.6)',
            fontSize: '18px',
            marginBottom: '70px',
            animation: featuresRef.isInView ? 'fadeUp 0.8s ease-out 0.1s both' : 'none'
          }}>
            Une technologie de pointe pour transformer votre expérience fitness
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px'
          }}>
            {[
              { icon: '🧠', title: 'Coach IA Avancé', desc: 'Intelligence artificielle qui apprend vos préférences et s\'adapte continuellement à votre progression', color: '#00bcd4', delay: 0 },
              { icon: '🎯', title: 'Programmes Sur Mesure', desc: 'Plans d\'entraînement personnalisés générés en temps réel selon vos objectifs spécifiques', color: '#f72585', delay: 0.1 },
              { icon: '❤️', title: 'Suivi Santé 360°', desc: 'Monitoring complet de vos performances, récupération et bien-être global', color: '#e91e63', delay: 0.2 },
              { icon: '⚡', title: 'Résultats Accélérés', desc: 'Optimisation en temps réel pour atteindre vos objectifs 3x plus rapidement', color: '#ff9800', delay: 0.3 },
              { icon: '👥', title: 'Communauté Active', desc: 'Rejoignez 10,000+ athlètes motivés pour partager et progresser ensemble', color: '#9c27b0', delay: 0.4 },
              { icon: '🌍', title: 'Accessibilité Totale', desc: 'Disponible 24/7 sur tous vos appareils, où que vous soyez', color: '#4caf50', delay: 0.5 }
            ].map((feature, i) => (
              <div
                key={i}
                style={{
                  padding: '35px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '24px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  animation: featuresRef.isInView
                    ? `${i % 2 === 0 ? 'slideInLeft' : 'slideInRight'} 0.7s ease-out ${feature.delay}s both`
                    : 'none',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                  e.currentTarget.style.boxShadow = `0 25px 50px ${feature.color}20`;
                  e.currentTarget.style.borderColor = `${feature.color}40`;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              >
                <div style={{
                  fontSize: '48px',
                  marginBottom: '20px',
                  display: 'inline-block',
                  animation: 'float 4s ease-in-out infinite',
                  animationDelay: `${i * 0.2}s`
                }}>{feature.icon}</div>
                <h3 style={{ fontSize: '22px', marginBottom: '12px', fontWeight: '600' }}>{feature.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Counters */}
      <section
        ref={statsRef.ref}
        style={{
          padding: '100px 50px',
          position: 'relative',
          zIndex: 1
        }}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '35px',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {[
            { value: 10000, suffix: '+', label: 'Utilisateurs Actifs', color: '#ff6b35' },
            { value: 500, suffix: '+', label: 'Coachs Certifiés', color: '#f72585' },
            { value: 98, suffix: '%', label: 'Satisfaction Client', color: '#00bcd4' },
            { value: 24, suffix: '/7', label: 'Support IA Disponible', color: '#9c27b0' }
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                textAlign: 'center',
                padding: '40px 25px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '24px',
                border: '1px solid rgba(255,255,255,0.08)',
                animation: statsRef.isInView ? `scaleUp 0.6s ease-out ${i * 0.1}s both` : 'none',
                transition: 'all 0.4s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.borderColor = stat.color;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              }}
            >
              <div style={{
                fontSize: '52px',
                fontWeight: 'bold',
                background: `linear-gradient(135deg, ${stat.color}, #f72585)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '10px'
              }}>
                {statsRef.isInView && <AnimatedCounter target={stat.value} suffix={stat.suffix} />}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef.ref}
        style={{
          textAlign: 'center',
          padding: '120px 50px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(255,107,53,0.08) 50%, transparent 100%)',
          position: 'relative',
          zIndex: 1
        }}
      >
        <div style={{
          animation: ctaRef.isInView ? 'scaleUp 0.8s ease-out' : 'none',
          opacity: ctaRef.isInView ? 1 : 0
        }}>
          <div style={{
            fontSize: '70px',
            marginBottom: '30px',
            animation: 'float 4s ease-in-out infinite'
          }}>🚀</div>
          <h2 style={{ fontSize: '52px', marginBottom: '25px', fontWeight: 'bold' }}>
            Prêt à <span style={{
              background: 'linear-gradient(135deg, #ff6b35, #f72585)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Transformer</span> Votre Vie ?
          </h2>
          <p style={{
            fontSize: '20px',
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '45px',
            maxWidth: '700px',
            margin: '0 auto 45px',
            lineHeight: '1.7'
          }}>
            Rejoignez des milliers d'athlètes qui atteignent leurs objectifs avec notre
            technologie de coaching IA révolutionnaire
          </p>
          <Link href="/register-unified" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '22px 50px',
            background: 'linear-gradient(135deg, #ff6b35, #f72585)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '20px',
            boxShadow: '0 20px 50px rgba(255,107,53,0.4)',
            animation: 'pulse 3s ease-in-out infinite, borderGlow 3s ease-in-out infinite',
            transition: 'all 0.3s ease'
          }}>
            Commencer Gratuitement
            <span style={{ fontSize: '22px' }}>→</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '80px 50px 40px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          maxWidth: '1200px',
          margin: '0 auto 50px'
        }}>
          <div style={{ maxWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{
                width: '45px',
                height: '45px',
                background: 'linear-gradient(135deg, #ff6b35, #f72585)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '20px'
              }}>F</div>
              <span style={{ fontSize: '22px', fontWeight: 'bold' }}>
                FitMind<span style={{ color: '#ff6b35' }}>AI</span>
              </span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>
              La plateforme de coaching fitness qui allie expertise humaine et intelligence artificielle
              pour des résultats exceptionnels.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '80px' }}>
            {[
              {
                title: 'Produit', links: [
                  { label: 'Fonctionnalités', href: '/features' },
                  { label: 'Tarifs', href: '/pricing' },
                  { label: 'Demo', href: '/demo' },
                  { label: 'API', href: '/api' }
                ]
              },
              {
                title: 'Support', links: [
                  { label: 'Contact', href: '/contact' },
                  { label: 'Centre d\'aide', href: '/help' },
                  { label: 'Confidentialité', href: '/privacy' },
                  { label: 'CGU', href: '/terms' }
                ]
              }
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ marginBottom: '20px', fontWeight: '600' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {col.links.map((link, j) => (
                    <Link
                      key={j}
                      href={link.href}
                      style={{
                        color: 'rgba(255,255,255,0.5)',
                        textDecoration: 'none',
                        transition: 'color 0.3s ease'
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          paddingTop: '30px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          color: 'rgba(255,255,255,0.4)'
        }}>
          © 2024 FitMind AI. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}
