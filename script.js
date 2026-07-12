const ADMIN_PASSWORD = "gitam2026";
const STORAGE_KEYS = {
  profile: "portfolio-admin-profile",
  items: "portfolio-admin-items",
};
const DEFAULT_CERTIFICATE_IMAGE =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='180' viewBox='0 0 300 180'%3E%3Crect width='300' height='180' rx='18' fill='%23131c31'/%3E%3Ctext x='150' y='94' fill='%23e5eefb' font-size='20' text-anchor='middle' font-family='Arial,sans-serif'%3ECertificate%20Preview%3C/text%3E%3C/svg%3E";
const DEFAULT_PROFILE = {
  name: "Syed Affan Sha",
  title: "BCA Student at GITAM University",
  bio: "Passionate about software development, automation, and building resilient developer tooling. Contributor to open-source ecosystem infrastructure.",
  focusTags: [
    { headline: "Backend", description: "Python automation and tooling" },
    { headline: "DevOps", description: "Resilient workflows and delivery" },
    { headline: "Open Source", description: "Ecosystem contributor mindset" },
  ],
};
const DEFAULT_ITEMS = [
  {
    id: "project-web_automation",
    itemType: "Project",
    title: "Linkedin Job Automation",
    description:
      "A Python-based browser automation tool built with Selenium, Regex, and SMTP to parse recruiter emails and automate personalized application distributions via Gmail.",
    link: "https://github.com/syed7-crypto/web_automation",
    statusTag: "Ongoing",
  },
  {
    id: "project-expensetracker",
    itemType: "Project",
    title: "Expense Tracker",
    description:
      "A terminal-based spending management app written in Python featuring file handling for session persistence and robust CRUD data operations.",
    link: "https://github.com/syed7-crypto/ExpenseTracker",
    statusTag: "Ongoing",
  },
  {
    id: "project-passwordmanager",
    itemType: "Project",
    title: "Password Manager",
    description: "A secure Python application built for credential management and data organization.",
    link: "https://github.com/syed7-crypto/PasswordManager",
    statusTag: "Ongoing",
  },
  {
    id: "project-focus-tamagotchi",
    itemType: "Project",
    title: "StudyFlow / Focus-Tamagotchi",
    description: "Modern, minimalist layouts and CSS interfaces built for student scheduling and productivity gamification.",
    link: "https://github.com/syed7-crypto/focus-tamagotchi",
    statusTag: "Ongoing",
  },
  {
    id: "project-cursor-whack-a-mole",
    itemType: "Project",
    title: "Cursor Whack-a-Mole",
    description: "An interactive, frontend game project exploring HTML event handlers and visual UI updates.",
    link: "https://github.com/syed7-crypto/cursor-whack-a-mole",
    statusTag: "Ongoing",
  },
  {
    id: "project-copilot-exercises",
    itemType: "Project",
    title: "GitHub Copilot Exercises",
    description: "Automation scripting and prompt testing utilizing Copilot integration within Python environments.",
    link: "https://github.com/syed7-crypto/skills-getting-started-with-github-copilot",
    statusTag: "Ongoing",
  },
  {
    id: "project-repository-management",
    itemType: "Project",
    title: "Repository Management",
    description: "JavaScript and version control workflows focusing on open-source contributions and ecosystem scaling.",
    link: "https://github.com/syed7-crypto/skills-introduction-to-repository-management",
    statusTag: "Ongoing",
  },
  {
    id: "certificate-one",
    itemType: "Certificate",
    title: "Certificate One",
    description: "Placeholder for a certification title, platform, or completion detail.",
    link: "https://via.placeholder.com/300x180",
    imageUrl: DEFAULT_CERTIFICATE_IMAGE,
    statusTag: "Completed",
  },
  {
    id: "certificate-two",
    itemType: "Certificate",
    title: "Certificate Two",
    description: "Placeholder for your next certification so the section stays easy to expand.",
    link: "https://via.placeholder.com/300x180",
    imageUrl: DEFAULT_CERTIFICATE_IMAGE,
    statusTag: "Completed",
  },
];

