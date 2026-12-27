"use strict";

const authApi = window.odisha360Auth;
const loginButton = document.getElementById("login-google-btn");
const loginStatus = document.getElementById("login-status");
const dashboard = document.getElementById("dashboard-profile");
const toggleDemoButton = document.getElementById("toggle-demo-login");
const demoSection = document.getElementById("demo-login-section");
const demoForm = document.getElementById("demo-login-form");

function showAuthError(message) {
  if (loginStatus) {
    loginStatus.textContent = message;
    loginStatus.hidden = !message;
  }
}

function revealDemoSection() {
  if (demoSection) {
    demoSection.hidden = false;
  }
  if (toggleDemoButton) {
    toggleDemoButton.setAttribute("aria-expanded", "true");
  }
}

function getGoogleIdentity(user) {
  return user.identities?.find(identity => identity.provider === "google");
}

function buildDestinationNameMap() {
  const map = {
    puri: "Puri", konark: "Konark Sun Temple", bhubaneswar: "Bhubaneswar",
    chilika: "Chilika Lake", simlipal: "Similipal National Park",
    bhitarkanika: "Bhitarkanika", gopalpur: "Gopalpur-on-Sea",
    chandipur: "Chandipur", cuttack: "Cuttack", raghurajpur: "Raghurajpur",
    dhauli: "Dhauli Shanti Stupa", "udayagiri-khandagiri": "Udayagiri & Khandagiri Caves",
    daringbadi: "Daringbadi", satkosia: "Satkosia Gorge", hirakud: "Hirakud Dam"
  };
  (window.ODISHA_DESTINATIONS || []).forEach(dest => {
    if (dest?.id && dest?.name) {
      map[dest.id] = dest.name;
    }
  });
  return map;
}

function formatDestinationName(id, destinationNames) {
  if (destinationNames[id]) return destinationNames[id];
  return String(id || "")
    .split("-")
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function renderProfile(user, isDemo = false) {
  const metadata = user.user_metadata || {};
  const identity = getGoogleIdentity(user);
  const fullName = metadata.full_name || metadata.name || (isDemo ? "Odisha Explorer" : "Google user");
  const email = user.email || "Email unavailable";
  const picture = metadata.avatar_url || metadata.picture || "";
  const googleId = isDemo
    ? "Local browser profile"
    : (identity?.identity_data?.sub
        || identity?.provider_id
        || metadata.sub
        || "Unavailable");

  document.getElementById("profile-name").textContent = fullName;
  document.getElementById("profile-email").textContent = email;
  document.getElementById("profile-google-id").textContent = googleId;

  const idLabel = document.getElementById("profile-id-label");
  if (idLabel) {
    idLabel.textContent = isDemo ? "Account mode" : "Google account ID";
  }

  const modeNote = document.getElementById("profile-mode-note");
  if (modeNote) {
    if (isDemo) {
      modeNote.textContent = "Local demo session · Data saved in this browser";
      modeNote.hidden = false;
    } else {
      modeNote.hidden = true;
    }
  }

  const avatar = document.getElementById("profile-avatar");
  if (picture) {
    avatar.src = picture;
    avatar.alt = `${fullName} profile`;
    avatar.hidden = false;
    document.getElementById("profile-avatar-fallback").hidden = true;
  } else {
    document.getElementById("profile-avatar-fallback").textContent = fullName.charAt(0).toUpperCase();
    avatar.hidden = true;
    document.getElementById("profile-avatar-fallback").hidden = false;
  }

  dashboard.hidden = false;
}

function renderAccountLists(itineraries, favouriteIds, cloudAvailable, isDemo = false) {
  const itineraryList = document.getElementById("account-itineraries");
  const favouriteList = document.getElementById("account-favourites");
  const itineraryStatus = document.getElementById("itineraries-status");
  itineraryList.replaceChildren();
  favouriteList.replaceChildren();

  const destinationNames = buildDestinationNameMap();

  itineraries.forEach(itinerary => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = `${itinerary.duration_days || itinerary.durationDays || "—"}-day trip from ${itinerary.starting_point || itinerary.startingPoint}`;
    const detail = document.createElement("span");
    detail.textContent = ` · ${itinerary.budget_tier || itinerary.budgetTier || ""} · ₹${Number(itinerary.total_calculated_budget || itinerary.totalBudget || 0).toLocaleString("en-IN")}`;
    item.append(title, detail);
    itineraryList.appendChild(item);
  });
  if (!itineraries.length) {
    const item = document.createElement("li");
    item.textContent = "No saved itineraries yet. Generate a trip from the homepage to save one.";
    itineraryList.appendChild(item);
  }
  favouriteIds.forEach(id => {
    const item = document.createElement("li");
    item.textContent = formatDestinationName(id, destinationNames);
    favouriteList.appendChild(item);
  });
  if (!favouriteIds.length) {
    const item = document.createElement("li");
    item.textContent = "No favourite destinations yet.";
    favouriteList.appendChild(item);
  }

  if (isDemo) {
    itineraryStatus.textContent = "Showing itineraries and favourites saved in this browser.";
  } else {
    itineraryStatus.textContent = cloudAvailable
      ? "Your account itineraries are up to date."
      : "Showing itineraries saved on this device. Cloud data is unavailable.";
  }
}

