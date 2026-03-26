"use client";
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <p 
            className="text-neutral-600 text-sm mb-2"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
          >
            © 2026 MONODE - Pracownia Cukiernicza Sylwii Bały. Wszelkie prawa zastrzeżone.
          </p>
          <p 
            className="text-neutral-500 text-xs flex items-center gap-2"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
          >
            Stworzone z <Heart size={14} className="text-amber-700 fill-amber-700" /> dla miłośników słodkości
          </p>
        </div>
      </div>
    </footer>
  );
}
