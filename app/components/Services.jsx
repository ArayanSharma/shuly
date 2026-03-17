"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"

const services = [
  { title: "App Development", image: "/Service1.webp" },
  { title: "Web Development", image: "/Service2.webp" },
  { title: "Dedicated Developers", image: "/Service3.webp" },
  { title: "IOT & Wearables", image: "/Service4.webp" }
]

export default function Services() {
  return (
    <section className="section" style={{ background: '#f9fafb' }}>
      <div className="container">
        <div className="section-title">
          <h2>Our Services</h2>
          <p>
            Innovative IT solutions delivered by experienced developers and consultants for business
            transformation and growth.
          </p>
        </div>
        <Swiper
          slidesPerView={4}
          spaceBetween={30}
          loop={true}
          speed={3500}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            waitForTransition: false
          }}
          allowTouchMove={true}
          modules={[Autoplay]}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 }
          }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '180px',
                  height: '180px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid #0ea5e9',
                  boxShadow: '0 10px 20px rgba(14,165,233,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={180}
                    height={180}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <h4 style={{ marginTop: '18px', fontSize: '20px', color: '#0f172a' }}>
                  {service.title}
                </h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
