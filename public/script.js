// LOAD HISTORY
if (document.getElementById("history")) {
  fetch("/api/moods")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("history");
      data.forEach(m => {
        // Format date to readable format
        let formattedDate = 'No date';
        if (m.date) {
          const dateObj = new Date(m.date);
          formattedDate = dateObj.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
        }
        
        container.innerHTML += `
          <div>
            <p><strong>Date:</strong> ${formattedDate}</p>
            <p><strong>Mood:</strong> ${m.mood}</p>
            <p><strong>Note:</strong> ${m.note || 'No note'}</p>
            ${m.image ? `<img src="/uploads/${m.image}" width="100">` : ''}
            <br>
            <a href="/edit/${m.id}">Edit</a>
            <button onclick="deleteMood(${m.id})">Delete</button>
            <hr>
          </div>
        `;
      });
    });
}

// CREATE MOOD
if (document.getElementById("moodForm")) {
  document.getElementById("moodForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    let imageFile = document.getElementById("imageInput").files[0];
    let filename = "";

    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();
      filename = uploadData.filename;
    }

    const data = {
      date: e.target.date.value,
      mood: e.target.mood.value,
      note: e.target.note.value,
      image: filename
    };

    await fetch("/api/moods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    window.location.href = "/history";
  });
}

// DELETE MOOD
async function deleteMood(id) {
  await fetch("/api/moods/" + id, { method: "DELETE" });
  location.reload();
}