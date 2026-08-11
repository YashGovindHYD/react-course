import Card from './card'
import Navbar from './navbar'
const App = () => {
  return (
    <>
      <Navbar />
      <div className="card-list">
        <Card image="https://images.unsplash.com/photo-1557626204-59dd03fd2d31?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8MXx8fGVufDB8fHx8fA%3D%3D" />
        <Card image="https://images.unsplash.com/photo-1557231146-afde25e6598f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8NHx8fGVufDB8fHx8fA%3D%3D" />
      </div>
      </>
  )
}

export default App
