document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
      })
    });

    saveStudent(data.student);
    window.location.href = "dashboard.html";
  } catch (error) {
    document.getElementById("authMessage").textContent = error.message;
  }
});

document.getElementById("registerForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        department: document.getElementById("department").value
      })
    });

    document.getElementById("authMessage").textContent = "Registration successful. You can login now.";
    event.target.reset();
  } catch (error) {
    document.getElementById("authMessage").textContent = error.message;
  }
});
