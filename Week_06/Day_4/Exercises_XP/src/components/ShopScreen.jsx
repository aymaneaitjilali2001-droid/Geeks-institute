// This page crashes on purpose, to be caught by the ErrorBoundary
function ShopScreen() {
  throw new Error("An error has occured.");
}

export default ShopScreen;
