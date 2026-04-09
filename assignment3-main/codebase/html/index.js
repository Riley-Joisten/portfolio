const { useEffect, useState } = React;

const styles = {
  page: {
    minHeight: "100vh",
    margin: 0,
    fontFamily: "Georgia, serif",
    background:
      "linear-gradient(135deg, #f5efe5 0%, #e8eef5 50%, #dbe6d6 100%)",
    color: "#1f2933",
    padding: "32px 20px",
    boxSizing: "border-box",
  },
  shell: {
    maxWidth: "1080px",
    margin: "0 auto",
  },
  hero: {
    marginBottom: "24px",
  },
  title: {
    fontSize: "40px",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "18px",
    lineHeight: 1.5,
    maxWidth: "720px",
    margin: 0,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.88)",
    border: "1px solid rgba(31, 41, 51, 0.12)",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: "0 12px 30px rgba(31, 41, 51, 0.08)",
  },
  loginCard: {
    maxWidth: "520px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #c7d2da",
    fontSize: "16px",
    boxSizing: "border-box",
    marginBottom: "12px",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #c7d2da",
    fontSize: "16px",
    boxSizing: "border-box",
    marginBottom: "12px",
    resize: "vertical",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#284b63",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
  },
  ghostButton: {
    padding: "12px 18px",
    borderRadius: "999px",
    border: "1px solid #284b63",
    backgroundColor: "transparent",
    color: "#284b63",
    fontSize: "15px",
    cursor: "pointer",
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  stats: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  badge: {
    backgroundColor: "#eef4f7",
    color: "#284b63",
    padding: "8px 12px",
    borderRadius: "999px",
    fontSize: "14px",
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "340px 1fr",
    gap: "20px",
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: "16px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "grid",
    gap: "12px",
  },
  messageButton: {
    width: "100%",
    textAlign: "left",
    backgroundColor: "#fff",
    border: "1px solid #d8e0e6",
    borderRadius: "14px",
    padding: "14px",
    cursor: "pointer",
  },
  activeMessageButton: {
    backgroundColor: "#e8f0f5",
    border: "1px solid #284b63",
  },
  messagePreview: {
    margin: "8px 0 0",
    color: "#52606d",
    lineHeight: 1.4,
  },
  detailCard: {
    minHeight: "320px",
  },
  detailTitle: {
    marginTop: 0,
    marginBottom: "10px",
    fontSize: "28px",
  },
  detailText: {
    fontSize: "17px",
    lineHeight: 1.7,
    whiteSpace: "pre-wrap",
  },
  helper: {
    color: "#52606d",
    fontSize: "14px",
    marginTop: 0,
  },
  error: {
    color: "#8a1c1c",
    backgroundColor: "#fde8e8",
    borderRadius: "10px",
    padding: "10px 12px",
  },
  success: {
    color: "#1f5131",
    backgroundColor: "#e9f7ee",
    borderRadius: "10px",
    padding: "10px 12px",
  },
  empty: {
    color: "#52606d",
    lineHeight: 1.6,
  },
};

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mail, setMail] = useState([]);
  const [selectedMailId, setSelectedMailId] = useState(null);
  const [mailName, setMailName] = useState("");
  const [mailMessage, setMailMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoadingMail, setIsLoadingMail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedMail =
    mail.find((item) => item.id === selectedMailId) || mail[0] || null;

  const readErrorResponse = async (response, fallbackMessage) => {
    const contentType = response.headers.get("content-type") || "";

    try {
      if (contentType.includes("application/json")) {
        const data = await response.json();
        if (typeof data?.error === "string" && data.error.trim()) {
          return data.error.trim();
        }
      } else {
        const text = await response.text();
        if (text.trim()) {
          return text.replace(/\s+/g, " ").trim().slice(0, 180);
        }
      }
    } catch (error) {
      // Fall back to the provided message when the response body is unreadable.
    }

    return fallbackMessage;
  };

  const loadMail = async (authToken) => {
    setIsLoadingMail(true);
    const response = await fetch("/api/mail", {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (!response.ok) {
      setIsLoadingMail(false);
      const message = await readErrorResponse(response, "Unable to load mail");
      throw new Error(message);
    }

    const data = await response.json();
    setMail(data);
    setSelectedMailId((currentId) => {
      if (data.some((item) => item.id === currentId)) {
        return currentId;
      }

      return data.length ? data[0].id : null;
    });
    setIsLoadingMail(false);
  };

  useEffect(() => {
    if (!token) {
      setMail([]);
      setSelectedMailId(null);
      return;
    }

    setError("");
    loadMail(token).catch((error) => {
      setError(error.message || "Could not load mail");
    });
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const response = await fetch("/node/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setPassword("");
      setSuccess("Login successful");
    } else {
      setError("Login failed. Try user1 / 12345 or user2 / 34567.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setError("");
    setSuccess("");
    setUsername("");
    setPassword("");
    setMailName("");
    setMailMessage("");
  };

  const handleCreateMail = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!mailName.trim() || !mailMessage.trim()) {
      setError("Enter both a mail title and message.");
      return;
    }

    setIsSubmitting(true);

    const response = await fetch("/api/mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: mailName.trim(),
        message: mailMessage.trim(),
      }),
    });

    if (!response.ok) {
      const message = await readErrorResponse(response, "Could not create mail");
      setIsSubmitting(false);
      setError(message);
      return;
    }

    setMailName("");
    setMailMessage("");
    setSuccess("Mail saved successfully.");
    await loadMail(token);
    setIsSubmitting(false);
  };

  if (!token) {
    return (
      <div style={styles.page}>
        <div style={styles.shell}>
          <div style={styles.hero}>
            <h1 style={styles.title}>Campus Mailbox</h1>
            <p style={styles.subtitle}>
              Sign in to view your inbox, open seeded sample messages, and add
              new mail entries for your account.
            </p>
          </div>
          <div style={{ ...styles.card, ...styles.loginCard }}>
            <h2 style={styles.sectionTitle}>Login</h2>
            <p style={styles.helper}>
              Default accounts: user1 / 12345 and user2 / 34567
            </p>
            <form onSubmit={handleLogin}>
              <input
                style={styles.input}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
              />
              <input
                style={styles.input}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />
              <button style={styles.button} type="submit">
                Login
              </button>
            </form>
            {error ? <p style={styles.error}>{error}</p> : null}
            {success ? <p style={styles.success}>{success}</p> : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <div style={styles.hero}>
          <h1 style={styles.title}>Campus Mailbox</h1>
          <p style={styles.subtitle}>
            Review your messages, inspect the message details, and create new
            mail entries tied to the user authenticated by your JWT token.
          </p>
        </div>

        <div style={styles.toolbar}>
          <div style={styles.stats}>
            <span style={styles.badge}>{mail.length} message(s)</span>
            <span style={styles.badge}>
              {isLoadingMail ? "Refreshing inbox..." : "Inbox ready"}
            </span>
          </div>
          <button style={styles.ghostButton} onClick={handleLogout}>
            Logout
          </button>
        </div>

        {error ? <p style={styles.error}>{error}</p> : null}
        {success ? <p style={styles.success}>{success}</p> : null}

        <div style={styles.layout}>
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Compose</h2>
            <p style={styles.helper}>
              New messages are saved to the logged-in user in the database.
            </p>
            <form onSubmit={handleCreateMail}>
              <input
                style={styles.input}
                type="text"
                value={mailName}
                onChange={(e) => setMailName(e.target.value)}
                placeholder="Mail title"
              />
              <textarea
                style={styles.textarea}
                value={mailMessage}
                onChange={(e) => setMailMessage(e.target.value)}
                placeholder="Write your message"
              />
              <button style={styles.button} type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Mail"}
              </button>
            </form>

            <h2 style={{ ...styles.sectionTitle, marginTop: "28px" }}>Inbox</h2>
            {mail.length ? (
              <ul style={styles.list}>
                {mail.map((item) => {
                  const isActive = selectedMail && item.id === selectedMail.id;

                  return (
                    <li key={item.id}>
                      <button
                        style={{
                          ...styles.messageButton,
                          ...(isActive ? styles.activeMessageButton : {}),
                        }}
                        onClick={() => setSelectedMailId(item.id)}
                        type="button"
                      >
                        <strong>{item.name}</strong>
                        <p style={styles.messagePreview}>
                          {item.message.length > 72
                            ? `${item.message.slice(0, 72)}...`
                            : item.message}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p style={styles.empty}>
                No mail yet. Use the compose form above or reseed the database to
                load the sample inbox messages.
              </p>
            )}
          </div>

          <div style={{ ...styles.card, ...styles.detailCard }}>
            <h2 style={styles.sectionTitle}>Message Detail</h2>
            {selectedMail ? (
              <div>
                <h3 style={styles.detailTitle}>{selectedMail.name}</h3>
                <p style={styles.helper}>Message ID: {selectedMail.id}</p>
                <p style={styles.detailText}>{selectedMail.message}</p>
              </div>
            ) : (
              <p style={styles.empty}>
                Select a message from the inbox to read it here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
