import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: 'Jane Doe',
        bio: 'Passionate full-stack developer who loves creating intuitive user experiences.',
        imgSrc: 'https://images.unsplash.com/photo-1739133783212-e1c93795d9c7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        profession: 'Software Engineer',
      },
      shows: false,
      elapsedTime: 0,
    };

    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        elapsedTime: prevState.elapsedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, elapsedTime } = this.state;

    return (
      <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
        <button
          onClick={this.toggleShow}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            marginBottom: '1rem',
          }}
        >
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {shows && (
          <div
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '1rem',
              maxWidth: '300px',
              margin: '0 auto 1rem auto',
            }}
          >
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              style={{ borderRadius: '50%', width: '120px', height: '120px' }}
            />
            <h2>{Person.fullName}</h2>
            <h4>{Person.profession}</h4>
            <p>{Person.bio}</p>
          </div>
        )}

        <div style={{ marginTop: '1rem', color: '#666' }}>
          <p>Time since component mounted: <strong>{elapsedTime}</strong> second(s)</p>
        </div>
      </div>
    );
  }
}

export default App;
