# Class Component Profile Checkpoint

A Create React App project showing a class component, state, a profile visibility toggle, and a lifecycle timer.

## Run it

1. Open a terminal in this folder.
2. Run `npm install`.
3. Run `npm start`.
4. Visit `http://localhost:3000` if it does not open automatically.

## Files

- `src/App.js` contains the class component, person data, show/hide button, and mount timer.
- `src/App.css` styles the responsive profile page and card.
- `src/index.js` mounts the React app.
- `src/index.css` contains global styles.
- `public/index.html` is the HTML shell used by Create React App.

The interval starts in `componentDidMount` and is cleared in `componentWillUnmount` to avoid leaving a timer running after the component is removed.