const state = {
  adminOpen: false,
  editingItemId: null,
  overlay: null,
  profileForm: null,
  itemForm: null,
};

document.addEventListener("DOMContentLoaded", initializePortfolio);
document.addEventListener("keydown", handleAdminShortcut);

function initializePortfolio() {
  if (!getStoredProfile()) {
    saveStoredProfile(DEFAULT_PROFILE);
  }

  if (getStoredItems().length === 0) {
    saveStoredItems(DEFAULT_ITEMS);
  }

  renderProfile();
  renderAllItems();
}

function handleAdminShortcut(event) {
  const isShortcut = event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a";

  if (!isShortcut) {
    return;
  }

  event.preventDefault();

  const enteredPassword = window.prompt("Enter admin password:", "");

  if (enteredPassword === null) {
    return;
  }

  if (enteredPassword !== ADMIN_PASSWORD) {
    window.alert("Incorrect admin password.");
    return;
  }

  openAdminPanel();
}

function openAdminPanel() {
  if (state.adminOpen) {
    return;
  }

  const overlay = document.createElement("div");
  overlay.className = "admin-overlay";
  overlay.innerHTML = `
    <div class="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-control-panel-title">
      <div class="admin-modal-header">
        <div>
          <h2 class="admin-modal-title" id="admin-control-panel-title">Admin Control Panel</h2>
          <p class="admin-modal-description">Edit profile text, manage content cards, and keep all updates saved locally.</p>
        </div>
        <button class="admin-close-button" type="button" aria-label="Close admin control panel">&times;</button>
      </div>

      <section class="admin-section">
        <h3 class="admin-section-title">Manage Profile Text</h3>
        <form class="admin-profile-form admin-form" novalidate>
          <div class="admin-form-grid">
            <label class="admin-field full-width">
              <span>Name</span>
              <input name="profileName" type="text" required />
            </label>
            <label class="admin-field full-width">
              <span>Title</span>
              <input name="profileTitle" type="text" required />
            </label>
            <label class="admin-field full-width">
              <span>Bio</span>
              <textarea name="profileBio" required></textarea>
            </label>
            <label class="admin-field">
              <span>Focus Tag 1 Headline</span>
              <input name="focusHeadline0" type="text" required />
            </label>
            <label class="admin-field">
              <span>Focus Tag 1 Description</span>
              <input name="focusDescription0" type="text" required />
            </label>
            <label class="admin-field">
              <span>Focus Tag 2 Headline</span>
              <input name="focusHeadline1" type="text" required />
            </label>
            <label class="admin-field">
              <span>Focus Tag 2 Description</span>
              <input name="focusDescription1" type="text" required />
            </label>
            <label class="admin-field">
              <span>Focus Tag 3 Headline</span>
              <input name="focusHeadline2" type="text" required />
            </label>
            <label class="admin-field">
              <span>Focus Tag 3 Description</span>
              <input name="focusDescription2" type="text" required />
            </label>
          </div>
          <div class="admin-actions">
            <button class="admin-button publish" type="submit">Save Profile</button>
          </div>
        </form>
      </section>

      <section class="admin-section">
        <h3 class="admin-section-title">Add/Edit Content Items</h3>
        <form class="admin-item-form admin-form" novalidate>
          <input type="hidden" name="itemId" />
          <div class="admin-form-grid">
            <label class="admin-field">
              <span>Item Type</span>
              <select name="itemType" required>
                <option value="Project">Project</option>
                <option value="Certificate">Certificate</option>
              </select>
            </label>
            <label class="admin-field">
              <span>Status Tag</span>
              <select name="statusTag" required>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </label>
            <label class="admin-field full-width">
              <span>Title</span>
              <input name="title" type="text" required />
            </label>
            <label class="admin-field full-width">
              <span>Description</span>
              <textarea name="description" required></textarea>
            </label>
            <label class="admin-field full-width">
              <span>Link</span>
              <input name="link" type="url" required />
            </label>
            <label class="admin-field full-width">
              <span>Image URL</span>
              <input name="imageUrl" type="url" />
            </label>
          </div>
          <div class="admin-actions">
            <button class="admin-button secondary" type="button" data-admin-action="cancel">Cancel</button>
            <button class="admin-button publish" type="submit">Publish</button>
          </div>
        </form>
      </section>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.classList.add("admin-mode-open");

  state.adminOpen = true;
  state.overlay = overlay;
  state.profileForm = overlay.querySelector(".admin-profile-form");
  state.itemForm = overlay.querySelector(".admin-item-form");

  hydrateAdminForms();
  wireAdminPanelEvents();
}

function hydrateAdminForms() {
  const profile = getStoredProfile() || DEFAULT_PROFILE;
  const profileFields = [
    ["profileName", profile.name],
    ["profileTitle", profile.title],
    ["profileBio", profile.bio],
    ["focusHeadline0", profile.focusTags[0]?.headline || ""],
    ["focusDescription0", profile.focusTags[0]?.description || ""],
    ["focusHeadline1", profile.focusTags[1]?.headline || ""],
    ["focusDescription1", profile.focusTags[1]?.description || ""],
    ["focusHeadline2", profile.focusTags[2]?.headline || ""],
    ["focusDescription2", profile.focusTags[2]?.description || ""],
  ];

  profileFields.forEach(([name, value]) => {
    const field = state.profileForm.querySelector(`[name="${name}"]`);
    if (field) {
      field.value = value;
    }
  });

  resetItemForm();
}

function wireAdminPanelEvents() {
  const closeButton = state.overlay.querySelector(".admin-close-button");
  const cancelButton = state.overlay.querySelector('[data-admin-action="cancel"]');

  closeButton.addEventListener("click", closeAdminPanel);
  cancelButton.addEventListener("click", closeAdminPanel);
  state.overlay.addEventListener("click", event => {
    if (event.target === state.overlay) {
      closeAdminPanel();
    }
  });

  document.addEventListener("keydown", handlePanelEscape);
  state.profileForm.addEventListener("submit", handleProfileSubmit);
  state.itemForm.addEventListener("submit", handleItemSubmit);
}

function handlePanelEscape(event) {
  if (event.key === "Escape" && state.adminOpen) {
    closeAdminPanel();
  }
}

function closeAdminPanel() {
  if (state.overlay) {
    state.overlay.remove();
  }

  document.body.classList.remove("admin-mode-open");
  document.removeEventListener("keydown", handlePanelEscape);
  state.adminOpen = false;
  state.overlay = null;
  state.profileForm = null;
  state.itemForm = null;
  state.editingItemId = null;
}

function handleProfileSubmit(event) {
  event.preventDefault();

  const formData = new FormData(state.profileForm);
  const profileData = {
    name: String(formData.get("profileName") || "").trim(),
    title: String(formData.get("profileTitle") || "").trim(),
    bio: String(formData.get("profileBio") || "").trim(),
    focusTags: [0, 1, 2].map(index => ({
      headline: String(formData.get(`focusHeadline${index}`) || "").trim(),
      description: String(formData.get(`focusDescription${index}`) || "").trim(),
    })),
  };

  if (!profileData.name || !profileData.title || !profileData.bio) {
    window.alert("Please complete the profile fields before saving.");
    return;
  }

  saveStoredProfile(profileData);
  renderProfile();
  closeAdminPanel();
}

function handleItemSubmit(event) {
  event.preventDefault();

  const formData = new FormData(state.itemForm);
  const item = buildItemFromFormData(formData, state.editingItemId);

  if (!item.title || !item.description || !item.link) {
    window.alert("Please complete the required fields before publishing.");
    return;
  }

  const items = getStoredItems();
  const itemIndex = items.findIndex(existingItem => existingItem.id === item.id);

  if (itemIndex >= 0) {
    items[itemIndex] = item;
  } else {
    items.unshift(item);
  }

  saveStoredItems(items);
  renderAllItems();
  resetItemForm();
  closeAdminPanel();
}

function buildItemFromFormData(formData, existingId) {
  const itemType = formData.get("itemType") === "Certificate" ? "Certificate" : "Project";

  return {
    id: existingId || `${itemType.toLowerCase()}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    itemType,
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    link: String(formData.get("link") || "").trim(),
    statusTag: formData.get("statusTag") === "Completed" ? "Completed" : "Ongoing",
    imageUrl: String(formData.get("imageUrl") || "").trim(),
  };
}

