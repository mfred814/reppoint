import React, { Component } from 'react'
import './App.css'

class App extends Component {
  state = {
    person: {
      fullName: 'Alex Morgan',
      bio: 'Curious, creative, and always ready to take on the next challenge. I believe the best work happens when passion meets persistence.',
      imgSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85',
      profession: 'Product Designer & Creative Thinker',
    },
    shows: false,
    secondsSinceMount: 0,
  }

  componentDidMount() {
    this.mountTimer = window.setInterval(() => {
      this.setState((previousState) => ({
        secondsSinceMount: previousState.secondsSinceMount + 1,
      }))
    }, 1000)
  }

  componentWillUnmount() {
    window.clearInterval(this.mountTimer)
  }

  toggleProfile = () => {
    this.setState((previousState) => ({ shows: !previousState.shows }))
  }

  render() {
    const { person, shows, secondsSinceMount } = this.state

    return (
      <main className="profile-page">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="About home">
            <span className="wordmark-icon">A.</span> ABOUT / 01
          </a>
          <span className="header-note"><span className="status-dot" /> PERSONAL PROFILE</span>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> CLASS COMPONENT CHECKPOINT</p>
            <h1>Meet the<br /><span>person behind</span><br />the work.</h1>
            <p className="hero-description">A little introduction, with a live look at React state and component lifecycle in action.</p>
            <button
              className={`toggle-button ${shows ? 'is-open' : ''}`}
              type="button"
              onClick={this.toggleProfile}
              aria-expanded={shows}
              aria-controls="person-profile"
            >
              {shows ? 'Hide profile' : 'Discover the profile'}
              <span aria-hidden="true">{shows ? '−' : '↗'}</span>
            </button>
            <p className="timer-note"><span className="timer-dot" /> This component has been here for <strong>{secondsSinceMount}</strong> {secondsSinceMount === 1 ? 'second' : 'seconds'}.</p>
          </div>

          <div className={`profile-stage ${shows ? 'profile-visible' : ''}`}>
            {shows ? (
              <article className="profile-card" id="person-profile" aria-live="polite">
                <div className="profile-image-frame">
                  <img src={person.imgSrc} alt={person.fullName} className="profile-image" />
                  <span className="image-label">01 / THE CREATIVE</span>
                </div>
                <div className="profile-card-content">
                  <p className="card-kicker">A LITTLE ABOUT ME</p>
                  <h2>{person.fullName}</h2>
                  <p className="profession">{person.profession}</p>
                  <div className="card-rule" />
                  <p className="bio">{person.bio}</p>
                  <div className="profile-card-footer"><span>BASED ON CURIOSITY</span><span>✳</span></div>
                </div>
              </article>
            ) : (
              <div className="profile-placeholder" aria-live="polite">
                <div className="placeholder-orbit orbit-one" />
                <div className="placeholder-orbit orbit-two" />
                <div className="placeholder-center"><span>?</span></div>
                <span className="placeholder-label">A STORY WAITING TO BE SHARED</span>
                <span className="placeholder-number">01</span>
              </div>
            )}
          </div>
        </section>

        <footer className="page-footer">
          <span>BUILT WITH REACT STATE & LIFECYCLE</span>
          <span>TAKE YOUR TIME <b>✳</b></span>
        </footer>
      </main>
    )
  }
}

export default App
