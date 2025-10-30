'use client'

import { useState } from 'react'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    membership: '',
    message: ''
  })
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setFormStatus({ type: 'success', message: 'Thank you! We\'ll contact you soon.' })
        setFormData({ name: '', email: '', phone: '', membership: '', message: '' })
      } else {
        setFormStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' })
      }
    } catch (error) {
      setFormStatus({ type: 'error', message: 'Failed to submit. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <>
      {/* Navigation */}
      <nav>
        <div className="container">
          <div className="logo">FitZone</div>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#classes">Classes</a></li>
            <li><a href="#trainers">Trainers</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <h1>Transform Your Body</h1>
          <p>Join FitZone and achieve your fitness goals with expert trainers and state-of-the-art equipment</p>
          <a href="#contact" className="cta-button">Start Your Journey</a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2>Why Choose FitZone</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💪</div>
              <h3>Expert Trainers</h3>
              <p>Certified professionals dedicated to your success</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏋️</div>
              <h3>Modern Equipment</h3>
              <p>Latest fitness technology and machines</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🕐</div>
              <h3>Flexible Hours</h3>
              <p>Open 24/7 to fit your schedule</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Group Classes</h3>
              <p>Motivating group workouts and sessions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧘</div>
              <h3>Yoga & Wellness</h3>
              <p>Mind and body balance programs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile App</h3>
              <p>Track progress and book classes easily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes">
        <div className="container">
          <h2>Our Classes</h2>
          <div className="classes-grid">
            <div className="class-card">
              <div className="class-image">🏃</div>
              <div className="class-content">
                <h3>Cardio Blast</h3>
                <p>High-intensity cardio workouts to burn fat and improve endurance</p>
                <p><strong>Mon, Wed, Fri - 6:00 AM</strong></p>
              </div>
            </div>
            <div className="class-card">
              <div className="class-image">🏋️</div>
              <div className="class-content">
                <h3>Strength Training</h3>
                <p>Build muscle and increase strength with guided weightlifting</p>
                <p><strong>Tue, Thu, Sat - 7:00 AM</strong></p>
              </div>
            </div>
            <div className="class-card">
              <div className="class-image">🧘</div>
              <div className="class-content">
                <h3>Yoga Flow</h3>
                <p>Improve flexibility and find inner peace through yoga practice</p>
                <p><strong>Daily - 5:00 PM</strong></p>
              </div>
            </div>
            <div className="class-card">
              <div className="class-image">🥊</div>
              <div className="class-content">
                <h3>Boxing Fitness</h3>
                <p>Learn boxing techniques while getting an intense workout</p>
                <p><strong>Mon, Wed, Fri - 7:00 PM</strong></p>
              </div>
            </div>
            <div className="class-card">
              <div className="class-image">🚴</div>
              <div className="class-content">
                <h3>Spin Class</h3>
                <p>High-energy indoor cycling with motivating music</p>
                <p><strong>Tue, Thu - 6:00 PM</strong></p>
              </div>
            </div>
            <div className="class-card">
              <div className="class-image">🤸</div>
              <div className="class-content">
                <h3>CrossFit</h3>
                <p>Functional fitness combining various training methods</p>
                <p><strong>Sat, Sun - 8:00 AM</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="trainers">
        <div className="container">
          <h2>Meet Our Trainers</h2>
          <div className="trainers-grid">
            <div className="trainer-card">
              <div className="trainer-avatar">👨</div>
              <h3>Mike Johnson</h3>
              <p className="specialty">Strength & Conditioning</p>
              <p>15+ years experience in bodybuilding and powerlifting</p>
            </div>
            <div className="trainer-card">
              <div className="trainer-avatar">👩</div>
              <h3>Sarah Williams</h3>
              <p className="specialty">Yoga & Pilates</p>
              <p>Certified yoga instructor specializing in flexibility and mindfulness</p>
            </div>
            <div className="trainer-card">
              <div className="trainer-avatar">👨</div>
              <h3>David Chen</h3>
              <p className="specialty">Boxing & HIIT</p>
              <p>Former professional boxer with passion for high-intensity training</p>
            </div>
            <div className="trainer-card">
              <div className="trainer-avatar">👩</div>
              <h3>Emily Rodriguez</h3>
              <p className="specialty">Nutrition & Wellness</p>
              <p>Registered dietitian helping members achieve optimal health</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing">
        <div className="container">
          <h2>Membership Plans</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Basic</h3>
              <div className="price">$29<span style={{fontSize: '1rem'}}>/mo</span></div>
              <ul>
                <li>Gym access (6am-10pm)</li>
                <li>Cardio equipment</li>
                <li>Weight training area</li>
                <li>Locker room access</li>
                <li>Free fitness assessment</li>
              </ul>
              <a href="#contact" className="cta-button">Get Started</a>
            </div>
            <div className="pricing-card featured">
              <h3>Premium</h3>
              <div className="price">$59<span style={{fontSize: '1rem'}}>/mo</span></div>
              <ul>
                <li>24/7 gym access</li>
                <li>All equipment access</li>
                <li>Unlimited group classes</li>
                <li>Personal training session</li>
                <li>Nutrition consultation</li>
                <li>Mobile app access</li>
              </ul>
              <a href="#contact" className="cta-button">Most Popular</a>
            </div>
            <div className="pricing-card">
              <h3>Elite</h3>
              <div className="price">$99<span style={{fontSize: '1rem'}}>/mo</span></div>
              <ul>
                <li>All Premium features</li>
                <li>4 personal training sessions</li>
                <li>Priority class booking</li>
                <li>Guest passes (2/month)</li>
                <li>Spa & sauna access</li>
                <li>Customized meal plans</li>
              </ul>
              <a href="#contact" className="cta-button">Go Elite</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Start Your Fitness Journey</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            {formStatus && (
              <div className={`form-message ${formStatus.type}`}>
                {formStatus.message}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="membership">Interested In</label>
              <select
                id="membership"
                name="membership"
                value={formData.membership}
                onChange={handleChange}
                required
              >
                <option value="">Select a plan</option>
                <option value="basic">Basic - $29/mo</option>
                <option value="premium">Premium - $59/mo</option>
                <option value="elite">Elite - $99/mo</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message (Optional)</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="cta-button" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Join Now'}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2025 FitZone Gym. All rights reserved.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="YouTube">📺</a>
          </div>
        </div>
      </footer>
    </>
  )
}
