import { useState } from "react";

/**
 * Props:
 * - initialCount: number (default 0)
 * - initiallyLiked: boolean (default false)
 * - label: string (default "Like")
 */
export default function LikeButton({
    initialCount = 0,
    initiallyLiked = false,
    label = "Like",
}) {
    const [liked, setLiked] = useState(initiallyLiked);
    const [count, setCount] = useState(initialCount);

    const toggleLike = () => {
        const nextLiked = !liked;
        const nextCount = nextLiked ? count + 1 : count - 1;

        setLiked(nextLiked);
        setCount(nextCount);
    };

    return (
        <div style={{ marginTop: 8 }}>
            <button onClick={toggleLike}>
                {nextLabel(liked, label)}
            </button>

            <span style={{ marginLeft: 10 }}>
                {count} like{count !== 1 ? "s" : ""}
            </span>
        </div>
    );
}

function nextLabel(liked, label) {
    return liked ? `${label}d ❤️` : `${label} 🤍`;
}
