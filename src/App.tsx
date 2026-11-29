import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import HomePage from "./pages/HomePage";
import { initSmoothScroll } from "./utils/smoothScroll";

const App = () => {
  useEffect(() => initSmoothScroll(), []);

  return (
    <Provider store={store}>
      <HomePage />
    </Provider>
  );
};

export default App;
