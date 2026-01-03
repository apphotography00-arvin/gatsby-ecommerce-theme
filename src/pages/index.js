<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Paris Wedding Photographer | AP Photography & Filmmaker</title>
  <meta name="description" content="Wedding photographer capturing emotional, timeless love stories" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0e0e0e;
      color: #ffffff;
      line-height: 1.7;
    }
    a { color: inherit; text-decoration: none; }

    header {
      padding: 1.8rem 1.5rem;
      position: sticky;
      top: 0;
      background: rgba(14,14,14,0.92);
      backdrop-filter: blur(6px);
      z-index: 10;
    }

    nav {
      max-width: 1150px;
      margin: auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    nav h1 { font-size: 1.2rem; font-weight: 600; letter-spacing: 1px; }
    nav ul { list-style: none; display: flex; gap: 1.6rem; }
    nav li { opacity: 0.8; }
    nav li:hover { opacity: 1; }

    .hero {
      min-height: 85vh;
      background: linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)),
        url('https://images.unsplash.com/photo-1520854221256-17451cc331bf') center/cover no-repeat;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 3rem 1.5rem;
    }

    .hero h2 { font-size: clamp(2.4rem, 6vw, 4rem); margin-bottom: 1rem; }
    .hero p { max-width: 650px; opacity: 0.9; font-size: 1.05rem; }

    section { max-width: 1150px; margin: auto; padding: 5rem 1.5rem; }
    section h3 { font-size: 2rem; margin-bottom: 2.5rem; }

    .gallery {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.2rem;
    }

    .gallery img {
      width: 100%;
      height: 360px;
      object-fit: cover;
      border-radius: 14px;
      transition: transform 0.35s ease, opacity 0.35s ease;
    }

    .gallery img:hover { transform: scale(1.03); opacity: 0.9; }

    .story {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 3rem;
    }

    .story p { opacity: 0.85; }

    .packages {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 2rem;
    }

    .package {
      background: #161616;
      padding: 2rem;
      border-radius: 16px;
    }

    .package h4 { margin-bottom: 0.6rem; font-size: 1.2rem; }
    .package p { opacity: 0.8; font-size: 0.95rem; }

    .contact form { max-width: 650px; display: grid; gap: 1rem; }

    input, textarea, button {
      padding: 0.9rem 1.1rem;
      border-radius: 10px;
      border: none;
      font-size: 1rem;
    }

    input, textarea { background: #1c1c1c; color: #fff; }
    textarea { min-height: 140px; resize: vertical; }

    button {
      background: #ffffff;
      color: #000;
      font-weight: 600;
      cursor: pointer;
    }

    footer {
      text-align: center;
      padding: 2.5rem 1.5rem;
      opacity: 0.6;
      font-size: 0.9rem;
    }

    @media (max-width: 820px) {
      .story { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <header>
    <nav>
      <h1>AP Photography & Filmmaker</h1>
      <ul>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#story">Story</a></li>
        <li><a href="#packages">Packages</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <div class="hero">
    <div>
      <h2>Timeless wedding stories</h2>
      <p>Emotional, cinematic wedding photography and wedding films for couples in Paris who value real moments and timeless memories.</p>
    </div>
  </div>

  <section id="gallery">
    <h3>Wedding Gallery</h3>
    <div class="gallery">
      <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" alt="Wedding 1" />
      <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" alt="Wedding 2" />
      <img src="https://images.unsplash.com/photo-1520854221256-17451cc331bf" alt="Wedding 3" />
      <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" alt="Wedding 4" />
      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330" alt="Wedding 5" />
      <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9" alt="Wedding 6" />
    </div>
  </section>

  <section id="story">
    <h3>Your Love Story</h3>
    <div class="story">
      <p>I photograph and film weddings with a calm, documentary approach — focusing on emotion, light, and connection. From intimate elopements to full-day celebrations, my goal is to tell your story honestly and beautifully.</p>
      <p>Based in Paris, France. Available across Europe and worldwide. Trusted by couples who want photographs that feel natural, romantic, and timeless.</p>
    </div>
  </section>

  <section id="packages">
    <h3>Photo & Film Collections</h3>
    <div class="packages">
      <div class="package">
        <h4>Photography</h4>
        <p>Documentary-style wedding photography with an editorial touch. Full-day coverage, curated online gallery, and high‑resolution images.</p>
      </div>
      <div class="package">
        <h4>Photo + Film</h4>
        <p>Seamless storytelling with photography and cinematic wedding film. Ideal for couples who want their day preserved in both stills and motion.</p>
      </div>
      <div class="package">
        <h4>Wedding Film</h4>
        <p>Cinematic wedding film capturing emotion, sound, and movement. Highlight film with carefully crafted storytelling.</p>
      </div>
    </div>
  </section>

  <section id="contact">
    <h3>Get in Touch</h3>
    <div class="contact">
      <form>
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea placeholder="Tell me about your wedding"></textarea>
        <button type="submit">Send inquiry</button>
      </form>
    </div>
  </section>

  <footer>
    © 2026 AP Photography & Filmmaker · Paris Wedding Photographer
  </footer>

</body>
</html>