function readLocalAccountData() {
  let localItineraries = [];
  let localFavourites = [];
  try {
    localItineraries = JSON.parse(localStorage.getItem("odisha360:itineraries") || "[]");
    localFavourites = JSON.parse(localStorage.getItem("odisha360:favourites") || "[]");
    if (!Array.isArray(localItineraries)) localItineraries = [];
    if (!Array.isArray(localFavourites)) localFavourites = [];
  } catch (error) {
    console.error("Could not read locally saved account data:", error);
  }
  return { localItineraries, localFavourites };
}

async function loadAccountLists(userId, isDemo = false) {
  const { localItineraries, localFavourites } = readLocalAccountData();
  if (isDemo || !authApi?.client) {
    renderAccountLists(localItineraries, localFavourites, false, true);
    return;
  }

  try {
    const [itineraryResult, favouriteResult] = await Promise.all([
      authApi.client.from("itineraries").select("id,starting_point,duration_days,budget_tier,total_calculated_budget,created_at")
        .eq("user_id", userId).order("created_at", { ascending: false }).limit(50),
      authApi.client.from("favorites").select("destination_id").eq("user_id", userId).limit(100)
    ]);
    if (itineraryResult.error) throw itineraryResult.error;
    if (favouriteResult.error) throw favouriteResult.error;
    const cloudFavourites = favouriteResult.data.map(item => item.destination_id);
    renderAccountLists(itineraryResult.data.length ? itineraryResult.data : localItineraries,
      cloudFavourites.length ? cloudFavourites : localFavourites, true, false);
  } catch (error) {
    console.error("Could not load saved account data:", error);
    renderAccountLists(localItineraries, localFavourites, false, false);
  }
}