function resetItemForm() {
  if (!state.itemForm) {
    return;
  }

  state.editingItemId = null;
  state.itemForm.reset();
  state.itemForm.querySelector('[name="itemType"]').value = "Project";
  state.itemForm.querySelector('[name="statusTag"]').value = "Ongoing";
  state.itemForm.querySelector('button[type="submit"]').textContent = "Publish";
}

function renderProfile() {
  const profile = getStoredProfile() || DEFAULT_PROFILE;
  const nameNode = document.querySelector('[data-profile-field="name"]');
  const titleNode = document.querySelector('[data-profile-field="title"]');
  const bioNode = document.querySelector('[data-profile-field="bio"]');
  const focusCards = document.querySelectorAll("[data-profile-focus]");

  if (nameNode) {
    nameNode.textContent = profile.name;
  }

  if (titleNode) {
    titleNode.textContent = profile.title;
  }

  if (bioNode) {
    bioNode.textContent = profile.bio;
  }

  focusCards.forEach(card => {
    const index = Number(card.getAttribute("data-profile-focus"));
    const focusTag = profile.focusTags[index];

    if (!focusTag) {
      return;
    }

    const headlineNode = card.querySelector(".stat-value");
    const descriptionNode = card.querySelector(".stat-label");

    if (headlineNode) {
      headlineNode.textContent = focusTag.headline;
    }

    if (descriptionNode) {
      descriptionNode.textContent = focusTag.description;
    }
  });
}

