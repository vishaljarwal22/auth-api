import React from 'react'
import {Link} from 'react-router-dom'

const Home2 = () => {
  return (
    <div>
  <section class="testimonials">
    <h2>What Our Clients Say</h2>
    <div class="testimonial-container">
      <div class="testimonial-card">
        <div class="stars">★★★★☆</div>
        <p>MHD transformed our space into a luxurious masterpiece. <span class="highlight">Their</span> expertise in high-end finishes and modern designs is truly <span class="highlight">impressive</span>. Thank you for an amazing experience!</p>
        <div class="client-info">
          <strong>Luxury Redefined!</strong><br />
          Rajesh Mehra
        </div>
      </div>

      <div class="testimonial-card">
        <div class="stars">★★★★★</div>
        <p>From planning to execution, MHD Construction Group handled everything seamlessly. Their commitment to quality and customer satisfaction is unmatched. We love our new space!</p>
        <div class="client-info">
          <strong>Outstanding Workmanship!</strong><br />
          Vishal Jarwal
        </div>
      </div>
    </div>
  </section>

  <div class="card mb-3">
  <div class="row g-0">
    <div class="col-md-4">
      <img
        src="images/outdoor.webp"
        alt="Trendy Pants and Shoes"
        class="img-fluid rounded-start"/>
    </div>
    <div class="col-md-8">
      <div class="card-body">
        <h3 class="card-title">Construction models and integrated strategy</h3>
        <p class="card-text">
          At MHD Construction Group, our construction models focus on efficiency,
           innovation, and sustainability. We implement BIM technology, prefabrication,
           and smart planning to streamline workflows and enhance project quality. 
           Our integrated strategy ensures seamless coordination between design, 
           engineering, and execution, delivering cost-effective, durable, 
           and future-ready structures with precision and excellence.
        </p>
        <Link to ="/contact btn" className='btns'>Go To Contact us </Link> 
      </div>
    </div>
    
  </div>
</div>
</div>    
  )
}

export default Home2
