import React from 'react'

const posts = [
  {
    title: 'ISO 9001:2015 Certifications – Quality Assurance',
    text: 'We deliver bespoke IT solutions designed to streamline operations, enhance security and drive digital transformation. Our QA team works seamlessly alongside developers to test all aspects of your product, ensuring the highest quality standards.',
    image: '/b1.webp',
    cta: 'Learn More',
    color: '#10b981'
  },
  {
    title: 'ISO 27001:2013 – Information Security Management',
    text: 'As a certified ISO 27001 company, we maintain rigorous security protocols and ensure compliance with international standards. We protect your data and provide peace of mind across every phase of your IT transformation.',
    image: '/b2.webp',
    cta: 'Explore Security',
    color: '#3b82f6'
  },
  {
    title: 'SDLC Process Overview',
    text: 'Our SDLC framework delivers predictability and high quality. We execute Planning, Analysis, Design, Development, Testing and Maintenance so solutions are ready for enterprise scale.',
    image: '/b3.webp',
    cta: 'Learn Our Process',
    color: '#ef4444'
  }
]

const cardStyle = {
  maxWidth: '1200px',
  margin: '40px auto',
  borderRadius: '16px',
  background: '#ffffff',
  boxShadow: '0 18px 35px rgba(15,23,42,0.14)',
  padding: '24px'
}

const Blog = () => {
  return (
    <section style={{ backgroundColor: '#f0f4f8', padding: '70px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: 'auto', textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>Quality, Security & Delivery</h1>
        <p style={{ fontSize: '18px', color: '#475569', maxWidth: '780px', margin: 'auto' }}>
          Discover how Shulyn Technologies secures digital transformation with certified quality systems, strong compliance, and growth-oriented development practices.
        </p>
      </div>

      {posts.map((post, index) => {
        const isEven = index % 2 === 1

        return (
          <div key={post.title} style={cardStyle}>
            <div
              style={{
                display: 'flex',
                flexDirection: isEven ? 'row-reverse' : 'row',
                alignItems: 'center',
                gap: '30px',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ flex: '1 1 45%', minWidth: '300px' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: '100%', borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
              </div>

              <div style={{ flex: '1 1 45%', minWidth: '300px' }}>
                <h2 style={{ fontSize: '28px', marginBottom: '16px', color: '#0f172a', lineHeight: 1.2 }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: '17px', color: '#334155', lineHeight: 1.7, marginBottom: '20px' }}>{post.text}</p>
                <button
                  type="button"
                  style={{
                    background: `linear-gradient(135deg, ${post.color}, #1e3a8a)`,
                    color: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '12px 26px',
                    cursor: 'pointer',
                    fontWeight: 700,
                    boxShadow: '0 8px 20px rgba(14,165,233,0.24)'
                  }}
                >
                  {post.cta}
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default Blog
