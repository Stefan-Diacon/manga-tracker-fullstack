async function testAPIPost() {
  const response = await fetch(
    "http://localhost:5000/manga",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        title: "Berserk",
        currentChapter: 376,
        status: "Reading",
      }),
    }
  );

  const data = await response.json();

  console.log(data);
}
async function testAPIGet() {
  const response = await fetch(
    "http://localhost:5000/manga"
  );

  const data = await response.json();

  console.log(data);
}

testAPIGet();
testAPIPost();
testAPIGet();

