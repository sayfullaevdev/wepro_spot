function App() {
  const spotify = {
    client_id: "ff0167a6cdfd45aa92cddf7dbdf65a8a",
    // REDIRECT_URI: "https://weprospoty.netlify.app/",
    REDIRECT_URI: "http://10.72.50.177:5173/",
    AUTH_ENDPOINT: "https://accounts.spotify.com/authorize",
    RESPONSE_TYPE: "token",
    token: ""
  }


  return (
    <>
      <a href={`${spotify.AUTH_ENDPOINT}?client_id=${spotify.client_id}&redirect_uri=${spotify.REDIRECT_URI}&response_type=${spotify.RESPONSE_TYPE}&scope=playlist-modify-public`}>
        <button className='log-in-btn'>Log in</button>
      </a>

    </>
  )
}

export default App