async function initializeLoginPage() {
  if (!authApi) {
    showAuthError("Sign-in is unavailable. Reload this page and try again.");
    loginButton.disabled = true;
    return;
  }

  const query = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const providerError = query.get("error_description") || query.get("error")
    || hashParams.get("error_description") || hashParams.get("error");
  if (providerError) {
    showAuthError(`Google sign-in was not completed: ${providerError}`);
    revealDemoSection();
  } else if (query.get("signedOut") === "1") {
    showAuthError("You have been signed out.");
  } else if (query.get("reason") === "session") {
    showAuthError("Your session could not be verified. Please sign in again.");
  }

  const { data, error } = await authApi.getSession();
  if (error) {
    console.error("Could not check the login session:", error);
    showAuthError("We couldn't check your sign-in session. Please reload and try again.");
  } else if (data.session) {
    window.location.replace("dashboard.html");
    return;
  }

  if (toggleDemoButton && demoSection) {
    toggleDemoButton.addEventListener("click", () => {
      const opening = demoSection.hidden;
      demoSection.hidden = !opening;
      toggleDemoButton.setAttribute("aria-expanded", String(opening));
    });
  }

  if (demoForm) {
    demoForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("demo-name")?.value || "";
      const email = document.getElementById("demo-email")?.value || "";
      authApi.signInDemo({ name, email });
      window.location.replace("dashboard.html");
    });
  }

  loginButton.addEventListener("click", async () => {
    loginButton.disabled = true;
    loginButton.setAttribute("aria-busy", "true");
    showAuthError("");

    try {
      const redirectTo = new URL("dashboard.html", window.location.href).toString();
      const result = await authApi.signInWithGoogle(redirectTo);
      if (result?.fallback) {
        const name = document.getElementById("demo-name")?.value || "Odisha Explorer";
        const email = document.getElementById("demo-email")?.value || "explorer@odisha360.local";
        authApi.signInDemo({ name, email });
        window.location.replace("dashboard.html");
        return;
      }
      if (result?.error) {
        console.error("Could not start Google sign-in:", result.error);
        showAuthError(result.error.message || "Google sign-in could not be started.");
        revealDemoSection();
        loginButton.disabled = false;
        loginButton.removeAttribute("aria-busy");
      }
    } catch (error) {
      console.error("Unexpected error while starting Google sign-in:", error);
      const name = document.getElementById("demo-name")?.value || "Odisha Explorer";
      const email = document.getElementById("demo-email")?.value || "explorer@odisha360.local";
      authApi.signInDemo({ name, email });
      window.location.replace("dashboard.html");
    }
  });
}

async function initializeDashboard() {
  if (!authApi) {
    window.location.replace("login.html");
    return;
  }

  const query = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const oauthError = query.get("error_description") || query.get("error")
    || hashParams.get("error_description") || hashParams.get("error");
  if (oauthError) {
    window.location.replace(`login.html?error_description=${encodeURIComponent(oauthError)}`);
    return;
  }

  const { data: sessionData, error: sessionError } = await authApi.getSession();
  if (sessionError) {
    console.error("Could not read the dashboard session:", sessionError);
    window.location.replace("login.html?reason=session");
    return;
  }
  if (!sessionData.session) {
    window.location.replace("login.html");
    return;
  }

  const isDemo = Boolean(sessionData.session.isDemo || sessionData.session.user?.isDemo);
  let activeUser = sessionData.session.user;

  if (!isDemo && authApi.client) {
    const { data, error } = await authApi.client.auth.getUser();
    if (error || !data.user) {
      if (error) console.error("Could not verify the dashboard user:", error);
      window.location.replace("login.html?reason=session");
      return;
    }
    activeUser = data.user;
    authApi.client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session?.user) {
        if (!authApi.getDemoUser?.()) {
          window.location.replace("login.html");
        }
        return;
      }
      renderProfile(session.user, false);
    });
  }

  renderProfile(activeUser, isDemo);
  loadAccountLists(activeUser.id, isDemo);

  document.getElementById("sign-out-button").addEventListener("click", async event => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      const { error: signOutError } = await authApi.signOut();
      if (signOutError) {
        console.error("Could not sign out:", signOutError);
        showAuthError("Sign-out failed. Please try again.");
        button.disabled = false;
        return;
      }
      window.location.replace("login.html?signedOut=1");
    } catch (error) {
      console.error("Unexpected error while signing out:", error);
      showAuthError("Sign-out failed. Please try again.");
      button.disabled = false;
    }
  });
}

if (loginButton) {
  initializeLoginPage().catch(error => {
    console.error("Could not initialize the login page:", error);
    showAuthError("Sign-in could not be initialized. Check your connection and try again.");
  });
}
if (dashboard) {
  initializeDashboard().catch(error => {
    console.error("Could not initialize the dashboard:", error);
    window.location.replace("login.html?reason=session");
  });
}