function renderAllItems() {
  const projectsGrid = document.querySelector("#projects-grid");
  const certificatesGrid = document.querySelector("#certificates-grid");

  if (projectsGrid) {
    projectsGrid.innerHTML = `<!-- NEW PROJECT CARD INSERTS HERE -->`;
  }

  if (certificatesGrid) {
    certificatesGrid.innerHTML = `<!-- NEW CERTIFICATE CARD INSERTS HERE -->\n        <!-- Add future certificate cards directly below this line. -->`;
  }

  const items = getStoredItems();

  items
    .filter(item => item.itemType === "Project")
    .slice()
    .reverse()
    .forEach(item => renderItem(item, "#projects-grid", true));

  items
    .filter(item => item.itemType === "Certificate")
    .slice()
    .reverse()
    .forEach(item => renderItem(item, "#certificates-grid", true));
}

function renderItem(item, containerSelector, prepend = false) {
  const container = document.querySelector(containerSelector);

  if (!container) {
    return;
  }

  const card = item.itemType === "Certificate" ? createCertificateCard(item) : createProjectCard(item);

  if (prepend) {
    container.insertBefore(card, container.firstChild);
  } else {
    container.appendChild(card);
  }
}

function createProjectCard(item) {
  const card = document.createElement("article");
  card.className = "content-card";
  card.dataset.managedItem = "true";
  card.dataset.itemId = item.id;
  card.dataset.itemType = "Project";

  const safeTitle = escapeHtml(item.title);
  const safeDescription = escapeHtml(item.description);
  const safeLink = sanitizeUrl(item.link);
  const statusClass = item.statusTag === "Completed" ? "completed" : "ongoing";
  const statusText = escapeHtml(item.statusTag || "Ongoing");

  card.innerHTML = `
    <div class="card-controls">
      <button type="button" class="card-control-button edit" data-card-action="edit" aria-label="Edit ${safeTitle}">✎</button>
      <button type="button" class="card-control-button delete" data-card-action="delete" aria-label="Delete ${safeTitle}">X</button>
    </div>
    <div class="card-meta">Custom Project</div>
    <h3>${safeTitle}</h3>
    <span class="status-tag ${statusClass}">${statusText}</span>
    <p>${safeDescription}</p>
    <a href="${safeLink}" target="_blank" rel="noreferrer" aria-label="Open ${safeTitle}">View Repository</a>
  `;

  wireCardControls(card);
  return card;
}

