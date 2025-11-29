import LikeButton from "./components/LikeButton.jsx";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Like Button</h1>

      <p>Post A</p>
      <LikeButton initialCount={10} label="Like" />

      <p>Post B</p>
      <LikeButton initialCount={0} label="Fav" />

      <p>Post C</p>
      <LikeButton initialCount={1} initiallyLiked label="Clap" />
    </div>
  );
}
