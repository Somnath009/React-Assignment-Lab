# Assignment 12: E-Commerce Application (Redux Toolkit)

## Redux Toolkit Architecture
- **`configureStore()`** ([store.js](store/store.js)): Centralized store combining `products`, `cart`, `auth`, `orders`, and `analytics` reducers with custom middleware.
- **`createEntityAdapter()` & `createAsyncThunk()`** ([productsSlice.js](store/productsSlice.js)): Normalizes product entities fetched from the Fake Store REST API (`https://fakestoreapi.com/products`) with `pending` / `fulfilled` / `rejected` async states.
- **Memoized Selectors (`createSelector`)**: Derives filtered/sorted product lists, category lists, and itemized cart totals (subtotal, coupon discount, 18% GST tax, final price).
- **Custom Middleware & Persistence** ([analyticsMiddleware.js](store/analyticsMiddleware.js)): Captures dispatched actions for live inspection and persists cart, auth session, order history, and filter preferences in `localStorage`.
- **Protected Routes & Checkout**: Simulated authentication (`loginUser` thunk) guarding `/checkout` and `/orders` (`placeOrder` thunk) with order confirmation and order history.
- **Automated Tests**: Vitest unit tests covering reducers, selectors, middleware, and async thunks (`npm test`).
