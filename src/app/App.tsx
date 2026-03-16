import { ContactSection } from './components/ContactSection'
import { Navigation } from './components/Navigation'
import { ProductCard } from './components/ProductCard'

function App() {
  const hotCoffee = [
    {
      id: 1,
      title: 'Espresso',
      prices: '12,000 - 15,000 som',
      image: 'https://i.pinimg.com/736x/ed/b8/9d/edb89d781d5d69822c19a92e53f3db33.jpg',
    },
    {
      id: 2,
      title: 'Americano',
      prices: '15,000 - 20,000 som',
      image: 'https://i.pinimg.com/736x/9a/26/bb/9a26bbcb064054ec3ac453ae2f83c4f0.jpg',
    },
    {
      id: 3,
      title: 'Cappuccino',
      prices: '15,000 - 23,000 som',
      image: 'https://i.pinimg.com/1200x/2e/af/55/2eaf557bcae8beddbd13a0c3bd1f5f83.jpg',
    },
    {
      id: 4,
      title: 'Latte',
      prices: '15,000 - 20,000 som',
      image: 'https://i.pinimg.com/736x/fb/2f/84/fb2f8488f9db942b319ca22e257b211c.jpg',
    },
    {
      id: 5,
      title: 'Raf',
      prices: '20,000 - 25,000 som',
      image: 'https://i.pinimg.com/736x/2e/69/c5/2e69c59a715de367f19065c079798dad.jpg',
    },
    {
      id: 6,
      title: 'Flat White',
      prices: '20,000 som',
      image: 'https://i.pinimg.com/1200x/85/da/55/85da55528a0c9e9d93dfa72ded21adf6.jpg',
    },
    {
      id: 7,
      title: 'Cacao',
      prices: '15,000 som',
      image: 'https://i.pinimg.com/736x/b1/20/71/b12071546512e3585f0ee10e36ca4dc2.jpg',
    },
  ];

  const teas = [
    {
      id: 1,
      title: 'Bardak Choy',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/1200x/cd/b3/17/cdb3175404d87e88c6be0d97d262e55d.jpg',
    },
    {
      id: 2,
      title: 'Sutli Choy',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/736x/74/41/71/7441710321157a78da56aa22b53cca3d.jpg',
    },
    {
      id: 3,
      title: 'Imbir Choy',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/1200x/b6/7a/84/b67a845fad04aacf200bb2ad53e4acb3.jpg',
    },
    {
      id: 4,
      title: 'Limon Choy',
      prices: '20,000 som',
      image: 'https://i.pinimg.com/1200x/15/95/d0/1595d06fe8e4249e0d000da3b264f086.jpg',
    },
  ];

  const coldDrinks = [
    {
      id: 1,
      title: 'Iced Latte',
      prices: '20,000 som',
      image: 'https://i.pinimg.com/736x/9d/5f/23/9d5f235e5e338a8d4b7826b46d1cb44c.jpg',
    },
    {
      id: 2,
      title: 'Frappe',
      prices: '25,000 som',
      image: 'https://i.pinimg.com/1200x/54/64/43/5464434724a7768a7d41410d98766aad.jpg',
    },
    {
      id: 3,
      title: 'Iced Americano',
      prices: '18,000 som',
      image: 'https://i.pinimg.com/1200x/6a/b6/c8/6ab6c8ddb2b4bedcbf04006a42e00e9c.jpg',
    },
    {
      id: 4,
      title: 'Iced Cappuccino',
      prices: '22,000 som',
      image: 'https://i.pinimg.com/736x/34/84/f3/3484f39c8fc4ae2f7eb69e4be58a2897.jpg',
    },
  ];

  const milkshakes = [
    {
      id: 1,
      title: 'Shokoladnyy',
      prices: '35,000 som',
      image: 'https://i.pinimg.com/736x/ca/57/a0/ca57a06fff117a65d682652338581c26.jpg',
    },
    {
      id: 2,
      title: 'Bananvyyy',
      prices: '35,000 som',
      image: 'https://i.pinimg.com/1200x/c7/68/87/c76887cc112f7e545f228a3e4fb030fb.jpg',
    },
    {
      id: 3,
      title: 'Klubnichnyy',
      prices: '35,000 som',
      image: 'https://i.pinimg.com/1200x/cd/83/3e/cd833ec2d7057b9212e0e65ac2471f4b.jpg',
    },
    {
      id: 4,
      title: 'Snickers',
      prices: '35,000 som',
      image: 'https://i.pinimg.com/736x/6c/95/ca/6c95cac9150300657f919cc43e0514b3.jpg',
    },
    {
      id: 5,
      title: 'Oreo',
      prices: '35,000 som',
      image: 'https://i.pinimg.com/736x/37/b7/1e/37b71e1d1964d32ebb28395c0e0ea900.jpg',
    },
    {
      id: 6,
      title: 'Bounty',
      prices: '35,000 som',
      image: 'https://i.pinimg.com/1200x/8a/c4/40/8ac440dff16223f2ccffd3856fab14ad.jpg',
    },
  ];

  const lemonades = [
    {
      id: 1,
      title: 'Klassicheskiy',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/1200x/79/be/d3/79bed3be37cc4af10b2a6ee6d4590728.jpg',
    },
    {
      id: 2,
      title: 'Klubnika',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/736x/5a/de/75/5ade75847a487479584fd1c7a24b3c9c.jpg',
    },
    {
      id: 3,
      title: 'Kivi',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/736x/6c/f1/4b/6cf14b3974e5702c3ed980e8360a9bb8.jpg',
    },
    {
      id: 4,
      title: 'Mango-Marakuya',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/736x/03/a0/24/03a024755953c84e52bf56b67dbd79ef.jpg',
    },
    {
      id: 5,
      title: 'Malina',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/736x/58/bf/7d/58bf7d52b0e92943ae4df81df3c18903.jpg',
    },
    {
      id: 6,
      title: 'Lesnye Yagody',
      prices: '30,000 som',
      image: 'https://i.pinimg.com/736x/4d/7f/f1/4d7ff14599707c30bc03f2140bfdc610.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1745611274458-bd697adb07c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwY29mZmVlJTIwc2hvcCUyMGludGVyaW9yfGVufDF8fHx8MTc3MTU1NzgyM3ww&ixlib=rb-4.1.0&q=80&w=1080)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <div className="mb-8">
            <div className="w-16 h-[1px] bg-white/60 mx-auto mb-8" />
          </div>
          <h1 
            className="text-6xl md:text-8xl font-light tracking-[0.1em] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            D&S Coffee
          </h1>
          <p className="text-sm md:text-base tracking-[0.3em] uppercase font-light text-white/90 mb-12">
            Artisanal Excellence Since 2024
          </p>
          <div className="w-16 h-[1px] bg-white/60 mx-auto" />
        </div>
      </section>

      {/* About Section - Biz haqimizda */}
      <section id="about" className="py-32 px-6 bg-[#0f0f0f] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#c9a961] mb-4 font-light">
                Our Story
              </p>
              <h2 
                className="text-4xl md:text-6xl font-light tracking-wide mb-8 text-neutral-100"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Biz haqimizda
              </h2>
              <div className="w-16 h-[1px] bg-[#c9a961] mb-8" />
              
              <div className="space-y-6 text-neutral-400 font-light leading-relaxed">
                <p className="text-base">
                  D&S Coffee — bu har bir piyola qahva orqali ajoyib tajriba yaratishga bag'ishlangan premium qahvaxona. Biz dunyoning eng yaxshi qahva donlarini tanlab, ularni murakkab usul bilan tayyorlaymiz.
                </p>
                <p className="text-base">
                  Qahva — bu san'at. Har bir espresso, har bir latte, har bir cappuccino professional baristalarimiz tomonidan diqqat va muhabbat bilan tayyorlanadi. Biz sifat va nafislikka e'tibor beramiz.
                </p>
                <p className="text-base">
                  Bizning maqsadimiz — mehmonlarimizga nafaqat ajoyib ichimlik, balki unutilmas atmosfera va xizmatni taqdim etish. D&S Coffee — bu zamonaviy elegantlik va an'anaviy qahva madaniyatining uyg'unlashuvidir.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src="https://i.pinimg.com/1200x/77/20/9e/77209e1176ea9743998cf835c6410203.jpg"
                    alt="Coffee beans"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className=" aspect-[3/4] overflow-hidden">
                  <img 
                    src="https://i.pinimg.com/736x/46/3f/85/463f85948df7e882aabeb6c1c42d4617.jpg"
                    alt="Barista pouring latte art"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Coffee Section */}
      <section id="hot-coffee" className="py-32 px-6 bg-[#0a0a0a] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4 font-light">
              Our Signature
            </p>
            <h2 
              className="text-4xl md:text-6xl font-light tracking-wide mb-6 text-neutral-100"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Hot Coffee
            </h2>
            <div className="w-16 h-[1px] bg-[#c9a961] mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {hotCoffee.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-[1px] bg-neutral-800" />
      </div>

      {/* Tea Section */}
      <section id="teas" className="py-32 px-6 bg-[#0f0f0f] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4 font-light">
              Hand Selected
            </p>
            <h2 
              className="text-4xl md:text-6xl font-light tracking-wide mb-6 text-neutral-100"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Premium Tea
            </h2>
            <div className="w-16 h-[1px] bg-[#c9a961] mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {teas.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-[1px] bg-neutral-800" />
      </div>

      {/* Cold Drinks Section */}
      <section id="cold-drinks" className="py-32 px-6 bg-[#0a0a0a] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4 font-light">
              Refreshing
            </p>
            <h2 
              className="text-4xl md:text-6xl font-light tracking-wide mb-6 text-neutral-100"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Cold Coffee
            </h2>
            <div className="w-16 h-[1px] bg-[#c9a961] mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {coldDrinks.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-[1px] bg-neutral-800" />
      </div>

      {/* Milkshakes Section */}
      <section id="milkshakes" className="py-32 px-6 bg-[#0f0f0f] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4 font-light">
              Indulgent
            </p>
            <h2 
              className="text-4xl md:text-6xl font-light tracking-wide mb-6 text-neutral-100"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Milkshakes
            </h2>
            <div className="w-16 h-[1px] bg-[#c9a961] mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {milkshakes.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-[1px] bg-neutral-800" />
      </div>

      {/* Lemonades Section */}
      <section id="lemonades" className="py-32 px-6 bg-[#0a0a0a] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4 font-light">
              Fresh & Vibrant
            </p>
            <h2 
              className="text-4xl md:text-6xl font-light tracking-wide mb-6 text-neutral-100"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Lemonades
            </h2>
            <div className="w-16 h-[1px] bg-[#c9a961] mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {lemonades.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-center py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <p 
            className="text-2xl font-light tracking-[0.15em] mb-6 text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            D&S COFFEE
          </p>
          <div className="w-12 h-[1px] bg-neutral-700 mx-auto mb-6" />
          <p className="text-xs tracking-[0.2em] uppercase text-neutral-500 font-light">
            © 2024 All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;