function createCertificateCard(item) {
  const card = document.createElement("article");
  card.className = "content-card certificate-card";
  card.dataset.managedItem = "true";
  card.dataset.itemId = item.id;
  card.dataset.itemType = "Certificate";

  const safeTitle = escapeHtml(item.title);
  const safeDescription = escapeHtml(item.description);
  const safeLink = sanitizeUrl(item.link);
  const safeImage = sanitizeImageUrl(item.imageUrl) || DEFAULT_CERTIFICATE_IMAGE;

  card.innerHTML = `
    <div class="card-controls">
      <button type="button" class="card-control-button edit" data-card-action="edit" aria-label="Edit ${safeTitle}">✎</button>
      <button type="button" class="card-control-button delete" data-card-action="delete" aria-label="Delete ${safeTitle}">X</button>
    </div>
    <div class="card-meta">Certificate</div>
    <img src="${safeImage}" alt="${safeTitle} certificate preview" />
    <h3>${safeTitle}</h3>
    <p>${safeDescription}</p>
    <a href="${safeLink}" target="_blank" rel="noreferrer" aria-label="Open ${safeTitle}">View Certificate</a>
  `;

  wireCardControls(card);
  return card;
}

function wireCardControls(card) {
  const isAdminVisible = document.body.classList.contains("admin-mode-open");

  card.querySelectorAll(".card-control-button").forEach(button => {
    button.classList.toggle("is-visible", isAdminVisible);
  });

  card.querySelector('[data-card-action="delete"]').addEventListener("click", () => {
    deleteManagedItem(card.dataset.itemId);
  });

  card.querySelector('[data-card-action="edit"]').addEventListener("click", () => {
    editManagedItem(card.dataset.itemId);
  });
}

function deleteManagedItem(itemId) {
  const filteredItems = getStoredItems().filter(item => item.id !== itemId);
  saveStoredItems(filteredItems);
  renderAllItems();
}

function editManagedItem(itemId) {
  const item = getStoredItems().find(existingItem => existingItem.id === itemId);

  if (!item) {
    return;
  }

  openAdminPanel();
  state.editingItemId = item.id;

  const fields = {
    itemType: item.itemType,
    statusTag: item.statusTag,
    title: item.title,
    description: item.description,
    link: item.link,
    imageUrl: item.imageUrl || "",
  };

  Object.entries(fields).forEach(([name, value]) => {
    const field = state.itemForm.querySelector(`[name="${name}"]`);
    if (field) {
      field.value = value;
    }
  });

  state.itemForm.querySelector('button[type="submit"]').textContent = "Update Item";
}

function getStoredProfile() {
  try {
    const rawProfile = window.localStorage.getItem(STORAGE_KEYS.profile);
    return rawProfile ? JSON.parse(rawProfile) : null;
  } catch {
    return null;
  }
}

function saveStoredProfile(profile) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  } catch {
    window.alert("The browser could not save the profile data to localStorage.");
  }
}

function getStoredItems() {
  try {
    const rawItems = window.localStorage.getItem(STORAGE_KEYS.items);
    const parsedItems = rawItems ? JSON.parse(rawItems) : [];
    return Array.isArray(parsedItems) ? parsedItems : [];
  } catch {
    return [];
  }
}

function saveStoredItems(items) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
  } catch {
    window.alert("The browser could not save the content items to localStorage.");
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeUrl(value) {
  const trimmedValue = String(value || "").trim();

  if (!trimmedValue) {
    return "#";
  }

  try {
    const parsedUrl = new URL(trimmedValue, window.location.href);
    return ["http:", "https:"].includes(parsedUrl.protocol) ? parsedUrl.href : "#";
  } catch {
    return "#";
  }
}

function sanitizeImageUrl(value) {
  const trimmedValue = String(value || "").trim();

  if (!trimmedValue) {
    return "";
  }

  try {
    const parsedUrl = new URL(trimmedValue, window.location.href);
    return ["http:", "https:"].includes(parsedUrl.protocol) ? parsedUrl.href : "";
  } catch {
    return "";
  }
}
