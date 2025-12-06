
'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{position: 'sticky', top: 0, zIndex: 50, background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #334155', padding: '1rem 2rem'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Link href="/" style={{fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #0d6efd, #ffc107)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none'}}>PowerBank Hub</Link>
        
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <Link href="/" style={{padding: '0.5rem 1rem', color: '#f1f5f9', textDecoration: 'none', borderRadius: '6px', transition: 'background 0.3s'}}>Home</Link>
          <Link href="/about" style={{padding: '0.5rem 1rem', color: '#f1f5f9', textDecoration: 'none', borderRadius: '6px', transition: 'background 0.3s'}}>About</Link>
          <Link href="/services" style={{padding: '0.5rem 1rem', color: '#f1f5f9', textDecoration: 'none', borderRadius: '6px', transition: 'background 0.3s'}}>Services</Link>
          <Link href="/contact" style={{padding: '0.5rem 1rem', color: '#f1f5f9', textDecoration: 'none', borderRadius: '6px', transition: 'background 0.3s'}}>Contact</Link>
          <Link href="/login" style={{padding: '0.5rem 1.5rem', border: '1px solid #0d6efd', borderRadius: '6px', color: '#0d6efd', textDecoration: 'none', transition: 'all 0.3s'}}>Login</Link>
          <Link href="/signup" style={{padding: '0.5rem 1.5rem', background: '#0d6efd', borderRadius: '6px', color: 'white', textDecoration: 'none', fontWeight: 'bold', transition: 'all 0.3s'}}>Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
