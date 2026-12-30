const API_URL = "https://api.spotify.com/v1/";const API_URL = "https://script.google.com/macros/s/" +
  "AKfycbzxfEKoIwmdAuN5RjSJU4zKCvVlsEoNSyZslET19H0LDYM3atgEI54QhB-uJYlQ6C5fzw/exec";

function submitScore(name, score) {
  const playerData = {
    name: name,
    score: score
  };
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify(playerData)
    });
    if (!response.ok) {
      throw new Error("Could not submit score.");
    }
    const data = await response.json();
    console.log(data.message);
    return data.success === true;
  } catch (error) {
    console.error(error.message);
    return false;
  }
}
