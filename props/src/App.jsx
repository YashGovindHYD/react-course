import Card from "./components/card";

const App = () => {
  return (
    <div className="parent">
      <Card
        user="User-01"
        age={18}
        img="https://images.unsplash.com/photo-1557231146-afde25e6598f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8NHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        user="User-02"
        age={20}
        img="https://images.unsplash.com/photo-1557360798-c91519105dd7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8M3x8fGVufDB8fHx8fA%3D%3D"
      />
    </div>
  );
};

export default App;
