import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import ErrorBoundary from "./components/ErrorBoundary";
import HomeScreen from "./components/HomeScreen";
import ProfileScreen from "./components/ProfileScreen";
import ShopScreen from "./components/ShopScreen";
import PostList from "./components/PostList";
import Example1 from "./components/Example1";
import Example2 from "./components/Example2";
import Example3 from "./components/Example3";

const WEBHOOK_URL =
  "https://webhook.site/5b63aec5-ec2a-4b7c-b44f-970afd5d3206";

// POST the hardcoded data to the webhook and display the response in the console
const sendData = async () => {
  const data = {
    key1: "myusername",
    email: "mymail@gmail.com",
    name: "Isaac",
    lastname: "Doe",
    age: 27,
  };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    console.log(response);
  } catch (error) {
    console.log(error);
  }
};

function App() {
  return (
    <BrowserRouter>
      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Nav>
            {/* as={NavLink} : Bootstrap style + React Router navigation */}
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/profile">
              Profile
            </Nav.Link>
            <Nav.Link as={NavLink} to="/shop">
              Shop
            </Nav.Link>
            <Nav.Link as={NavLink} to="/post">
            post
            </Nav.Link>
            <Nav.Link as={NavLink} to="/examples">
              Examples
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container as="main" className="py-4">
        <Routes>
            <Route path="/post" element={<ErrorBoundary><PostList /></ErrorBoundary>} />
          <Route
            path="/examples"
            element={
              <>
                <ErrorBoundary>
                  <Example1 />
                </ErrorBoundary>
                <ErrorBoundary>
                  <Example2 />
                </ErrorBoundary>
                <ErrorBoundary>
                  <Example3 />
                </ErrorBoundary>
              </>
            }
          />

          <Route
            path="/"
            element={
              <ErrorBoundary>
                <HomeScreen />
              </ErrorBoundary>
            }
          />
          <Route
            path="/profile"
            element={
              <ErrorBoundary>
                <ProfileScreen />
              </ErrorBoundary>
            }
          />
          <Route
            path="/shop"
            element={
              <ErrorBoundary>
                <ShopScreen />
              </ErrorBoundary>
            }
          />
        </Routes>

        <hr />
        <button className="btn btn-success" onClick={sendData}>
          Send data
        </button>
      </Container>
    </BrowserRouter>
  );
}

export default App;
