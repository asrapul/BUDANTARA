'use client';

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import tongkonan from '../tongkonan.jpg'
import boyang from '../boyang.jpeg'
import pakkarena from '../pakkarena.png'
import pagellu from '../pagellu.jpg'

export default function SulawesiPage() {
  return (
    <div className="min-h-screen bg-[#FFF8E1] p-0 m-0">
      {/* Header dengan motif batik/ukiran Toraja */}
      <div className="bg-[#8B4513] py-4 px-8 border-b-4 border-[#FFD700] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
        <h1 className="text-4xl font-bold text-center text-[#FFD700] drop-shadow-lg relative z-10">Pesona Budaya Sulawesi</h1>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Pengantar dengan motif dekoratif */}
        <div className="bg-[#F5DEB3] rounded-lg p-8 mb-10 border-2 border-[#CD853F] relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#CD853F]"></div>
          <div className="absolute bottom-0 left-0 w-full h-2 bg-[#CD853F]"></div>
          <div className="absolute left-0 top-0 w-2 h-full bg-[#CD853F]"></div>
          <div className="absolute right-0 top-0 w-2 h-full bg-[#CD853F]"></div>
          
          <h2 className="text-3xl font-semibold mb-4 text-[#8B4513] text-center">Kekayaan Budaya Sulawesi</h2>
          <p className="mb-4 text-[#5D4037]">
            Sulawesi memiliki beragam budaya yang kaya dan unik, terbentang dari suku Bugis, Makassar, Toraja, Minahasa, 
            hingga Gorontalo. Setiap suku memiliki keunikannya tersendiri dalam hal adat istiadat, bahasa, 
            pakaian tradisional, arsitektur, dan seni.
          </p>
          <p className="text-[#5D4037]">
            Toraja dikenal dengan upacara pemakaman yang megah, rumah adat Tongkonan, dan ukiran-ukiran indah. 
            Sementara itu, Bugis-Makassar terkenal dengan perahu Pinisi dan epik I La Galigo yang diakui UNESCO.
          </p>
        </div>

        {/* Bagian Rumah Adat */}
        <h2 className="text-3xl font-bold mb-6 text-[#8B4513] border-b-2 border-[#CD853F] pb-2">Rumah Adat Sulawesi</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Rumah Adat 1 */}
          <div className="bg-white rounded-lg overflow-hidden border-2 border-[#CD853F] shadow-lg">
            <div className="h-64 bg-gray-200 relative">
              {/* Gambar rumah adat Tongkonan */}
              <Image 
                src={tongkonan} 
                alt="Rumah Adat Tongkonan (Toraja)" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-[#8B4513] mb-2">Tongkonan - Toraja</h3>
              <p className="text-gray-700">
                Rumah adat Tongkonan memiliki bentuk yang khas dengan atap melengkung menyerupai perahu. 
                Bangunan ini memiliki ukiran-ukiran indah dengan makna filosofis mendalam dan merupakan 
                simbol status sosial bagi masyarakat Toraja.
              </p>
            </div>
          </div>
          
          {/* Rumah Adat 2 */}
          <div className="bg-white rounded-lg overflow-hidden border-2 border-[#CD853F] shadow-lg">
            <div className="h-64 bg-gray-200 relative">
              {/* Placeholder untuk gambar rumah adat */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Image 
                src={boyang} 
                alt="Rumah Adat Tongkonan (Toraja)" 
                fill 
                className="object-cover"
              />
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-[#8B4513] mb-2">Boyang - Bugis</h3>
              <p className="text-gray-700">
                Rumah panggung tradisional suku Bugis ini dibangun dengan kayu ulin yang tahan lama. 
                Memiliki bentuk persegi panjang dengan tiga bagian utama: bagian atas (loteng), 
                bagian tengah (tempat tinggal), dan bagian bawah (untuk menyimpan peralatan).
              </p>
            </div>
          </div>
        </div>

        {/* Bagian Tarian Tradisional */}
        <h2 className="text-3xl font-bold mb-6 text-[#8B4513] border-b-2 border-[#CD853F] pb-2">Tarian Tradisional</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Tarian 1 */}
          <div className="bg-white rounded-lg overflow-hidden border-2 border-[#CD853F] shadow-lg">
            <div className="h-64 bg-gray-200 relative">
              {/* Placeholder untuk gambar tarian */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Image 
                src={pakkarena} 
                alt="Rumah Adat Tongkonan (Toraja)" 
                fill 
                className="object-cover"
              />
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-[#8B4513] mb-2">Tari Pakarena - Makassar</h3>
              <p className="text-gray-700">
                Tari Pakarena merupakan tarian klasik yang berasal dari Gowa, Sulawesi Selatan. 
                Gerakan tarian ini sangat lembut dan anggun, menyimbolkan kesopanan dan kehalusan 
                budi perempuan Makassar. Biasanya ditampilkan dalam upacara adat dan pernikahan.
              </p>
            </div>
          </div>
          
          {/* Tarian 2 */}
          <div className="bg-white rounded-lg overflow-hidden border-2 border-[#CD853F] shadow-lg">
            <div className="h-64 bg-gray-200 relative">
              {/* Placeholder untuk gambar tarian */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Image 
                src={pagellu} 
                alt="Rumah Adat Tongkonan (Toraja)" 
                fill 
                className="object-cover"
              />
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-[#8B4513] mb-2">Tari Ma'gellu - Toraja</h3>
              <p className="text-gray-700">
                Tari Ma'gellu adalah tarian tradisional dari Toraja yang biasanya ditampilkan 
                pada upacara Rambu Solo' dan Rambu Tuka'. Penarinya mengenakan pakaian tradisional 
                dan perhiasan khas Toraja, dengan gerakan yang menyimbolkan kegembiraan.
              </p>
            </div>
          </div>
        </div>

        {/* Tombol Kembali */}
        <div className="mt-10 pb-8 text-center">
          <Link href="/" className="bg-[#8B4513] hover:bg-[#6B3E11] text-[#FFD700] font-bold py-3 px-8 rounded-lg border-2 border-[#FFD700] shadow-lg transition-all">
            Kembali ke Peta Indonesia
          </Link>
        </div>
      </div>
    </div>
  )
}
