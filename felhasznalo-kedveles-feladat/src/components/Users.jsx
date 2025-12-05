import React, { useState, useEffect } from "react";

function Users({ name, email, picture }) {
  // vote: 'like', 'dislike' vagy null
  const [vote, setVote] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);

  const userKey = email; // unique kulcs localStorage-hoz

  // Betöltés localStorage-ból
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(userKey));
    if (stored) {
      setVote(stored.vote || null);
      setLikeCount(stored.likeCount || 0);
      setDislikeCount(stored.dislikeCount || 0);
    }
  }, [userKey]);

  const saveToLocal = (newVote, newLike, newDislike) => {
    localStorage.setItem(userKey, JSON.stringify({
      vote: newVote,
      likeCount: newLike,
      dislikeCount: newDislike
    }));
  }

  const handleVote = (type) => {
    if (type === vote) {
      // ha újra kattint, visszaállít nullára és csökkentjük
      if (type === 'like') setLikeCount(prev => prev - 1);
      if (type === 'dislike') setDislikeCount(prev => prev - 1);
      setVote(null);
      saveToLocal(null, likeCount - (type === 'like' ? 1 : 0), dislikeCount - (type === 'dislike' ? 1 : 0));
    } else {
      // ha másik gomb, előzőt csökkentjük, új gombot növeljük
      if (vote === 'like') setLikeCount(prev => prev - 1);
      if (vote === 'dislike') setDislikeCount(prev => prev - 1);

      if (type === 'like') setLikeCount(prev => prev + 1);
      if (type === 'dislike') setDislikeCount(prev => prev + 1);

      setVote(type);
      saveToLocal(type, type === 'like' ? likeCount + 1 : likeCount, type === 'dislike' ? dislikeCount + 1 : dislikeCount);
    }
  };

  return (
    <div className="user-card">
      <img src={picture.medium} alt={`${name.first} ${name.last}`} />
      <div className="user-info">
        <h3>{name.first} {name.last}</h3>
        <p>{email}</p>
        <div className="vote-buttons">
          <button
            className={vote === "like" ? "active" : ""}
            onClick={() => handleVote("like")}
          >
            Like ({likeCount})
          </button>
          <button
            className={vote === "dislike" ? "active" : ""}
            onClick={() => handleVote("dislike")}
          >
            Dislike ({dislikeCount})
          </button>
        </div>
      </div>
    </div>
  );
}

export default Users;
