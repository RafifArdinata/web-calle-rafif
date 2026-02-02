import Calle from "../assets/calle.webp";
export default function Hero() {
  return (
<>
     <section className="min-h-screen flex items-center bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img src={Calle} alt="Calle" />
        {/* Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Modern <br /> Clothing
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
           Calle hadir buat lo yang pengen tampil simpel tapi tetap punya karakter. 
           Terinspirasi dari gaya hidup urban, setiap koleksi dirancang dengan cutingan clean, bahan nyaman, 
           dan detail yang niat siap dipakai buat aktivitas harian tanpa ribet. Ini bukan sekadar pakaian, 
           tapi cara lo nunjukin identitas dengan gaya yang santai, modern, dan relevan.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
              Shop
            </button>
          </div>
        </div>
        
      </div>
    </section>
</>
    
   
  );
}