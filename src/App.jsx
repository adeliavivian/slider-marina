import { useState } from 'react'
import './App.css'
import suedAlien1 from './assets/sued-alien-1.avif'
import LogoF1 from './assets/F1-logo-1.png'
import LogoInsta from './assets/instagram.svg'
import LogoDiscord from './assets/discord.svg'
import LogoWhats from './assets/whatsapp.svg'
import Slider1 from './assets/slider1.jpg'
import Slider2 from './assets/slider2.jpg'
import Slider3 from './assets/slider3.jpg'
import Slider4 from './assets/slider4.jpg'
import Camisa from './assets/ferrari-F1.webp'
import Capacete from './assets/capacete-f1.webp'
import Funko from './assets/funko-F1.webp'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          {/* Aqui fica o SLIDER */}  
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="" />
            </SwiperSlide>
            <SwiperSlide>
             <img src={Slider4} alt="" />
            </SwiperSlide>
            ...
          </Swiper>
        </header>
        <section className="produtos">
          
          {/* Card 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Camisa} alt="" className="img-card"/>
              <h2>Camiseta Equipe Ferrari F1 2025</h2>
              <p className="desc">Linda camiseta Equipe Ferrari de Fórmula 1 2025, opções em DryFit ou algodão, você escolhe! Tamanhos PlusSize</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (400)</p>
              <p className="preco">R$ 104,99</p>
              <p className="off">- 7%</p>
            </div>
          </a>

          {/* Card 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Capacete} alt="" className="img-card"/>
              <h2>Capacete Ferrari F1 Charles Leclerc 2024 Escala 1/2 Bell</h2>
              <p className="desc">Capacete Ferrari F1 Charles Leclerc,Temporada de 2024</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (477)</p>
              <p className="preco">R$ 2.000,00</p>
              <p className="off">- 4%</p>
            </div>
          </a>

          {/* Card 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Funko} alt="" className="img-card"/>
              <h2>Funko Pop Ayrton Senna 11</h2>
              <p className="desc">Boneco Formula 1 Ayrton Senna McLaren Pop Funko 11</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (500)</p>
              <p className="preco">R$ 1.349,00</p>
              <p className="off">- 5%</p>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/WKLMXlodrHw?autoplay=1&mute=1&controls=0&loop=1&playlist=WKLMXlodrHw&modestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>

        <footer>

          <img src={LogoF1} alt="" className="logo-footer" />

          <div className="social-footer">
            <div className="icon-social">
              <a href="https://www.instagram.com/f1/?hl=pt" target="_blank">
                <img src={LogoInsta} alt="" className="instagram" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://discord.com/invite/f1" target="_blank">
                <img src={LogoDiscord} alt="" className="discord" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://web.whatsapp.com/" target="_blank">
                <img src={LogoWhats} alt="" className="whatsapp" />
              </a>
            </div>
          </div>

          <p className="txt-footer">
          Fórmula 1 é a categoria mais avançada do esporte a motor e é regulamentada pela Federação Internacional de Automobilismo
          </p>

        </footer>
      </main>
    </>
  )
}

export default App
